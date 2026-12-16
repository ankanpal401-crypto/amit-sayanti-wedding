import React, { useEffect, useState } from 'react';
import { AlponaBand, KalkaCorner } from './BiyebariMotifs';

function FamilyDetailsList({ heading, items }) {
  return (
    <div className="family-details-card">
      <p className="family-details-title">{heading}</p>
      <dl className="family-details-list">
        {items.map((item) => (
          <div className="family-row" key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function StorySection({ t }) {
  const [cardZoomOpen, setCardZoomOpen] = useState(false);

  useEffect(() => {
    if (!cardZoomOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setCardZoomOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [cardZoomOpen]);

  return (
    <section id="story" className="section story-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-ornament" aria-hidden="true">
            ✦ 🪷 ✦
          </span>
          <p className="section-eyebrow">{t.storyEyebrow}</p>
          <h2 className="section-title">{t.storyTitle}</h2>
          <p className="section-subtitle">{t.storySubtitle}</p>
          <AlponaBand variant="dark" />
        </div>

        {/* Natok - Porinoy Poetic Prologue from the Printed Card */}
        <div className="natok-prologue reveal">
          <p className="natok-heading">{t.natokTitle}</p>
          <p className="family-union-ribbon">✦ {t.familyUnionLine} ✦</p>
          <div className="natok-credits">
            {t.natokCredits.map((credit) => (
              <div className="natok-credit-pill" key={credit.label}>
                <span>{credit.label}:</span>
                <strong>{credit.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="couple-cards-grid">
          <article className="person-card reveal">
            <KalkaCorner position="tl" />
            <KalkaCorner position="tr" />
            <div className="person-photo-frame">
              <img
                src="./assets/images/groom-amit.jpg"
                alt="Amit Kumar Pal — The Groom"
                loading="lazy"
              />
              <span className="role-badge">{t.groomBadge}</span>
            </div>
            <div className="person-body">
              <h3>{t.groomName}</h3>
              <FamilyDetailsList heading={t.groomFamilyHeading} items={t.groomDetails} />
              <p className="person-bio">{t.groomBio}</p>
            </div>
          </article>

          <div className="union-medallion reveal" aria-hidden="true">
            <div className="medallion-circle">
              <span className="medallion-bengali">শুভ পরিণয়</span>
              <span className="medallion-heart">♥</span>
              <span className="medallion-year">১৪ই মাঘ</span>
            </div>
          </div>

          <article className="person-card reveal">
            <KalkaCorner position="tl" />
            <KalkaCorner position="tr" />
            <div className="person-photo-frame">
              <img
                src="./assets/images/bride-sayanti.jpg"
                alt="Sayanti Das — The Bride"
                loading="lazy"
              />
              <span className="role-badge">{t.brideBadge}</span>
            </div>
            <div className="person-body">
              <h3>{t.brideName}</h3>
              <FamilyDetailsList heading={t.brideFamilyHeading} items={t.brideDetails} />
              <p className="person-bio">{t.brideBio}</p>
            </div>
          </article>
        </div>

        {/* Official Printed Wedding Card (Patrika) Showcase */}
        <div className="patrika-showcase reveal">
          <KalkaCorner position="tl" />
          <KalkaCorner position="br" />
          <div
            className="patrika-image-wrap"
            role="button"
            tabIndex={0}
            aria-label={t.patrikaZoomHint}
            onClick={() => setCardZoomOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setCardZoomOpen(true);
              }
            }}
          >
            <img
              src="./assets/images/wedding-card.jpg"
              alt="Official Bengali Wedding Card — Natok Porinoy"
              loading="lazy"
            />
            <span className="patrika-zoom-badge">{t.patrikaZoomHint}</span>
          </div>

          <div className="patrika-details">
            <span className="venue-pill">{t.patrikaEyebrow}</span>
            <h3>{t.patrikaTitle}</h3>
            <div className="patrika-points">
              <div className="patrika-point">
                <strong>{t.patrikaCeremonyLbl}</strong>
                <p>{t.patrikaCeremonyVal}</p>
              </div>
              <div className="patrika-point">
                <strong>{t.patrikaInviteLbl}</strong>
                <p>{t.patrikaInviteVal}</p>
              </div>
              <div className="patrika-point">
                <strong>{t.patrikaRouteLbl}</strong>
                <p>{t.patrikaRouteVal}</p>
              </div>
            </div>
            <button
              type="button"
              className="btn-royal"
              onClick={() => setCardZoomOpen(true)}
            >
              {t.patrikaZoomHint}
            </button>
          </div>
        </div>

        <div className="story-quote-box reveal">
          <KalkaCorner position="tl" />
          <KalkaCorner position="br" />
          <div className="quote-mark" aria-hidden="true">
            “
          </div>
          <p>{t.coupleQuote}</p>
          <span className="quote-author">{t.coupleQuoteAuthor}</span>
        </div>
      </div>

      {cardZoomOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.patrikaTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCardZoomOpen(false);
          }}
        >
          <button
            type="button"
            className="lb-btn lb-close"
            aria-label="Close Card"
            onClick={() => setCardZoomOpen(false)}
          >
            &times;
          </button>
          <div className="lb-content">
            <img
              src="./assets/images/wedding-card.jpg"
              alt="Official Bengali Wedding Card — Natok Porinoy"
            />
            <p className="lb-caption">{t.patrikaTitle}</p>
          </div>
        </div>
      )}
    </section>
  );
}
