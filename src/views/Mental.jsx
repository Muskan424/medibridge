import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Filler, Tooltip,
} from 'chart.js';
import { MOODS, MOOD_SUGGESTIONS, MENTAL_RESOURCES } from '../data/mockData';
import './Mental.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const WEEK_DATA = [3, 2, 4, 3, 2, 4, 3];
const DAYS      = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Mental({ onNavigate }) {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote]                 = useState('');
  const [suggestion, setSuggestion]     = useState('');

  const saveMood = () => {
    if (selectedMood === null) { setSuggestion('__error'); return; }
    setSuggestion(MOOD_SUGGESTIONS[selectedMood]);
  };

  const chartData = {
    labels: DAYS,
    datasets: [{
      data: WEEK_DATA,
      borderColor: '#5e3db5',
      backgroundColor: 'rgba(94,61,181,0.08)',
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 5,
      pointBackgroundColor: '#5e3db5',
      fill: true,
    }],
  };

  const chartOptions = {
    plugins: { legend: { display: false } },
    scales: {
      y: {
        min: 1, max: 5,
        ticks: {
          callback: (v) => ['', 'Rough', 'Low', 'Okay', 'Good', 'Great'][v] || '',
          font: { size: 10 }, color: '#8a877e',
        },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
      x: {
        ticks: { font: { size: 10 }, color: '#8a877e' },
        grid: { display: false },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      <div className="two-col-layout">
        {/* Left */}
        <div>
          <div className="panel animate-in">
            <div className="panel-title">Daily Check-In</div>
            <p className="checkin-sub">How are you feeling today?</p>

            <div className="mood-grid">
              {MOODS.map((m, i) => (
                <button
                  key={m.label}
                  className={`mood-btn ${selectedMood === i ? 'selected' : ''}`}
                  onClick={() => setSelectedMood(i)}
                >
                  <span className="mood-emoji">{m.emoji}</span>
                  <span className="mood-label-text">{m.label}</span>
                </button>
              ))}
            </div>

            <div className="form-row" style={{ marginTop: 12 }}>
              <label className="form-label">What's on your mind?</label>
              <input
                type="text"
                className="form-input"
                placeholder="Share anything — it's private..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <button className="btn-full" onClick={saveMood}>
              Save &amp; Get Support Suggestions
            </button>

            {suggestion === '__error' && (
              <div className="disclaimer" style={{ marginTop: 12 }}>
                Please select a mood above before saving.
              </div>
            )}
            {suggestion && suggestion !== '__error' && (
              <div className="mood-suggestion">
                <span style={{ color: 'var(--green)', fontWeight: 600 }}>💚 Check-in saved.</span>
                <br />{suggestion}
              </div>
            )}
          </div>

          <div className="panel animate-in" style={{ marginTop: 14 }}>
            <div className="panel-title">7-Day Mood Tracker</div>
            <div style={{ height: 130 }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Right */}
        <div>
          <div className="panel animate-in">
            <div className="panel-title">Support Resources</div>
            {MENTAL_RESOURCES.map((r) => (
              <div className="resource-item" key={r.title}>
                <div className="resource-icon">{r.icon}</div>
                <div>
                  <div className="resource-title">{r.title}</div>
                  <div className="resource-sub">{r.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="panel wellness-tip animate-in" style={{ marginTop: 14 }}>
            <div className="tip-title">🧠 Wellness Tip of the Day</div>
            <div className="tip-body">
              Spending 10 minutes outdoors in natural light can significantly boost serotonin
              levels and improve mood regulation — even on cloudy days.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
