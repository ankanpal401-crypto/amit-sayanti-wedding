import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/translations';
import { MarigoldToran, ToporMukutCrest } from './BiyebariMotifs';

const toBengaliDigits = (str) =>
  String(str).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

function calculateRemaining(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: '০০', hours: '০০', mins: '০০', secs: '০০' };
  }
  const pad2 = (n) => toBengaliDigits(String(Math.max(0, n)).padStart(2, '0'));
  return {
    days: pad2(Math.floor(diff / (1000 * 60 * 60 * 24))),
    hours: pad2(Math.floor((diff / (1000 * 60 * 60)) % 24)),
    mins: pad2(Math.floor((diff / (1000 * 60)) % 60)),
    secs: pad2(Math.floor((diff / 1000) % 60))
  };
}

export default function HeroSection({ t }) {
  const targetMs = new Date(WEDDING_CONFIG.weddingDateIso).getTime();
  const [timeLeft, setTimeLeft] = useState(() => calculateRemaining(targetMs));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateRemaining(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  const boxes = [
    { value: timeLeft.days, label: t.cdDays },
    { value: timeLeft.hours, label: t.cdHours },
    { value: timeLeft.mins, label: t.cdMins },
    { value: timeLeft.secs, label: t.cdSecs }
  ];

  return (
    <section id="hero" className="hero-section">
      {/* Hanging Genda Phool & Mango-Leaf Biyebari Toran */}
      <MarigoldToran />

      <div className="hero-bg-pattern" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-text reveal">
          <div className="hero-crest-row">
            <ToporMukutCrest className="hero-topor-mini" />
            <p className="hero-kicker">{t.heroBlessing}</p>
          </div>

          <h2 className="hero-title">
            <span className="hero-name">{t.groomName}</span>
            <span className="hero-weds">{t.heroWeds}</span>
            <span className="hero-name">{t.brideName}</span>
          </h2>
          <p className="hero-tagline">{t.heroTagline}</p>

          <div className="countdown-wrapper" aria-label="Wedding Countdown Timer">
            <p className="countdown-label">
              <span className="pulse-dot" aria-hidden="true" /> {t.countdownLabel}
            </p>
            <div className="countdown-grid">
              {boxes.map((b) => (
                <div className="count-box" key={b.label}>
                  <span className="count-num">{b.value}</span>
                  <span className="count-unit">{b.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-cta-row">
            <a href="#events" className="btn-royal">
              {t.heroViewEvents}
            </a>
            <a href="#rsvp" className="btn-outline-gold">
              {t.heroRsvpBtn}
            </a>
          </div>
        </div>

        <div className="hero-portrait-wrap reveal">
          <div className="arch-frame">
            <div className="arch-mandala-halo" aria-hidden="true" />
            <div className="arch-sindoor-seal" aria-hidden="true">
              শুভ বিবাহ
            </div>
            <img
              src="./assets/images/couple-portrait.jpg"
              alt="অমিত কুমার পাল ও সায়ন্তি দাস"
              className="hero-couple-img"
            />
            <div className="arch-caption">
              <span>{t.archCaption}</span>
            </div>
          </div>

          {/* Individual Bor & Bou Portrait Medallions */}
          <div className="hero-bor-bou-pair">
            <a href="#story" className="bor-bou-card">
              <img src="./assets/images/groom-amit.jpg" alt={t.groomName} />
              <div className="bor-bou-meta">
                <small>শুভ বর</small>
                <strong>{t.groomName}</strong>
              </div>
            </a>
            <a href="#story" className="bor-bou-card">
              <img src="./assets/images/bride-sayanti.jpg" alt={t.brideName} />
              <div className="bor-bou-meta">
                <small>শুভ কনে</small>
                <strong>{t.brideName}</strong>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="section-divider-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path
            d="M0,45 C240,85 480,5 720,45 C960,85 1200,5 1440,45 L1440,70 L0,70 Z"
            fill="#0A2A1E"
          />
        </svg>
      </div>
    </section>
  );
}
