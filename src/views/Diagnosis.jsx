import React, { useState } from 'react';
import { SYMPTOMS, DIAGNOSIS_RESULTS } from '../data/mockData';
import './Diagnosis.css';

export default function Diagnosis({ onNavigate }) {
  const [selected, setSelected]   = useState([]);
  const [age, setAge]             = useState('34');
  const [sex, setSex]             = useState('Male');
  const [duration, setDuration]   = useState('1–3 days');
  const [desc, setDesc]           = useState('');
  const [loading, setLoading]     = useState(false);
  const [results, setResults]     = useState(null);

  const toggleSymptom = (s) => {
    setSelected((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const runDiagnosis = () => {
    if (selected.length === 0) {
      alert('Please select at least one symptom.');
      return;
    }
    setLoading(true);
    setResults(null);
    setTimeout(() => {
      setLoading(false);
      setResults(DIAGNOSIS_RESULTS);
    }, 2200);
  };

  const confidenceClass = (level) => {
    if (level === 'high') return 'fill--high';
    if (level === 'med')  return 'fill--med';
    return 'fill--low';
  };

  const tagClass = (tag) => {
    if (tag.toLowerCase().includes('urgent')) return 'rtag--urgent';
    if (tag.toLowerCase().includes('monitor')) return 'rtag--monitor';
    return 'rtag--routine';
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      <div className="diag-layout">
        {/* Left: Input */}
        <div className="panel animate-in">
          <div className="panel-title">
            Symptom Checker <span className="badge ai">AI-Powered</span>
          </div>

          <div className="form-row">
            <label className="form-label">Age &amp; Sex</label>
            <div className="row-2">
              <input
                type="number"
                className="form-input"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
              <select className="form-select" value={sex} onChange={(e) => setSex(e.target.value)}>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <label className="form-label">Duration of symptoms</label>
            <select className="form-select" value={duration} onChange={(e) => setDuration(e.target.value)}>
              <option>Less than 24 hours</option>
              <option>1–3 days</option>
              <option>4–7 days</option>
              <option>1–2 weeks</option>
              <option>More than 2 weeks</option>
            </select>
          </div>

          <div className="form-row">
            <label className="form-label">Select symptoms (tap all that apply)</label>
            <div className="symptom-grid">
              {SYMPTOMS.map((s) => (
                <button
                  key={s}
                  className={`symptom-chip ${selected.includes(s) ? 'selected' : ''}`}
                  onClick={() => toggleSymptom(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {selected.length > 0 && (
            <div className="selected-count">
              {selected.length} symptom{selected.length > 1 ? 's' : ''} selected
            </div>
          )}

          <div className="form-row">
            <label className="form-label">Describe in your own words (optional)</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. sharp pain that gets worse at night..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          <button className="btn-full" onClick={runDiagnosis} disabled={loading}>
            {loading ? 'Analyzing…' : 'Analyze Symptoms →'}
          </button>
        </div>

        {/* Right: Results */}
        <div className="panel animate-in" style={{ animationDelay: '0.05s' }}>
          <div className="panel-title">Diagnostic Results</div>

          {!loading && !results && (
            <div className="empty-state">
              <div className="e-icon">🔍</div>
              <p>Select symptoms and click Analyze to see AI-powered differential diagnoses.</p>
            </div>
          )}

          {loading && (
            <div className="loading">
              <div className="spinner" />
              Running differential analysis across 15,000+ conditions…
            </div>
          )}

          {results && (
            <>
              {results.map((d, i) => (
                <div className="result-card" key={i}>
                  <div className="result-name">{d.name}</div>
                  <div className="confidence-bar-wrap">
                    <div className="confidence-label-row">
                      <span>Confidence</span>
                      <span>{d.confidence}%</span>
                    </div>
                    <div className="confidence-bar">
                      <div
                        className={`confidence-fill ${confidenceClass(d.level)}`}
                        style={{ width: `${d.confidence}%` }}
                      />
                    </div>
                  </div>
                  <div className="result-detail">{d.detail}</div>
                  <div className="result-tags">
                    {d.tags.map((t) => (
                      <span key={t} className={`rtag ${tagClass(t)}`}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
              <div className="disclaimer">
                ⚠️ This is an AI screening tool, not a clinical diagnosis. Please consult a
                licensed healthcare provider for treatment decisions.
              </div>
              <button
                className="btn-full"
                style={{ marginTop: 14 }}
                onClick={() => onNavigate('tele')}
              >
                Consult a Doctor Now →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
