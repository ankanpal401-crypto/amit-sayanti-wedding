import React, { useState } from 'react';
import { AlponaBand, KalkaCorner } from './BiyebariMotifs';

export default function EventsSection({ t }) {
  const [selectedId, setSelectedId] = useState('all');

  const visibleEvents =
    selectedId === 'all' ? t.events : t.events.filter((ev) => ev.id === selectedId);

  return (
    <section id="events" className="section events-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-ornament" aria-hidden="true">
            ✦ 🪔 ✦
          </span>
          <p className="section-eyebrow">{t.eventsEyebrow}</p>
          <h2 className="section-title">{t.eventsTitle}</h2>
          <p className="section-subtitle">{t.eventsSubtitle}</p>
          <AlponaBand variant="dark" />
        </div>

        {/* Smart Biyebari Ritual Filter Pills */}
        <div className="event-filter-bar reveal" role="tablist" aria-label="Filter Ceremonies">
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            className={`filter-pill${selectedId === 'all' ? ' active' : ''}`}
            onClick={() => setSelectedId('all')}
          >
            ✦ সকল অনুষ্ঠান
          </button>
          {t.events.map((ev) => (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={selectedId === ev.id}
              className={`filter-pill${selectedId === ev.id ? ' active' : ''}`}
              onClick={() => setSelectedId(ev.id)}
            >
              <span aria-hidden="true">{ev.icon}</span> {ev.title}
            </button>
          ))}
        </div>

        <div className={`timeline-grid${visibleEvents.length === 1 ? ' single-focus' : ''}`}>
          {visibleEvents.map((ev) => (
            <article key={ev.id} className={`event-card${ev.featured ? ' featured' : ''} reveal is-visible`}>
              <KalkaCorner position="tl" />
              <KalkaCorner position="tr" />
              <div className="event-zari-bar" aria-hidden="true" />

              <div className="event-card-top">
                <div className="event-icon" aria-hidden="true">
                  {ev.icon}
                </div>
                <div className="event-meta-top">
                  <span className="event-tag">{ev.tag}</span>
                  <span className="event-date">{ev.date}</span>
                </div>
              </div>

              <h3>{ev.title}</h3>
              <p className="event-time">{ev.time}</p>
              <p className="event-venue">{ev.venue}</p>
              <p className="event-desc">{ev.desc}</p>
              <span className="dress-pill">{ev.dress}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
