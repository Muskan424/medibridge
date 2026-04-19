import React, { useEffect, useRef, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Filler, Tooltip,
} from 'chart.js';
import './Monitor.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const INIT_DATA = Array.from({ length: 60 }, () => 68 + Math.round(Math.random() * 12));

const ALERTS = [
  { dot: 'amber', text: 'Blood pressure reading 138/88 — above target threshold of 130/80.', time: '2 min ago — Auto-notified Dr. Sharma' },
  { dot: 'green', text: 'SpO₂ stable at 97–99% for the past 4 hours. Excellent respiratory function.', time: '4 hrs ago' },
  { dot: 'green', text: 'Medication reminder acknowledged: Amlodipine 5mg taken at 8:00 AM.', time: 'Today 8:02 AM' },
  { dot: 'red',   text: 'Unusual resting heart rate spike (112 bpm) detected last night at 2:14 AM.', time: 'Yesterday 2:14 AM — Resolved' },
];

export default function Monitor({ onNavigate }) {
  const [hrData, setHrData]   = useState([...INIT_DATA]);
  const [hr, setHr]           = useState(72);
  const intervalRef           = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const v = 68 + Math.round(Math.random() * 14);
      setHrData((prev) => { const next = [...prev.slice(1), v]; return next; });
      setHr(v);
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const chartData = {
    labels: hrData.map(() => ''),
    datasets: [{
      data: hrData,
      borderColor: '#0d7a6b',
      borderWidth: 2,
      fill: true,
      backgroundColor: 'rgba(13,122,107,0.08)',
      tension: 0.4,
      pointRadius: 0,
    }],
  };

  const chartOptions = {
    animation: { duration: 0 },
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: {
      x: { display: false },
      y: {
        min: 50, max: 110,
        ticks: { font: { size: 10 }, color: '#8a877e' },
        grid: { color: 'rgba(0,0,0,0.05)' },
      },
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  const vitals = [
    { label: 'Heart Rate',    value: hr,      unit: 'bpm',  status: 'Normal range', cls: 'normal' },
    { label: 'Blood Oxygen',  value: 98,      unit: '%',    status: 'Optimal',       cls: 'normal' },
    { label: 'Blood Pressure',value: '138',   unit: '/88',  status: '⚠ Slightly elevated', cls: 'warning' },
    { label: 'Temperature',   value: '37.1',  unit: '°C',   status: 'Normal',        cls: 'normal' },
  ];

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      <div className="vitals-grid">
        {vitals.map((v) => (
          <div key={v.label} className={`vital-card vital-card--${v.cls} animate-in`}>
            <div className="vital-label">{v.label}</div>
            <div className="vital-value">
              {v.label === 'Heart Rate' ? hr : v.value}
              <span className="vital-unit">{v.unit}</span>
            </div>
            <div className={`vital-status vital-status--${v.cls}`}>
              {v.cls === 'normal' ? '● ' : ''}{v.status}
            </div>
          </div>
        ))}
      </div>

      <div className="panel chart-panel animate-in">
        <div className="panel-title">
          Heart Rate — Live (1-second updates) <span className="badge live">LIVE</span>
        </div>
        <div style={{ height: 130 }}>
          <Line data={chartData} options={chartOptions} />
        </div>
        <div className="chart-note">Simulating wearable sensor stream · {hr} bpm current</div>
      </div>

      <div className="panel animate-in">
        <div className="panel-title">Recent Alerts &amp; Events</div>
        {ALERTS.map((a, i) => (
          <div className="alert-item" key={i}>
            <div className={`alert-dot alert-dot--${a.dot}`} />
            <div>
              <div className="alert-text">{a.text}</div>
              <div className="alert-time">{a.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
