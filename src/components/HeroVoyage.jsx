import { weddingConfig } from '../data/weddingConfig';
import FloralPortrait from './FloralPortrait';
import groomPhoto from '../assets/photos/groom-portrait.webp';
import bridePhoto from '../assets/photos/bride-portrait.webp';
import mountainsBg from '../assets/voyage/voyage-mountains-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import toileFoliage from '../assets/voyage/toile-foliage-left.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import floralBottom from '../assets/voyage/floral-bottom-border.webp';
import './HeroVoyage.css';

function WingedDove({ className, color = '#ffffff', size = 28 }) {
  return (
    <svg
      className={`voyage-dove ${className}`}
      width={size}
      height={Math.round(size * 0.65)}
      viewBox="0 0 36 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        className="dove-wing dove-wing-l"
        d="M18 14 C13 6, 6 3, 2 7 C7 10, 12 13, 18 16 Z"
        fill={color}
      />
      <path
        className="dove-wing dove-wing-r"
        d="M18 14 C23 6, 30 3, 34 7 C29 10, 24 13, 18 16 Z"
        fill={color}
      />
      <ellipse cx="18" cy="15.5" rx="2.2" ry="1.4" fill={color} />
    </svg>
  );
}

export default function HeroVoyage({ isActive }) {
  const { groom, bride, hashtag, heroDateLabel, heroDateDisplay } = weddingConfig;

  const scrollToNext = () => {
    document.getElementById('with-love')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero-voyage"
      className={`hero-voyage ${isActive ? 'is-active' : ''}`}
      aria-label="Pembuka undangan pernikahan"
    >
      {/* Stage 1A: Misty Mountains, Full Moon & Shimmering Watercolor Sea */}
      <img src={mountainsBg} alt="" className="voyage-bg-mountains" aria-hidden="true" />
      <div className="voyage-moon-aura" aria-hidden="true" />
      <div className="voyage-water-shimmer" aria-hidden="true" />

      {/* Stage 1B: Foreground Canopy Leaves parting outward */}
      <img src={toileFoliage} alt="" className="voyage-canopy voyage-canopy-left" aria-hidden="true" />
      <img src={toileFoliage} alt="" className="voyage-canopy voyage-canopy-right" aria-hidden="true" />

      {/* Stage 1C: Framing Toile Botanical Trees gliding IN */}
      <div className="voyage-tree-wrap voyage-tree-left-top" aria-hidden="true">
        <img src={toileFoliage} alt="" className="voyage-tree-img" />
      </div>
      <div className="voyage-tree-wrap voyage-tree-right-top" aria-hidden="true">
        <img src={toileFoliage} alt="" className="voyage-tree-img" />
      </div>
      <div className="voyage-tree-wrap voyage-tree-left-low" aria-hidden="true">
        <img src={toileFoliage} alt="" className="voyage-tree-img" />
      </div>
      <div className="voyage-tree-wrap voyage-tree-right-low" aria-hidden="true">
        <img src={toileFoliage} alt="" className="voyage-tree-img" />
      </div>

      {/* Stage 2A: Winged White Doves soaring upward */}
      <div className="voyage-flock" aria-hidden="true">
        <WingedDove className="dove-1" color="#fffdf9" size={30} />
        <WingedDove className="dove-2" color="#f7f3eb" size={24} />
        <WingedDove className="dove-3" color="#fffdf9" size={26} />
        <WingedDove className="dove-4" color="#eef2f8" size={20} />
      </div>

      {/* Stage 2B: Vintage Sailing Ship gliding left -> center */}
      <div className="voyage-ship-track" aria-hidden="true">
        <img src={sailingShip} alt="" className="voyage-ship-img" />
        <div className="voyage-ship-wake" />
      </div>

      {/* Stage 3: Translucent Frosted Cream Oval */}
      <div className="voyage-oval-card">
        <div className="oval-birds" aria-hidden="true">
          <svg className="oval-bird ob-1" width="16" height="10" viewBox="0 0 24 14" fill="none">
            <path d="M1 10 C5 2, 10 3, 12 8 C14 3, 19 2, 23 10" stroke="#3B445B" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg className="oval-bird ob-2" width="13" height="8" viewBox="0 0 24 14" fill="none">
            <path d="M1 10 C5 2, 10 3, 12 8 C14 3, 19 2, 23 10" stroke="#535D73" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <svg className="oval-bird ob-3" width="11" height="7" viewBox="0 0 24 14" fill="none">
            <path d="M1 10 C5 2, 10 3, 12 8 C14 3, 19 2, 23 10" stroke="#3B445B" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Stage 4: Staggered Reveal — Paired Portrait + Name (Hari top, Nisa bottom) & Reception Date */}
        <div className="voyage-oval-content">
          <p className="voyage-the-wedding font-serif">The Wedding of</p>

          <div className="voyage-couple-stack">
            <div className="voyage-person-block">
              <FloralPortrait
                src={groomPhoto}
                alt={`Potret ${groom.fullName}`}
                size="xs"
                objectPosition="center 18%"
                className="voyage-portrait-groom"
              />
              <h2 className="voyage-name-item voyage-name-first font-script">
                {groom.name}
              </h2>
            </div>

            <span className="voyage-amp font-serif" aria-hidden="true">&amp;</span>

            <div className="voyage-person-block">
              <FloralPortrait
                src={bridePhoto}
                alt={`Potret ${bride.fullName}`}
                size="xs"
                mirrorFrame
                objectPosition="center 16%"
                className="voyage-portrait-bride"
              />
              <h2 className="voyage-name-item voyage-name-second font-script">
                {bride.name}
              </h2>
            </div>
          </div>

          <p className="voyage-hashtag">{hashtag}</p>

          <div className="voyage-date-wrap">
            {heroDateLabel && <span className="voyage-date-label">{heroDateLabel}</span>}
            <p className="voyage-date font-serif">{heroDateDisplay}</p>
          </div>

          <button
            type="button"
            className="voyage-scroll-pill"
            onClick={scrollToNext}
            aria-label="Gulir ke bagian selanjutnya"
          >
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="7" y1="2" x2="7" y2="13" />
              <polyline points="3,9.5 7,13.5 11,9.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stage 3B: Lush 4-Corner & Bottom Floral Garlands */}
      <img src={floralCorner} alt="" className="voyage-floral voyage-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="voyage-floral voyage-floral-tr" aria-hidden="true" />
      <img src={floralBottom} alt="" className="voyage-floral-bottom" aria-hidden="true" />
    </section>
  );
}
