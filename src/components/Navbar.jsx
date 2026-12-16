import React, { useState } from 'react';

export default function Navbar({ t }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#story', label: t.navStory },
    { href: '#events', label: t.navEvents },
    { href: '#gallery', label: t.navGallery },
    { href: '#venue', label: t.navVenue },
    { href: '#rsvp', label: t.navRsvp, cta: true }
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#hero" className="brand-monogram" aria-label="অমিত ও সায়ন্তি">
          <span className="monogram-ring">
            অ <small>♥</small> সা
          </span>
          <span className="brand-text">{t.navBrand}</span>
        </a>

        <nav className="main-nav" aria-label="প্রাথমিক নেভিগেশন">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={link.cta ? 'nav-cta' : undefined}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="মেনু খুলুন"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
