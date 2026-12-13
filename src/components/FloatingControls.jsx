import { useState } from 'react';
import './FloatingControls.css';

const NAV_ITEMS = [
  { id: 'hero-voyage', label: 'Beranda' },
  { id: 'with-love', label: 'QS. Ar-Rum' },
  { id: 'couple-profile', label: 'Mempelai' },
  { id: 'save-the-date', label: 'Save The Date' },
  { id: 'event-details', label: 'Akad & Resepsi' },
  { id: 'wedding-gift', label: 'Wedding Gift' },
  { id: 'rsvp-wishes', label: 'RSVP & Ucapan' },
  { id: 'love-story', label: 'Love Story' },
  { id: 'gallery', label: 'Gallery' },
];

export default function FloatingControls({ isPlaying, onToggleMusic }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Dual right-side white circular buttons matching 00:03–00:55 of reference video */}
      <div className="floating-controls" role="region" aria-label="Kontrol cepat undangan">
        <button
          type="button"
          className={`fc-btn ${menuOpen ? 'is-active' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu bagian' : 'Buka menu navigasi cepat'}
          aria-expanded={menuOpen}
          title="Menu Navigasi"
        >
          {menuOpen ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
              <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
              <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
            </svg>
          )}
        </button>

        <button
          type="button"
          className={`fc-btn fc-btn--music ${isPlaying ? 'is-playing' : ''}`}
          onClick={onToggleMusic}
          aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
          title={isPlaying ? 'Jeda musik' : 'Putar musik'}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z" />
          </svg>
          {!isPlaying && <span className="fc-mute-slash" aria-hidden="true" />}
        </button>
      </div>

      {/* Quick Navigation Drawer */}
      {menuOpen && (
        <div className="fc-menu-backdrop" onClick={() => setMenuOpen(false)}>
          <nav
            className="fc-menu-card"
            aria-label="Navigasi bagian undangan"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="fc-menu-title font-display">NAVIGASI</p>
            <ul className="fc-menu-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="fc-menu-item"
                    onClick={() => jumpTo(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
