import { weddingConfig } from '../data/weddingConfig';
import { useCountdown } from '../hooks/useCountdown';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { buildGoogleCalendarUrl } from '../lib/calendarUtils';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import './SaveTheDate.css';

export default function SaveTheDate() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
  const { days, hours, minutes, seconds, isExpired } = useCountdown(weddingConfig.weddingDate);
  const { bride, groom, saveTheDate, events } = weddingConfig;

  const calendarUrl = buildGoogleCalendarUrl({
    title: `Pernikahan ${groom.name} & ${bride.name}`,
    startIso: '2026-12-24T10:00:00+07:00',
    endIso: '2026-12-24T14:00:00+07:00',
    location: `${events.akad.venue}, ${events.akad.address}`,
    details: `Akad Nikah: ${events.akad.dateLabel} (${events.akad.time}) di ${events.akad.address}. Resepsi: ${events.resepsi.dateLabel} (${events.resepsi.time}) di ${events.resepsi.address}.`,
  });

  const units = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Minutes' },
    { value: seconds, label: 'Seconds' },
  ];

  return (
    <section
      id="save-the-date"
      className={`std-band ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="std-band-inner">
        {/* Vintage Sailing Ship floating atop the slate band (00:38–00:41) */}
        <img src={sailingShip} alt="" className="std-ship-hero" aria-hidden="true" />

        <h2 className="std-band-title font-display">SAVE THE DATE</h2>

        {isExpired ? (
          <p className="std-expired font-serif">Hari Bahagia Telah Tiba</p>
        ) : (
          <div className="std-countdown-grid">
            {units.map((u) => (
              <div className="std-countdown-card" key={u.label}>
                <span className="std-countdown-num font-serif">
                  {String(u.value).padStart(2, '0')}
                </span>
                <span className="std-countdown-label">{u.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="std-band-intro">{saveTheDate.intro}</p>

        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-slate-frosted std-calendar-btn"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span>Add to Calendar</span>
        </a>
      </div>
    </section>
  );
}
