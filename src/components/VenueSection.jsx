import React from 'react';
import { WEDDING_CONFIG } from '../data/translations';
import { AlponaBand, KalkaCorner } from './BiyebariMotifs';

export default function VenueSection({ t }) {
  return (
    <section id="venue" className="section venue-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-ornament" aria-hidden="true">
            ✦ 🏛️ ✦
          </span>
          <p className="section-eyebrow">{t.venueEyebrow}</p>
          <h2 className="section-title">{t.venueTitle}</h2>
          <AlponaBand variant="dark" />
        </div>

        <div className="venue-grid reveal">
          <div className="venue-details-card">
            <KalkaCorner position="tl" />
            <span className="venue-pill">{t.venuePill}</span>
            <h3>{t.venueName}</h3>
            <p className="venue-address">{t.venueAddress}</p>

            <ul className="venue-highlights">
              <li>
                <span aria-hidden="true">📅</span>
                <div>
                  <strong>{t.venueDateLbl}</strong>
                  <p>{t.venueDateVal}</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">🚗</span>
                <div>
                  <strong>{t.venueParkLbl}</strong>
                  <p>{t.venueParkVal}</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">📞</span>
                <div>
                  <strong>{t.venueContactLbl}</strong>
                  <p>{t.venueContactVal}</p>
                </div>
              </li>
            </ul>

            <a
              href={WEDDING_CONFIG.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal venue-map-btn"
            >
              {t.getDirections}
            </a>
          </div>

          <div className="venue-map-frame">
            <iframe
              title="Wedding Venue Map Location"
              src={WEDDING_CONFIG.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
