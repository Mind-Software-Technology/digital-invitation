import { useState, useEffect, useCallback } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import gallery1 from '../assets/photos/gallery-1.webp';
import gallery2 from '../assets/photos/gallery-2.webp';
import gallery3 from '../assets/photos/gallery-3.webp';
import gallery4 from '../assets/photos/gallery-4.webp';
import gallery5 from '../assets/photos/gallery-5.webp';
import gallery6 from '../assets/photos/gallery-6.webp';
import gallery7 from '../assets/photos/gallery-7.webp';
import storyProfile from '../assets/photos/story-profile.webp';
import galleryOutdoor1 from '../assets/photos/gallery-outdoor-1.webp';
import galleryOutdoor2 from '../assets/photos/gallery-outdoor-2.webp';
import './Gallery.css';

const GALLERY_PHOTOS = [
  { src: gallery1, alt: 'Potret prewedding Hari dan Nisa 1' },
  { src: gallery2, alt: 'Potret prewedding Hari dan Nisa 2' },
  { src: gallery3, alt: 'Potret prewedding Hari dan Nisa 3' },
  { src: gallery4, alt: 'Potret prewedding Hari dan Nisa 4' },
  { src: gallery5, alt: 'Potret prewedding Hari dan Nisa 5' },
  { src: gallery6, alt: 'Potret prewedding Hari' },
  { src: gallery7, alt: 'Potret prewedding Nisa' },
  { src: storyProfile, alt: 'Potret studio Hari dan Nisa' },
  { src: galleryOutdoor1, alt: 'Potret outdoor Hari dan Nisa 1' },
  { src: galleryOutdoor2, alt: 'Potret outdoor Hari dan Nisa 2' },
];

function GalleryBand({ className, children }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.15 });
  return (
    <div className={`gallery-band ${className} ${isVisible ? 'is-visible' : ''}`} ref={ref}>
      {children}
    </div>
  );
}

export default function Gallery() {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length));
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % GALLERY_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, close, showPrev, showNext]);

  return (
    <section
      id="gallery"
      className={`gallery-voyage ${isVisible ? 'is-visible' : ''}`}
      ref={ref}
    >
      <div className="gallery-voyage-inner">
        <p className="gallery-eyebrow font-display">OUR MOMENTS</p>
        <h2 className="gallery-heading font-script">Gallery</h2>

        <div className="gallery-collage">
          {/* Band 1: Left stacked 2 + Right tall hero */}
          <GalleryBand className="gallery-band--right-tall">
            <div className="gallery-stack">
              <button type="button" className="gallery-tile gallery-tile--stagger-1" onClick={() => setActiveIndex(0)} aria-label={`Perbesar ${GALLERY_PHOTOS[0].alt}`}>
                <img src={GALLERY_PHOTOS[0].src} alt={GALLERY_PHOTOS[0].alt} loading="lazy" />
              </button>
              <button type="button" className="gallery-tile gallery-tile--stagger-2" onClick={() => setActiveIndex(1)} aria-label={`Perbesar ${GALLERY_PHOTOS[1].alt}`}>
                <img src={GALLERY_PHOTOS[1].src} alt={GALLERY_PHOTOS[1].alt} loading="lazy" />
              </button>
            </div>
            <button type="button" className="gallery-tile gallery-tile--tall gallery-tile--stagger-3" onClick={() => setActiveIndex(2)} aria-label={`Perbesar ${GALLERY_PHOTOS[2].alt}`}>
              <img src={GALLERY_PHOTOS[2].src} alt={GALLERY_PHOTOS[2].alt} loading="lazy" />
            </button>
          </GalleryBand>

          {/* Band 2: Left tall hero + Right stacked 2 */}
          <GalleryBand className="gallery-band--left-tall">
            <button type="button" className="gallery-tile gallery-tile--tall gallery-tile--stagger-1" onClick={() => setActiveIndex(3)} aria-label={`Perbesar ${GALLERY_PHOTOS[3].alt}`}>
              <img src={GALLERY_PHOTOS[3].src} alt={GALLERY_PHOTOS[3].alt} loading="lazy" />
            </button>
            <div className="gallery-stack">
              <button type="button" className="gallery-tile gallery-tile--stagger-2" onClick={() => setActiveIndex(4)} aria-label={`Perbesar ${GALLERY_PHOTOS[4].alt}`}>
                <img src={GALLERY_PHOTOS[4].src} alt={GALLERY_PHOTOS[4].alt} loading="lazy" />
              </button>
              <button type="button" className="gallery-tile gallery-tile--stagger-3" onClick={() => setActiveIndex(5)} aria-label={`Perbesar ${GALLERY_PHOTOS[5].alt}`}>
                <img src={GALLERY_PHOTOS[5].src} alt={GALLERY_PHOTOS[5].alt} loading="lazy" />
              </button>
            </div>
          </GalleryBand>

          {/* Band 3: Studio duo row */}
          <GalleryBand className="gallery-band--duo">
            <button type="button" className="gallery-tile gallery-tile--duo gallery-tile--stagger-1" onClick={() => setActiveIndex(6)} aria-label={`Perbesar ${GALLERY_PHOTOS[6].alt}`}>
              <img src={GALLERY_PHOTOS[6].src} alt={GALLERY_PHOTOS[6].alt} loading="lazy" />
            </button>
            <button type="button" className="gallery-tile gallery-tile--duo gallery-tile--stagger-2" onClick={() => setActiveIndex(7)} aria-label={`Perbesar ${GALLERY_PHOTOS[7].alt}`}>
              <img src={GALLERY_PHOTOS[7].src} alt={GALLERY_PHOTOS[7].alt} loading="lazy" />
            </button>
          </GalleryBand>

          {/* Band 4: Outdoor mountain couple duo row */}
          <GalleryBand className="gallery-band--duo">
            <button type="button" className="gallery-tile gallery-tile--outdoor gallery-tile--stagger-1" onClick={() => setActiveIndex(8)} aria-label={`Perbesar ${GALLERY_PHOTOS[8].alt}`}>
              <img src={GALLERY_PHOTOS[8].src} alt={GALLERY_PHOTOS[8].alt} loading="lazy" />
            </button>
            <button type="button" className="gallery-tile gallery-tile--outdoor gallery-tile--stagger-2" onClick={() => setActiveIndex(9)} aria-label={`Perbesar ${GALLERY_PHOTOS[9].alt}`}>
              <img src={GALLERY_PHOTOS[9].src} alt={GALLERY_PHOTOS[9].alt} loading="lazy" />
            </button>
          </GalleryBand>
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto galeri"
          onClick={close}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={close} aria-label="Tutup pratinjau">
              ✕
            </button>
            <img src={GALLERY_PHOTOS[activeIndex].src} alt={GALLERY_PHOTOS[activeIndex].alt} className="lightbox-img" />
            <div className="lightbox-controls">
              <button type="button" className="lightbox-nav" onClick={showPrev} aria-label="Foto sebelumnya">‹</button>
              <span className="lightbox-counter">{activeIndex + 1} / {GALLERY_PHOTOS.length}</span>
              <button type="button" className="lightbox-nav" onClick={showNext} aria-label="Foto berikutnya">›</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
