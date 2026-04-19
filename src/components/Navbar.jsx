import React from 'react';
import './Navbar.css';

const TABS = [
  { id: 'home',      label: 'Overview'      },
  { id: 'diagnosis', label: 'AI Diagnosis'  },
  { id: 'monitor',   label: 'Monitoring'    },
  { id: 'mental',    label: 'Mental Health' },
  { id: 'tele',      label: 'Telemedicine'  },
  { id: 'community', label: 'Community'     },
  { id: 'elderly',   label: 'Elder Care'    },
];

export default function Navbar({ activeView, onNavigate }) {
  const triggerSOS = () => {
    alert(
      '🚨 SOS ACTIVATED\n\n' +
      'Emergency services and your registered caregiver are being notified.\n\n' +
      'Nearest hospital: Gharonda Community Hospital — 2.3 km\n' +
      'Estimated ambulance arrival: 8 minutes\n\n' +
      'Stay calm. Help is on the way.'
    );
  };

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="nav-logo-icon">
          <svg viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
          </svg>
        </div>
        <span className="nav-brand">Medi<span>Bridge</span></span>
      </div>

      <div className="nav-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${activeView === tab.id ? 'active' : ''}`}
            onClick={() => onNavigate(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="nav-right">
        <button className="sos-btn" onClick={triggerSOS}>
          🚨 SOS
        </button>
        <div className="nav-avatar">AK</div>
      </div>
    </nav>
  );
}
