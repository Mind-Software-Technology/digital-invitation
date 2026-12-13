import { useMemo } from 'react';
import { weddingConfig } from '../data/weddingConfig';
import mountainsBg from '../assets/voyage/voyage-mountains-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import floralBottom from '../assets/voyage/floral-bottom-border.webp';
import './CoverPage.css';

export default function CoverPage({ onOpen, isClosing }) {
  const { monogram, bride, groom } = weddingConfig;

  const guestName = useMemo(() => {
    const raw = new URLSearchParams(window.location.search).get('to');
    if (!raw) return 'Tamu Undangan';
    const clean = raw.trim().replace(/\s+/g, ' ').slice(0, 60);
    return clean || 'Tamu Undangan';
  }, []);

  return (
    <div className={`cover ${isClosing ? 'closing' : ''}`}>
      {/* Dreamy misty sky & sea watercolor base */}
      <img src={mountainsBg} alt="" className="cover-bg-scene" aria-hidden="true" />
      <div className="cover-cream-veil" aria-hidden="true" />

      {/* Soft faded vintage sailing ship gliding behind the bottom CTA */}
      <img src={sailingShip} alt="" className="cover-ship-watermark" aria-hidden="true" />

      {/* Lush 4-corner botanical garlands (blush roses, warm amber, slate indigo) */}
      <img src={floralCorner} alt="" className="cover-floral cover-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="cover-floral cover-floral-tr" aria-hidden="true" />
      <img src={floralBottom} alt="" className="cover-floral-bottom" aria-hidden="true" />

      {/* Centered Editorial Lockup */}
      <div className="cover-content">
        <div className="cover-monogram font-display" aria-hidden="true">
          <span>{monogram.left}</span>
          <span className="cover-monogram-bar" />
          <span>{monogram.right}</span>
        </div>

        <p className="cover-label font-serif">The Wedding of</p>

        <h1 className="cover-names font-display">
          {groom.name.toUpperCase()} &amp; {bride.name.toUpperCase()}
        </h1>

        <div className="cover-guest">
          <p className="cover-guest-label">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="cover-guest-name">{guestName}</p>
        </div>

        <button
          type="button"
          className="btn-slate-pill cover-open-btn"
          onClick={onOpen}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <polyline points="3,7 12,13.5 21,7" />
          </svg>
          <span>BUKA UNDANGAN</span>
        </button>
      </div>
    </div>
  );
}
