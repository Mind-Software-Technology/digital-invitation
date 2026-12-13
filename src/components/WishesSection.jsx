import { useState, useEffect, useCallback } from 'react';
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { weddingConfig } from '../data/weddingConfig';
import WishForm from './WishForm';
import WishList from './WishList';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { db, isFirebaseConfigured } from '../lib/firebaseClient';
import './WishesSection.css';

const STORAGE_KEY = 'wedding-wishes-hari-nisa';
const COLLECTION_NAME = 'wishes';

const fromDoc = (docSnap) => {
  const data = docSnap.data();
  const createdAt = data.createdAt?.toDate
    ? data.createdAt.toDate().toISOString()
    : new Date().toISOString();

  return {
    id: docSnap.id,
    name: data.name || '',
    attendance: data.attendance || 'ragu',
    message: data.message || '',
    createdAt,
  };
};

const readLocalWishes = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export default function WishesSection() {
  const [wishes, setWishes] = useState(() =>
    isFirebaseConfigured && db ? [] : readLocalWishes()
  );
  const [loading, setLoading] = useState(() => Boolean(isFirebaseConfigured && db));
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const { bride, groom } = weddingConfig;

  // Realtime listener: Firebase Firestore (terpusat + live update)
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAt', 'desc'),
      limit(200)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setWishes(snapshot.docs.map(fromDoc));
        setLoading(false);
      },
      (error) => {
        console.error('Gagal memuat ucapan dari Firebase Firestore:', error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Simpan ke localStorage hanya saat fallback (tanpa Firebase)
  useEffect(() => {
    if (!isFirebaseConfigured && wishes.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
      } catch {
        // ignore quota errors
      }
    }
  }, [wishes]);

  const addWish = useCallback(async (wish) => {
    if (isFirebaseConfigured && db) {
      try {
        await addDoc(collection(db, COLLECTION_NAME), {
          name: wish.name,
          attendance: wish.attendance,
          message: wish.message || '',
          createdAt: serverTimestamp(),
        });
        return { ok: true };
      } catch (error) {
        console.error('Gagal mengirim ucapan ke Firebase Firestore:', error.message);
        return {
          ok: false,
          error: 'Gagal mengirim ucapan. Periksa koneksi atau konfigurasi Firestore Rules lalu coba lagi.',
        };
      }
    }

    // Fallback localStorage
    const newWish = {
      ...wish,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setWishes((prev) => [newWish, ...prev]);
    return { ok: true };
  }, []);

  return (
    <section
      id="rsvp-wishes"
      className={`wishes-band ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="wishes-band-inner">
        <header className="wishes-header">
          <p className="wishes-eyebrow font-display">RSVP &amp; WISHES</p>
          <h2 className="wishes-heading font-script">Kirim Ucapan</h2>
          <p className="wishes-sub">
            Berikan doa restu dan konfirmasi kehadiran Anda untuk pernikahan {groom.name} &amp; {bride.name}.
          </p>
        </header>

        <div className="wishes-paper-card">
          <WishForm onSubmit={addWish} />

          <div className="wishes-wall-header">
            <span>Ucapan Tamu</span>
            <span className="wishes-wall-count">{wishes.length} Ucapan</span>
          </div>

          <WishList wishes={wishes} loading={loading} />
        </div>
      </div>
    </section>
  );
}
