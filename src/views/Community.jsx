import React, { useState } from 'react';
import { COMMUNITY_POSTS } from '../data/mockData';
import './Community.css';

const MAP_PINS = [
  { top: '40%', left: '30%', color: 'var(--teal)',   label: 'Health Worker' },
  { top: '55%', left: '55%', color: 'var(--coral)',  label: 'Alert Zone'    },
  { top: '30%', left: '70%', color: 'var(--green)',  label: 'Vax Drive'     },
  { top: '65%', left: '40%', color: 'var(--amber)',  label: 'Kiosk'         },
  { top: '25%', left: '20%', color: 'var(--teal)',   label: 'Health Worker' },
];

const TAG_COLORS = {
  teal:   { bg: 'var(--teal-lt)',   color: 'var(--teal)'   },
  coral:  { bg: 'var(--coral-lt)',  color: 'var(--coral)'  },
  purple: { bg: 'var(--purple-lt)', color: 'var(--purple)' },
  amber:  { bg: 'var(--amber-lt)',  color: 'var(--amber)'  },
};

export default function Community({ onNavigate }) {
  const [likes, setLikes] = useState(COMMUNITY_POSTS.map((p) => p.likes));

  const handleLike = (i) => {
    setLikes((prev) => {
      const next = [...prev];
      next[i] = prev[i] + 1;
      return next;
    });
  };

  return (
    <div className="page-container">
      <button className="back-btn" onClick={() => onNavigate('home')}>← Back to overview</button>

      {/* Map */}
      <div className="map-wrapper">
        <div className="map-grid-bg" />
        {MAP_PINS.map((pin, i) => (
          <div
            key={i}
            className="map-pin"
            style={{ top: pin.top, left: pin.left, background: pin.color }}
            title={pin.label}
          />
        ))}
        <div className="map-center-content">
          <div style={{ fontSize: 32 }}>🗺️</div>
          <p>Community Health Activity Map — Your Area</p>
          <div className="map-legend">
            <span>🟢 Health Workers</span>
            <span>🔴 Active Alerts</span>
            <span>🟡 Vaccination Drives</span>
          </div>
        </div>
      </div>

      {/* Feed header */}
      <div className="feed-header">
        <div className="section-title" style={{ margin: 0 }}>Community Health Feed</div>
        <button className="btn-primary" style={{ fontSize: 12, padding: '7px 14px' }}
          onClick={() => alert('Post creation coming soon!')}>
          + Post Update
        </button>
      </div>

      {/* Posts grid */}
      <div className="posts-grid">
        {COMMUNITY_POSTS.map((post, i) => {
          const tc = TAG_COLORS[post.categoryColor] || TAG_COLORS.teal;
          return (
            <div className="post-card animate-in" key={i}>
              <div className="post-header">
                <div className="post-avatar" style={{ background: post.color }}>
                  {post.initials}
                </div>
                <div>
                  <div className="post-name">{post.name}</div>
                  <div className="post-time">{post.time}</div>
                </div>
                <div
                  className="post-category"
                  style={{ background: tc.bg, color: tc.color }}
                >
                  {post.category}
                </div>
              </div>
              <div className="post-content">{post.content}</div>
              <div className="post-actions">
                <button className="post-action" onClick={() => handleLike(i)}>
                  ❤️ {likes[i]}
                </button>
                <button className="post-action">💬 {post.comments}</button>
                <button className="post-action">↗ Share</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
