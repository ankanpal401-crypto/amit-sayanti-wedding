import React, { useEffect, useState } from 'react';
import { DEFAULT_BLESSINGS } from '../data/translations';
import { AlponaBand, KalkaCorner } from './BiyebariMotifs';

const STORAGE_BLESSINGS_KEY = 'amit_sayanti_blessings_bn_v1';

function loadSavedBlessings() {
  try {
    const raw = localStorage.getItem(STORAGE_BLESSINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (_) {
    // ignore storage errors
  }
  return DEFAULT_BLESSINGS;
}

export default function RsvpSection({ t }) {
  const [guestName, setGuestName] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [attendance, setAttendance] = useState('attending');
  const [guestMessage, setGuestMessage] = useState('');
  const [blessings, setBlessings] = useState(loadSavedBlessings);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BLESSINGS_KEY, JSON.stringify(blessings));
    } catch (_) {
      // ignore storage errors
    }
  }, [blessings]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedMsg = guestMessage.trim();

    if (!trimmedName || !trimmedMsg) {
      alert(t.rsvpValidation);
      return;
    }

    const newEntry = {
      id: `blessing-${Date.now()}`,
      name: trimmedName,
      guests: guestCount,
      attendance,
      message: trimmedMsg
    };

    setBlessings((prev) => [newEntry, ...prev]);
    setGuestName('');
    setGuestCount('2');
    setAttendance('attending');
    setGuestMessage('');

    setShowToast(true);
    setTimeout(() => setShowToast(false), 5500);
  };

  return (
    <section id="rsvp" className="section rsvp-section">
      <div className="container">
        <div className="section-header light reveal">
          <span className="section-ornament" aria-hidden="true">
            ✦ 💌 ✦
          </span>
          <p className="section-eyebrow">{t.rsvpEyebrow}</p>
          <h2 className="section-title">{t.rsvpTitle}</h2>
          <p className="section-subtitle">{t.rsvpSubtitle}</p>
          <AlponaBand variant="dark" />
        </div>

        <div className="rsvp-layout">
          <form className="rsvp-form-card reveal" onSubmit={handleSubmit} noValidate>
            <KalkaCorner position="tl" />
            <KalkaCorner position="tr" />
            <div className="form-group">
              <label htmlFor="guestName">{t.lblGuestName}</label>
              <input
                type="text"
                id="guestName"
                name="guestName"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={t.phGuestName}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="guestCount">{t.lblGuestCount}</label>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                >
                  <option value="1">{t.opt1}</option>
                  <option value="2">{t.opt2}</option>
                  <option value="3">{t.opt3}</option>
                  <option value="4">{t.opt4}</option>
                  <option value="5+">{t.opt5}</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="attendance">{t.lblAttendance}</label>
                <select
                  id="attendance"
                  name="attendance"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                >
                  <option value="attending">{t.attYes}</option>
                  <option value="blessings">{t.attNo}</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="guestMessage">{t.lblMessage}</label>
              <textarea
                id="guestMessage"
                name="guestMessage"
                rows={4}
                required
                value={guestMessage}
                onChange={(e) => setGuestMessage(e.target.value)}
                placeholder={t.phMessage}
              />
            </div>

            <button type="submit" className="btn-royal full-width">
              {t.submitRsvp}
            </button>

            {showToast && (
              <div className="rsvp-toast" role="status" aria-live="polite">
                <span aria-hidden="true">🪷</span>
                <p>{t.rsvpToast}</p>
              </div>
            )}
          </form>

          <div className="blessings-wall reveal">
            <h3 className="wall-heading">{t.wallTitle}</h3>
            <div className="blessings-list">
              {blessings.map((entry) => (
                <article key={entry.id} className="blessing-item">
                  <div className="blessing-head">
                    <strong>{entry.name}</strong>
                    <span className="blessing-badge">
                      {entry.attendance === 'attending'
                        ? `${t.badgeAttending} (${entry.guests})`
                        : t.badgeBlessings}
                    </span>
                  </div>
                  <p className="blessing-msg">“{entry.message}”</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
