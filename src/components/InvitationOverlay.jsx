import React from 'react';
import { ToporMukutCrest } from './BiyebariMotifs';

function CardCorner({ position }) {
  return (
    <svg className={`card-corner ${position}`} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M8,8 L96,8 M8,8 L8,96" stroke="#D4AF37" strokeWidth="2" fill="none" />
      <path
        d="M16,16 C40,16 40,40 16,40 C40,40 40,66 16,66"
        stroke="#D4AF37"
        strokeWidth="1.3"
        fill="none"
      />
      <path
        d="M16,16 C16,40 40,40 40,16 C40,40 66,40 66,16"
        stroke="#D4AF37"
        strokeWidth="1.3"
        fill="none"
      />
      <circle cx="24" cy="24" r="4" fill="#D4AF37" />
      {position === 'tl' && (
        <>
          <circle cx="52" cy="18" r="2" fill="#D4AF37" />
          <circle cx="18" cy="52" r="2" fill="#D4AF37" />
        </>
      )}
    </svg>
  );
}

export default function InvitationOverlay({
  t,
  isOpening,
  isOpened,
  isRemoved,
  onOpen
}) {
  if (isRemoved) return null;

  const overlayClasses = [
    'card-overlay',
    isOpening ? 'is-opening' : '',
    isOpened ? 'is-opened' : ''
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={overlayClasses}
      role="dialog"
      aria-modal="true"
      aria-labelledby="overlayCoupleTitle"
    >
      {/* Unfolding Biyebari Gate Doors */}
      <div className="door-panel door-left" aria-hidden="true">
        <div className="door-mandala-half door-mandala-left" />
      </div>
      <div className="door-panel door-right" aria-hidden="true">
        <div className="door-mandala-half door-mandala-right" />
      </div>

      {/* Central Royal Bengali Patrika Card */}
      <div
        className="royal-card"
        tabIndex={0}
        role="button"
        aria-label={t.tapToOpen}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen();
          }
        }}
      >
        <div className="royal-card-inner">
          <CardCorner position="tl" />
          <CardCorner position="tr" />
          <CardCorner position="bl" />
          <CardCorner position="br" />

          <div className="card-crest" aria-hidden="true">
            <ToporMukutCrest />
          </div>

          <p className="card-sanskrit">{t.cardMantra}</p>
          <p className="card-subtitle">{t.cardSub}</p>

          <div className="card-divider">
            <span />
            <i>✦</i>
            <span />
          </div>

          <div className="card-cameo-pair">
            <div className="cameo-item">
              <img src="./assets/images/groom-amit.jpg" alt={t.groomName} />
              <span>বর</span>
            </div>
            <span className="cameo-heart" aria-hidden="true">
              ♥
            </span>
            <div className="cameo-item">
              <img src="./assets/images/bride-sayanti.jpg" alt={t.brideName} />
              <span>বউ</span>
            </div>
          </div>

          <h1 id="overlayCoupleTitle" className="card-names">
            <span className="name-line">{t.groomName}</span>
            <span className="amp-badge">{t.wedsWord}</span>
            <span className="name-line">{t.brideName}</span>
          </h1>

          <p className="card-date-pill">{t.weddingDateDisplay}</p>

          <button
            type="button"
            className="glow-open-btn"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            <span className="btn-shimmer" />
            <span className="btn-icon" aria-hidden="true">
              🐚
            </span>
            <span>{t.tapToOpen}</span>
          </button>

          <p className="card-hint">{t.cardHint}</p>
        </div>
      </div>
    </div>
  );
}
