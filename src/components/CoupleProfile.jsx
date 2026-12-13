import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import FloralPortrait from './FloralPortrait';
import groomPhoto from '../assets/photos/groom-portrait.webp';
import bridePhoto from '../assets/photos/bride-portrait.webp';
import toileBg from '../assets/voyage/toile-wallpaper-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import floralBottom from '../assets/voyage/floral-bottom-border.webp';
import './CoupleProfile.css';

function SocialRow({ igUrl, igHandle, igAltUrl, igAltHandle, tiktokUrl, tiktokHandle }) {
  return (
    <div className="couple-socials">
      {igUrl && (
        <a href={igUrl} target="_blank" rel="noopener noreferrer" className="btn-slate-pill couple-pill-primary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4.5" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          <span>{igHandle}</span>
        </a>
      )}
      <div className="couple-sub-socials">
        {igAltUrl && (
          <a href={igAltUrl} target="_blank" rel="noopener noreferrer" className="couple-pill-sub">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4.5" />
            </svg>
            <span>{igAltHandle}</span>
          </a>
        )}
        {tiktokUrl && (
          <a href={tiktokUrl} target="_blank" rel="noopener noreferrer" className="couple-pill-sub">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.27a8.28 8.28 0 004.76 1.5v-3.4a4.85 4.85 0 01-1-.68z" />
            </svg>
            <span>{tiktokHandle}</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function CoupleProfile() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const { ref: groomRef, isVisible: groomVisible } = useScrollReveal({ threshold: 0.16 });
  const { ref: dividerRef, isVisible: dividerVisible } = useScrollReveal({ threshold: 0.35 });
  const { ref: brideRef, isVisible: brideVisible } = useScrollReveal({ threshold: 0.16 });
  const { coupleIntro, groom, bride } = weddingConfig;

  return (
    <section
      id="couple-profile"
      className={`couple-voyage ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <img src={toileBg} alt="" className="couple-toile-bg" aria-hidden="true" />
      <img src={floralCorner} alt="" className="couple-floral couple-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="couple-floral couple-floral-tr" aria-hidden="true" />
      <img src={floralBottom} alt="" className="couple-floral-bottom" aria-hidden="true" />

      <div className="couple-arch-card">
        <img src={sailingShip} alt="" className="couple-ship-watermark couple-ship-top" aria-hidden="true" />
        <img src={sailingShip} alt="" className="couple-ship-watermark couple-ship-bottom" aria-hidden="true" />

        <div className="couple-arch-content">
          <h2 className="couple-heading font-serif">
            We Are
            <br />
            Getting Married!
          </h2>

          <p className="couple-prayer">{coupleIntro.prayer}</p>

          {/* Groom First — Hari Rahman Hakim */}
          <article
            className={`couple-person couple-person--first ${groomVisible ? 'is-visible' : ''}`}
            ref={groomRef}
          >
            <FloralPortrait
              src={groomPhoto}
              alt={`Potret ${groom.fullName}`}
              size="md"
              objectPosition="center 18%"
              className="couple-portrait-medallion"
            />
            <p className="couple-nickname font-script">{groom.name}</p>
            <h3 className="couple-fullname font-serif">{groom.fullName}</h3>
            <p className="couple-lineage">
              {groom.childOrder}
              <br />
              {groom.father} &amp; {groom.mother}
            </p>
            <SocialRow
              igUrl={groom.instagram}
              igHandle={groom.instagramHandle}
              tiktokUrl={groom.tiktok}
              tiktokHandle={groom.tiktokHandle}
            />
          </article>

          {/* Hairline Ampersand Divider */}
          <div
            className={`couple-amp-divider ${dividerVisible ? 'is-visible' : ''}`}
            ref={dividerRef}
            aria-hidden="true"
          >
            <span className="couple-amp-line" />
            <span className="couple-amp-glyph font-display">&amp;</span>
            <span className="couple-amp-line" />
          </div>

          {/* Bride Second — Nurul Nisa Afrianti */}
          <article
            className={`couple-person couple-person--second ${brideVisible ? 'is-visible' : ''}`}
            ref={brideRef}
          >
            <FloralPortrait
              src={bridePhoto}
              alt={`Potret ${bride.fullName}`}
              size="md"
              mirrorFrame
              objectPosition="center 16%"
              className="couple-portrait-medallion"
            />
            <p className="couple-nickname font-script">{bride.name}</p>
            <h3 className="couple-fullname font-serif">{bride.fullName}</h3>
            <p className="couple-lineage">
              {bride.childOrder}
              <br />
              {bride.father} &amp; {bride.mother}
            </p>
            <SocialRow
              igUrl={bride.instagram}
              igHandle={bride.instagramHandle}
              igAltUrl={bride.instagramSecondary}
              igAltHandle={bride.instagramSecondaryHandle}
              tiktokUrl={bride.tiktok}
              tiktokHandle={bride.tiktokHandle}
            />
          </article>
        </div>
      </div>
    </section>
  );
}
