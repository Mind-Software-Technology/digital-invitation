import { useState } from 'react';
import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import toileBg from '../assets/voyage/toile-wallpaper-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import floralBottom from '../assets/voyage/floral-bottom-border.webp';
import './EventDetails.css';

function RingsIcon() {
  return (
    <svg width="48" height="44" viewBox="0 0 56 50" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Small heart above interlocking rings */}
      <path d="M28 15 C28 15 22 10.8 22 7.6 C22 5.7 23.6 4.4 25.3 4.4 C26.6 4.4 27.6 5.2 28 6.2 C28.4 5.2 29.4 4.4 30.7 4.4 C32.4 4.4 34 5.7 34 7.6 C34 10.8 28 15 28 15 Z" />
      {/* Sparkles */}
      <line x1="17" y1="8" x2="15" y2="6" />
      <line x1="39" y1="8" x2="41" y2="6" />
      {/* Interlocking wedding bands */}
      <circle cx="22.5" cy="31" r="11" />
      <circle cx="22.5" cy="31" r="8.2" strokeWidth="1" opacity="0.55" />
      <circle cx="33.5" cy="31" r="11" />
      <circle cx="33.5" cy="31" r="8.2" strokeWidth="1" opacity="0.55" />
    </svg>
  );
}

function BouquetIcon() {
  return (
    <svg width="46" height="50" viewBox="0 0 52 56" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Three floral heads */}
      <circle cx="26" cy="14" r="5.5" />
      <circle cx="17" cy="18" r="4.5" />
      <circle cx="35" cy="18" r="4.5" />
      <circle cx="26" cy="14" r="2" />
      {/* Leaves */}
      <path d="M12 14 C10 10, 14 7, 17 11" />
      <path d="M40 14 C42 10, 38 7, 35 11" />
      {/* Bouquet wrap cone */}
      <path d="M13 24 L26 48 L39 24 Z" />
      <path d="M19 36 L33 36" />
      {/* Ribbon bow */}
      <path d="M26 36 C22 33, 18 35, 21 39 C23 40, 25 38, 26 36 Z" />
      <path d="M26 36 C30 33, 34 35, 31 39 C29 40, 27 38, 26 36 Z" />
    </svg>
  );
}

function HouseDivider() {
  return (
    <div className="event-house-divider" aria-hidden="true">
      <span className="event-house-line" />
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z" />
      </svg>
      <span className="event-house-line" />
    </div>
  );
}

function EventArchCard({ event, icon, showPreviewToggle = false, mapQuery }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.12 });
  const [showMap, setShowMap] = useState(false);

  return (
    <div className={`event-arch-stage ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      {/* Lush botanical garlands framing top and bottom of each arch card */}
      <img src={floralCorner} alt="" className="ea-floral ea-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="ea-floral ea-floral-tr" aria-hidden="true" />
      <img src={floralBottom} alt="" className="ea-floral-bottom" aria-hidden="true" />

      {/* Gold-bordered translucent cream oval arch card (00:43–00:55) */}
      <article className="event-arch-card">
        <img src={sailingShip} alt="" className="ea-ship-watermark" aria-hidden="true" />

        <div className="ea-content">
          <div className="ea-icon">{icon}</div>

          <h3 className="ea-title font-script">{event.title}</h3>

          <p className="ea-day font-display">{event.day}</p>
          <p className="ea-date font-display">{event.dateUpper}</p>
          <p className="ea-time">{event.time}</p>

          <HouseDivider />

          <p className="ea-venue font-display">{event.venue}</p>
          <p className="ea-address">{event.address}</p>

          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-slate-pill ea-maps-btn"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
            </svg>
            <span>Google Maps</span>
          </a>

          {showPreviewToggle && (
            <>
              <button
                type="button"
                className="ea-map-toggle"
                onClick={() => setShowMap((v) => !v)}
              >
                {showMap ? 'Sembunyikan denah' : 'Lihat pratinjau denah'}
              </button>

              {showMap && (
                <div className="ea-map-embed">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=14&output=embed`}
                    width="100%"
                    height="210"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Denah Lokasi Pernikahan Hari dan Nisa"
                  />
                </div>
              )}
            </>
          )}
        </div>
      </article>
    </div>
  );
}

export default function EventDetails() {
  const { ref: dressRef, isVisible: dressVisible } = useScrollReveal({ threshold: 0.2 });
  const { events, location, dressCode } = weddingConfig;

  return (
    <section id="event-details" className="events-voyage">
      {/* Toile Botanical Backdrop spanning both Gold-Trimmed Event Arches */}
      <div className="events-arches-wrap">
        <img src={toileBg} alt="" className="events-toile-bg" aria-hidden="true" />

        <div className="events-arches-stack">
          <EventArchCard event={events.akad} icon={<RingsIcon />} />

          <EventArchCard
            event={events.resepsi}
            icon={<BouquetIcon />}
            showPreviewToggle
            mapQuery={location.mapQuery}
          />
        </div>
      </div>

      {/* Clean Airy Cream Dress Code Strip */}
      <div className={`dresscode-band ${dressVisible ? 'is-visible' : ''}`} ref={dressRef}>
        <h3 className="dresscode-heading font-script">Dress Code</h3>
        <p className="dresscode-desc font-serif">{dressCode.label}</p>
        <div className="dresscode-swatches" role="list" aria-label="Palet warna dress code">
          {dressCode.colors.map((c, idx) => (
            <div
              className="dresscode-item"
              role="listitem"
              key={c.name}
              style={{ transitionDelay: `${0.36 + idx * 0.14}s` }}
            >
              <span
                className="dresscode-dot"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
              <span className="dresscode-name">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
