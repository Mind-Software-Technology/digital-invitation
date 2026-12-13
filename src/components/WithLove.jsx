import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import './WithLove.css';

export default function WithLove() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
  const { verse } = weddingConfig;

  return (
    <section id="with-love" className={`with-love ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      <div className="with-love-inner">
        <h2 className="with-love-heading font-display">{verse.heading}</h2>

        <p className="with-love-text font-serif">{verse.text}</p>

        <p className="with-love-source font-serif">{verse.source}</p>
      </div>

      {/* Symmetrical bottom corner bouquets flanking faded sailing ship (00:22–00:24) */}
      <div className="with-love-scenery" aria-hidden="true">
        <img src={floralCorner} alt="" className="wl-floral wl-floral-left" />
        <img src={sailingShip} alt="" className="wl-ship" />
        <img src={floralCorner} alt="" className="wl-floral wl-floral-right" />
      </div>
    </section>
  );
}
