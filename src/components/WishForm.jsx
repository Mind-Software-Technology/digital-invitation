import { useState } from 'react';
import './WishForm.css';

const ATTENDANCE_OPTIONS = [
  {
    value: 'hadir',
    label: 'Hadir',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
  {
    value: 'tidak_hadir',
    label: 'Tidak Hadir',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    ),
  },
  {
    value: 'ragu',
    label: 'Masih Ragu',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5a2.5 2.5 0 014.3 1.7c0 1.4-1.8 1.8-1.8 3" />
        <circle cx="12" cy="17.2" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function WishForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const cleanName = name.trim();
    if (!cleanName) {
      setStatus({ type: 'error', text: 'Mohon isi nama Anda terlebih dahulu.' });
      return;
    }
    if (!attendance) {
      setStatus({ type: 'error', text: 'Mohon pilih konfirmasi kehadiran terlebih dahulu.' });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const result = await onSubmit({
        name: cleanName,
        attendance,
        message: message.trim(),
      });

      if (result && result.ok === false) {
        setStatus({ type: 'error', text: result.error || 'Ucapan belum tersimpan. Silakan coba lagi.' });
        return;
      }

      setStatus({ type: 'success', text: 'Terima kasih, konfirmasi & ucapan Anda telah tersimpan.' });
      setName('');
      setAttendance('');
      setMessage('');
      setTimeout(() => setStatus(null), 4000);
    } catch {
      setStatus({ type: 'error', text: 'Terjadi kendala jaringan. Silakan coba lagi.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="wish-form" onSubmit={handleSubmit} noValidate>
      <div className="rsvp-tiles" role="radiogroup" aria-label="Konfirmasi Kehadiran">
        {ATTENDANCE_OPTIONS.map((opt) => {
          const active = attendance === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              className={`rsvp-tile rsvp-tile--${opt.value} ${active ? 'is-selected' : ''}`}
              onClick={() => {
                setAttendance(opt.value);
                if (status?.type === 'error') setStatus(null);
              }}
            >
              <span className="rsvp-tile-icon">{opt.icon}</span>
              <span className="rsvp-tile-label">{opt.label}</span>
            </button>
          );
        })}
      </div>

      <div className="wish-field">
        <label htmlFor="wish-name" className="wish-label">Nama Lengkap</label>
        <input
          id="wish-name"
          type="text"
          className="wish-input"
          placeholder="Tulis nama Anda"
          maxLength={100}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="wish-field">
        <label htmlFor="wish-message" className="wish-label">Doa &amp; Ucapan</label>
        <textarea
          id="wish-message"
          className="wish-textarea"
          placeholder="Tuliskan doa restu untuk kedua mempelai..."
          rows={3}
          maxLength={1000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button type="submit" className="btn-slate-pill wish-submit-btn" disabled={sending}>
        {sending ? 'Mengirim...' : 'Kirim Konfirmasi & Ucapan'}
      </button>

      {status && (
        <p
          className={`wish-feedback wish-feedback--${status.type}`}
          role={status.type === 'error' ? 'alert' : 'status'}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}
