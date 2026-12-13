import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import mountainsBg from '../assets/voyage/voyage-mountains-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import floralBottom from '../assets/voyage/floral-bottom-border.webp';
import './ClosingSection.css';

export default function ClosingSection() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.14 });
  const { closing, bride, groom, monogram, music } = weddingConfig;

  return (
    <section
      className={`closing-voyage ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      {/* Full-circle return to Misty Mountain, Moon & Sailing Voyage */}
      <img src={mountainsBg} alt="" className="closing-mountains-bg" aria-hidden="true" />
      <img src={sailingShip} alt="" className="closing-ship-bg" aria-hidden="true" />

      <img src={floralCorner} alt="" className="closing-floral closing-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="closing-floral closing-floral-tr" aria-hidden="true" />
      <img src={floralBottom} alt="" className="closing-floral-bottom" aria-hidden="true" />

      <div className="closing-oval-card">
        <div className="closing-monogram font-display" aria-hidden="true">
          <span>{monogram.left}</span>
          <span className="closing-monogram-bar" />
          <span>{monogram.right}</span>
        </div>

        <p className="closing-message font-serif">{closing.message}</p>

        <p className="closing-farewell font-serif">{closing.farewell}</p>

        <p className="closing-regards">Kami Yang Berbahagia,</p>

        <h3 className="closing-names font-script">
          {groom.name} <span className="closing-amp font-serif">&amp;</span> {bride.name}
        </h3>

        <footer className="closing-footer">
          <div className="closing-brand">
            <span className="closing-brand-tag font-display">MST</span>
            <span className="closing-brand-name">{closing.branding}</span>
          </div>
          <p className="closing-music">
            Music: {music.title} — {music.artist}
          </p>
        </footer>
      </div>
    </section>
  );
}
