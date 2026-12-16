import React from 'react';

/* ==========================================================================
   AUTHENTIC BANGALI BIYEBARI SVG MOTIFS
   - Topor & Mukut Crest (টোপর ও মুকুট)
   - Genda Phool & Aam-Pata Toran (গাঁদা ফুল ও আমপাতার তোরণ)
   - Traditional Alpona Band (বাঙালি আলপনা)
   - Kalka Corner Filigree (কলকা নকশা)
   ========================================================================== */

export function ToporMukutCrest({ className = 'topor-mukut-svg' }) {
  return (
    <svg className={className} viewBox="0 0 180 96" aria-hidden="true">
      <defs>
        <linearGradient id="biyebariGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4C8" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A7214" />
        </linearGradient>
      </defs>

      {/* Left: Groom's Topor (টোপর) */}
      <g transform="translate(20, 8)">
        <path
          d="M28 4 L34 22 L42 46 L14 46 L22 22 Z"
          fill="rgba(253,248,245,0.12)"
          stroke="url(#biyebariGold)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <ellipse cx="28" cy="48" rx="18" ry="5" fill="none" stroke="url(#biyebariGold)" strokeWidth="1.6" />
        <path d="M18 35 Q28 29 38 35" fill="none" stroke="#F4E4B7" strokeWidth="1.1" />
        <circle cx="28" cy="4" r="2.5" fill="#F4E4B7" />
        {/* Hanging Chandmala Jhumko */}
        <line x1="14" y1="50" x2="14" y2="62" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="14" cy="64" r="2" fill="#F4E4B7" />
        <line x1="42" y1="50" x2="42" y2="62" stroke="#D4AF37" strokeWidth="1" />
        <circle cx="42" cy="64" r="2" fill="#F4E4B7" />
      </g>

      {/* Center: Sacred Mangalik Kalash / Lotus Heart */}
      <g transform="translate(66, 18)">
        <path
          d="M24 6 C30 18, 38 24, 24 40 C10 24, 18 18, 24 6 Z"
          fill="rgba(212,175,55,0.18)"
          stroke="url(#biyebariGold)"
          strokeWidth="1.6"
        />
        <path
          d="M24 40 C36 28, 46 26, 48 14 C39 18, 32 24, 24 40 Z"
          fill="none"
          stroke="url(#biyebariGold)"
          strokeWidth="1.3"
        />
        <path
          d="M24 40 C12 28, 2 26, 0 14 C9 18, 16 24, 24 40 Z"
          fill="none"
          stroke="url(#biyebariGold)"
          strokeWidth="1.3"
        />
        <circle cx="24" cy="47" r="3" fill="#F4E4B7" />
      </g>

      {/* Right: Bride's Mukut (মুকুট) */}
      <g transform="translate(104, 14)">
        <path
          d="M10 42 C10 24, 20 14, 28 8 C36 14, 46 24, 46 42 Z"
          fill="rgba(253,248,245,0.12)"
          stroke="url(#biyebariGold)"
          strokeWidth="1.7"
        />
        <path
          d="M16 42 C18 28, 23 20, 28 14 C33 20, 38 28, 40 42"
          fill="none"
          stroke="#F4E4B7"
          strokeWidth="1.1"
        />
        <path d="M8 42 Q28 36 48 42" fill="none" stroke="url(#biyebariGold)" strokeWidth="2" />
        <circle cx="28" cy="6" r="2.6" fill="#F4E4B7" />
        <circle cx="17" cy="22" r="1.5" fill="#F4E4B7" />
        <circle cx="39" cy="22" r="1.5" fill="#F4E4B7" />
      </g>

      {/* Bottom Alpona Swirl */}
      <path d="M24 82 Q90 68 156 82" fill="none" stroke="url(#biyebariGold)" strokeWidth="1.4" />
      <circle cx="90" cy="84" r="3.2" fill="#D4AF37" />
      <circle cx="55" cy="80" r="1.8" fill="#F4E4B7" />
      <circle cx="125" cy="80" r="1.8" fill="#F4E4B7" />
    </svg>
  );
}

export function MarigoldToran() {
  const loops = Array.from({ length: 12 });
  return (
    <div className="marigold-toran" aria-hidden="true">
      <svg viewBox="0 0 1200 72" preserveAspectRatio="none" className="toran-svg">
        {loops.map((_, i) => {
          const x = i * 100;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              {/* Draped Marigold Garland */}
              <path
                d="M0,4 Q50,52 100,4"
                fill="none"
                stroke="#F2B705"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="1 7"
              />
              <path
                d="M4,6 Q50,48 96,6"
                fill="none"
                stroke="#FF8C00"
                strokeWidth="2.5"
                strokeDasharray="2 9"
              />
              {/* Mango Leaves (আমপাতা) */}
              <path d="M22,10 C18,22 21,28 24,31 C27,28 29,22 25,10 Z" fill="#1E5C3A" opacity="0.9" />
              <path d="M76,10 C72,22 75,28 78,31 C81,28 83,22 79,10 Z" fill="#1E5C3A" opacity="0.9" />
              {/* Center Rajnigandha + Genda Jhumko */}
              <circle cx="50" cy="30" r="5" fill="#F2B705" />
              <circle cx="50" cy="30" r="2.2" fill="#FFF7D6" />
              <line x1="50" y1="35" x2="50" y2="54" stroke="#FDF8F5" strokeWidth="1.4" strokeDasharray="2 2" />
              <circle cx="50" cy="58" r="4.2" fill="#D94E1F" />
              <circle cx="50" cy="58" r="1.8" fill="#FFD966" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function AlponaBand({ variant = 'light' }) {
  const strokeColor = variant === 'dark' ? '#F4E4B7' : '#6B0F1A';
  const dotColor = variant === 'dark' ? '#D4AF37' : '#D4AF37';
  const units = Array.from({ length: 10 });

  return (
    <div className="alpona-band" aria-hidden="true">
      <svg viewBox="0 0 1000 44" preserveAspectRatio="xMidYMid meet">
        {units.map((_, idx) => {
          const x = idx * 100;
          return (
            <g key={idx} transform={`translate(${x}, 0)`} opacity="0.55">
              <path
                d="M0,22 Q25,4 50,22 Q75,40 100,22"
                fill="none"
                stroke={strokeColor}
                strokeWidth="1.4"
              />
              <path
                d="M0,22 Q25,40 50,22 Q75,4 100,22"
                fill="none"
                stroke={dotColor}
                strokeWidth="1.1"
              />
              <circle cx="25" cy="22" r="2.5" fill={dotColor} />
              <circle cx="50" cy="22" r="3.2" fill={strokeColor} />
              <circle cx="75" cy="22" r="2.5" fill={dotColor} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function KalkaCorner({ position = 'tl' }) {
  return (
    <svg className={`kalka-corner ${position}`} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M6,58 L6,12 C6,8 8,6 12,6 L58,6"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="1.8"
      />
      <path
        d="M12,38 C12,20 20,12 38,12 C26,18 22,26 12,38 Z"
        fill="rgba(212,175,55,0.22)"
        stroke="#D4AF37"
        strokeWidth="1.2"
      />
      <circle cx="14" cy="14" r="2.5" fill="#D4AF37" />
      <circle cx="28" cy="10" r="1.4" fill="#D4AF37" />
      <circle cx="10" cy="28" r="1.4" fill="#D4AF37" />
    </svg>
  );
}
