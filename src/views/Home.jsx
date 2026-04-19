import React from 'react';
import { STAT_BAR, MODULES } from '../data/mockData';
import './Home.css';

export default function Home({ onNavigate }) {
  return (
    <div className="home-view">
      {/* Hero */}
      <div className="hero">
        <div className="hero-badge">
          <div className="hero-badge-dot" />
          AI-Powered Healthcare Platform
        </div>
        <h1 className="hero-title">
          Healthcare that reaches <em>everyone,</em> everywhere.
        </h1>
        <p className="hero-desc">
          MediBridge connects underserved communities with world-class diagnostics,
          real-time monitoring, and specialist care — powered by AI, delivered with empathy.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={() => onNavigate('diagnosis')}>
            Start AI Diagnosis
          </button>
          <button className="btn-outline" onClick={() => onNavigate('tele')}>
            See a Doctor Now
          </button>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="stats-strip">
        {STAT_BAR.map((s) => (
          <div key={s.num} className="stat-item">
            <span className="stat-num">{s.num}</span>
            <span className="stat-lbl">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Modules */}
      <div className="page-container">
        <div className="section-title">Platform Modules</div>
        <div className="module-grid">
          {MODULES.map((mod) => (
            <div
              key={mod.id}
              className={`module-card module-card--${mod.color}`}
              onClick={() => onNavigate(mod.id)}
            >
              <div className={`module-icon module-icon--${mod.color}`}>{mod.icon}</div>
              <div className={`module-label module-label--${mod.color}`}>{mod.label}</div>
              <div className="module-title">{mod.title}</div>
              <div className="module-desc">{mod.desc}</div>
              <div className="module-footer">
                <span className={`module-tag module-tag--${mod.color}`}>{mod.tag}</span>
                <span className="module-arrow">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* How it helps section */}
        <div className="mission-section">
          <div className="section-title" style={{ marginTop: 0 }}>The Problem We Solve</div>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🏥</div>
              <div className="mission-title">Rural Healthcare Gaps</div>
              <div className="mission-desc">
                Millions in rural areas lack access to specialists. MediBridge's AI
                pre-screens and routes patients to the right care — even on 2G networks.
              </div>
            </div>
            <div className="mission-card">
              <div className="mission-icon">💸</div>
              <div className="mission-title">Affordability Crisis</div>
              <div className="mission-desc">
                Basic diagnostics are free. Telemedicine costs a fraction of in-person visits.
                Urgency-based routing — not income-based — determines priority.
              </div>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🧩</div>
              <div className="mission-title">Fragmented Data</div>
              <div className="mission-desc">
                A unified patient profile connects wearable data, consultations, prescriptions,
                and lab results so every doctor sees the full picture.
              </div>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🧠</div>
              <div className="mission-title">Mental Health Stigma</div>
              <div className="mission-desc">
                Anonymous peer circles, private mood tracking, and AI-guided CBT tools
                make mental health support accessible and stigma-free.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
