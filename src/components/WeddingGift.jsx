import { useState } from 'react';
import { weddingConfig } from '../data/weddingConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';
import toileBg from '../assets/voyage/toile-wallpaper-bg.webp';
import sailingShip from '../assets/voyage/sailing-ship.webp';
import floralCorner from '../assets/voyage/floral-garland-corner.webp';
import './WeddingGift.css';

export default function WeddingGift() {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const { ref, isVisible } = useScrollReveal({ threshold: 0.14 });
  const { giftIntro, bankAccounts, giftContacts } = weddingConfig;

  const handleCopy = async (accountNumber, index) => {
    const cleanNumber = accountNumber.replace(/\s+/g, '');
    try {
      await navigator.clipboard.writeText(cleanNumber);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = cleanNumber;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2400);
  };

  return (
    <section
      id="wedding-gift"
      className={`gift-voyage ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <img src={toileBg} alt="" className="gift-toile-bg" aria-hidden="true" />
      <img src={floralCorner} alt="" className="gift-floral gift-floral-tl" aria-hidden="true" />
      <img src={floralCorner} alt="" className="gift-floral gift-floral-br" aria-hidden="true" />

      <div className="gift-voyage-card">
        <img src={sailingShip} alt="" className="gift-ship-wm" aria-hidden="true" />

        <div className="gift-voyage-inner">
          <div className="gift-icon-wrap" aria-hidden="true">
            <svg width="42" height="40" viewBox="0 0 64 60" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M32 18 C25 8, 14 10, 18 18 C21 22, 28 20, 32 18 Z" />
              <path d="M32 18 C39 8, 50 10, 46 18 C43 22, 36 20, 32 18 Z" />
              <rect x="11" y="19" width="42" height="9" rx="2" />
              <rect x="14" y="28" width="36" height="24" rx="2" />
              <line x1="32" y1="19" x2="32" y2="52" />
            </svg>
          </div>

          <h2 className="gift-heading font-script">Wedding Gift</h2>

          <p className="gift-intro">{giftIntro.line1}</p>
          <p className="gift-intro gift-intro--sub">{giftIntro.line2}</p>

          <div className="gift-accounts">
            {bankAccounts.map((account, index) => (
              <div className="gift-bank-box" key={`${account.bank}-${index}`}>
                <p className="gift-bank-name font-display">{account.bank}</p>
                <p className="gift-account-number font-serif">{account.accountNumber}</p>
                {account.accountName && (
                  <p className="gift-account-holder">a.n {account.accountName}</p>
                )}

                <div className="gift-copy-wrap">
                  <button
                    type="button"
                    className="btn-slate-pill gift-copy-btn"
                    onClick={() => handleCopy(account.accountNumber, index)}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    <span>{copiedIndex === index ? 'Tersalin!' : 'Salin Nomor'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {giftContacts && giftContacts.length > 0 && (
            <div className="gift-contacts">
              <p className="gift-contacts-note">Konfirmasi pengiriman hadiah:</p>
              <div className="gift-contacts-row">
                {giftContacts.map((c) => (
                  <a
                    key={c.name}
                    href={c.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gift-contact-pill"
                  >
                    {c.name} — {c.displayPhone}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
