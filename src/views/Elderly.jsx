import React, { useState } from 'react';
import { SCHEDULE } from '../data/mockData';
import './Elderly.css';

const LARGE_BTNS = [
  { icon: '👨‍⚕️', name: 'Call Doctor',    hint: 'Speak with a doctor now',   view: 'tele',      danger: false },
  { icon: '💊',   name: 'My Medicines',   hint: 'View and confirm doses',     view: null,        danger: false },
  { icon: '❤️',   name: 'Check Vitals',   hint: 'Heart rate, BP, oxygen',     view: 'monitor',   danger: false },
  { icon: '😊',   name: 'How I Feel',     hint: 'Share your mood today',      view: 'mental',    danger: false },
  { icon: '📞',   name: 'Family Alert',   hint: 'Notify your caregiver',      view: null,        danger: false },
  { icon: '🚨',   name: 'Emergency SOS',  hint: 'Get immediate help',         view: 'sos',       danger: true  },
];

export default function Elderly({ onNavigate }) {
  const [done, setDone] = useState(SCHEDULE.map((s) => s.done));

  const toggleDone = (i) => {
    setDone((prev) => { const n = [...prev]; n[i] = !n[i]; return n; });
  };

  const handleBtn = (btn) => {
    if (btn.view === 'sos') {
      alert('🚨 SOS ACTIVATED\n\nEmergency services and your registered caregiver are being notified.\n\nNearest hospital: Gharonda Community Hospital — 2.3 km\nEstimated ambulance arrival: 8 minutes\n\nStay calm. Help is on the way.');
    } else if (btn.view) {
      onNavigate(btn.view);
    } else {
      alert(`${btn.name} — feature coming soon!`);
    }
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      <div className="elderly-greeting">Good Morning, Rajesh 🌅</div>

      <div className="large-btn-grid">
        {LARGE_BTNS.map((btn) => (
          <div
            key={btn.name}
            className={`large-btn ${btn.danger ? 'large-btn--danger' : ''}`}
            onClick={() => handleBtn(btn)}
          >
            <div className="large-btn-icon">{btn.icon}</div>
            <div className="large-btn-name">{btn.name}</div>
            <div className="large-btn-hint">{btn.hint}</div>
          </div>
        ))}
      </div>

      <div className="section-title">Today's Schedule</div>
      <div className="schedule-list">
        {SCHEDULE.map((item, i) => (
          <div className="schedule-item" key={i}>
            <div className="schedule-time">{item.time}</div>
            <div className="schedule-icon">{item.icon}</div>
            <div className="schedule-text">{item.text}</div>
            <button
              className={`schedule-check ${done[i] ? 'done' : ''}`}
              onClick={() => toggleDone(i)}
              title={done[i] ? 'Mark undone' : 'Mark done'}
            >
              {done[i] ? '✓' : ''}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
