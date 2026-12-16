import React, { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/translations';
import { AlponaBand, KalkaCorner } from './BiyebariMotifs';

export default function GallerySection({ t }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const isLightboxOpen = activeIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isLightboxOpen]);

  const activeItem = isLightboxOpen ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-ornament" aria-hidden="true">
            ✦ 📸 ✦
          </span>
          <p className="section-eyebrow">{t.galleryEyebrow}</p>
          <h2 className="section-title">{t.galleryTitle}</h2>
          <p className="section-subtitle">{t.gallerySubtitle}</p>
          <AlponaBand variant="dark" />
        </div>

        <div className="gallery-bento-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.src}
              className={`gallery-item${item.wide ? ' bento-featured' : ''}${
                item.contain ? ' contain-fit' : ''
              } reveal`}
              tabIndex={0}
              role="button"
              aria-label={t[item.capKey]}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
            >
              <KalkaCorner position="tl" />
              <KalkaCorner position="br" />
              <img src={item.src} alt={item.alt} loading="lazy" />
              <figcaption className="gallery-caption">
                <span>{t[item.capKey]}</span>
                <small>{t.galZoom}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {isLightboxOpen && activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo Lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            className="lb-btn lb-close"
            aria-label="Close Gallery"
            onClick={() => setActiveIndex(null)}
          >
            &times;
          </button>
          <button
            type="button"
            className="lb-btn lb-prev"
            aria-label="Previous Photo"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
            }
          >
            &#10094;
          </button>
          <div className="lb-content">
            <img src={activeItem.src} alt={activeItem.alt} />
            <p className="lb-caption">{t[activeItem.capKey]}</p>
          </div>
          <button
            type="button"
            className="lb-btn lb-next"
            aria-label="Next Photo"
            onClick={() => setActiveIndex((prev) => (prev + 1) % GALLERY_ITEMS.length)}
          >
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}
