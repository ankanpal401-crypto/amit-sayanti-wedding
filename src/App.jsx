import React, { useEffect, useRef, useState } from 'react';
import { BENGALI_CONTENT } from './data/translations';
import InvitationOverlay from './components/InvitationOverlay';
import PetalsCanvas from './components/PetalsCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import EventsSection from './components/EventsSection';
import GallerySection from './components/GallerySection';
import VenueSection from './components/VenueSection';
import RsvpSection from './components/RsvpSection';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [isOverlayRemoved, setIsOverlayRemoved] = useState(false);

  const musicRef = useRef(null);
  const t = BENGALI_CONTENT;

  // Ensure Bengali document attributes
  useEffect(() => {
    document.body.setAttribute('data-lang', 'bn');
    document.documentElement.setAttribute('lang', 'bn');
  }, []);

  // Lock body scroll while invitation overlay is still closed
  useEffect(() => {
    document.body.classList.toggle('locked-scroll', !isOpened);
    return () => document.body.classList.remove('locked-scroll');
  }, [isOpened]);

  // Scroll reveal observer for main sections
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');

    if (isOpened) {
      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          el.classList.add('is-visible');
        }
      });
    }

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isOpened]);

  const handleOpenInvitation = () => {
    if (isOpening) return;
    setIsOpening(true);
    musicRef.current?.startMusic();

    setTimeout(() => {
      setIsOpened(true);
    }, 850);

    setTimeout(() => {
      setIsOverlayRemoved(true);
    }, 1550);
  };

  return (
    <>
      <InvitationOverlay
        t={t}
        isOpening={isOpening}
        isOpened={isOpened}
        isRemoved={isOverlayRemoved}
        onOpen={handleOpenInvitation}
      />

      <PetalsCanvas />

      <Navbar t={t} />

      <main id="mainContent">
        <HeroSection t={t} />
        <StorySection t={t} />
        <EventsSection t={t} />
        <GallerySection t={t} />
        <VenueSection t={t} />
        <RsvpSection t={t} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-monogram">
            অমিত কুমার পাল <span>♥</span> সায়ন্তি দাস
          </p>
          <p className="footer-sub">{t.footerTagline}</p>
          <p className="footer-credit">Developed By Ankan Pal</p>
        </div>
      </footer>

      <MusicPlayer ref={musicRef} t={t} />
    </>
  );
}
