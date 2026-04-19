import React from 'react';
import { DOCTORS } from '../data/mockData';
import './Telemedicine.css';

const HOW_IT_WORKS = [
  {
    done: true,
    title: 'Choose specialty',
    desc: 'Select the type of doctor you need from our network of 400+ verified specialists.',
  },
  {
    done: true,
    title: 'Share symptoms',
    desc: 'AI pre-screens and prepares a summary for the doctor so you don\'t repeat yourself.',
  },
  {
    done: false,
    title: 'Wait in smart queue',
    desc: 'Urgency-based routing ensures critical cases are seen first, not highest-paying.',
  },
  {
    done: false,
    title: 'Consult via video, audio, or chat',
    desc: 'Works on 2G networks. No app download required.',
  },
  {
    done: false,
    title: 'Receive digital prescription',
    desc: 'Sent to your nearest pharmacy. Follow-up scheduled automatically.',
  },
];

export default function Telemedicine({ onNavigate }) {
  const handleConnect = (doc) => {
    if (doc.available) {
      alert(`Connecting you to ${doc.name} (${doc.specialty})...\n\nEstimated wait: ${doc.waitTime}\nConsultation fee: ₹50 (subsidised)`);
    } else {
      alert(`${doc.name} is currently unavailable.\n\nWould you like to join the waitlist? You'll be notified when they're free.`);
    }
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      <div className="two-col-layout">
        {/* Left: Doctors */}
        <div>
          <div className="panel animate-in">
            <div className="panel-title">Available Specialists</div>
            {DOCTORS.map((doc) => (
              <div className="doctor-card" key={doc.name}>
                <div
                  className="doctor-avatar"
                  style={{ background: doc.colorBg }}
                >
                  {doc.emoji}
                </div>
                <div className="doctor-info">
                  <div className="doctor-name">{doc.name}</div>
                  <div className="doctor-spec">{doc.specialty} · {doc.experience}</div>
                  <div className="doctor-meta">
                    <span className="doctor-rating">⭐ {doc.rating}</span>
                    <span
                      className={`doctor-wait ${doc.available ? 'wait--available' : 'wait--busy'}`}
                    >
                      {doc.waitTime}
                    </span>
                    <span className="doctor-langs">{doc.languages}</span>
                  </div>
                </div>
                <button
                  className={`connect-btn ${doc.available ? 'connect-btn--active' : 'connect-btn--busy'}`}
                  onClick={() => handleConnect(doc)}
                >
                  {doc.available ? 'Connect' : 'Waitlist'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: How it works + kiosks */}
        <div>
          <div className="panel animate-in">
            <div className="panel-title">How It Works</div>
            <div className="queue-steps">
              {HOW_IT_WORKS.map((step, i) => (
                <div className="queue-step" key={i}>
                  <div className={`queue-num ${step.done ? 'done' : ''}`}>
                    {step.done ? '✓' : i + 1}
                  </div>
                  <div className="queue-text">
                    <strong>{step.title}</strong> — {step.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel kiosk-panel animate-in" style={{ marginTop: 14 }}>
            <div className="kiosk-title">📍 Nearest Health Kiosks</div>
            <div className="kiosk-body">
              3 MediBridge kiosks within 5 km of your location offer free blood pressure,
              glucose, and SpO₂ testing. Kiosk data syncs directly to your profile.
            </div>
            <div className="kiosk-locations">
              <span>📌 Sector 14 Market</span>
              <span>📌 Primary Health Centre</span>
              <span>📌 Community Library</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
