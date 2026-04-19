# 🏥 MediBridge — AI-Powered Healthcare Platform

> Bridging the healthcare gap with AI diagnostics, real-time monitoring, telemedicine, and community health tools.

![MediBridge](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?logo=chart.js) ![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌍 Problem Statement

Millions of people across the globe still lack access to timely, affordable, and quality healthcare. MediBridge uses technology to bridge this gap with:

- **Remote AI Diagnosis** — accessible from any device, any network speed
- **Real-Time Monitoring** — IoT wearable integration with live alerts
- **Mental Health Support** — anonymous, stigma-free, 24/7
- **Telemedicine** — urgency-based specialist routing (not income-based)
- **Community Health Network** — peer posts, health alerts, vaccination drives
- **Elder Care** — large-UI, accessible design for senior citizens

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16 or higher
- npm v8 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/medibridge.git
cd medibridge

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

---

## 📁 Project Structure

```
medibridge/
├── public/
│   └── index.html
├── src/
│   ├── data/
│   │   └── mockData.js        # All static data & mock content
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── views/
│   │   ├── Home.jsx / .css        — Dashboard & module overview
│   │   ├── Diagnosis.jsx / .css   — AI symptom checker
│   │   ├── Monitor.jsx / .css     — Live vitals & alerts
│   │   ├── Mental.jsx / .css      — Mood tracking & resources
│   │   ├── Telemedicine.jsx / .css — Doctor listing & queue
│   │   ├── Community.jsx / .css   — Health feed & map
│   │   └── Elderly.jsx / .css     — Elder-friendly interface
│   ├── App.jsx                # Root component & routing
│   ├── index.js               # Entry point
│   └── index.css              # Global styles & CSS variables
└── package.json
```

---

## ✨ Features

| Module | Features |
|--------|----------|
| 🔬 AI Diagnosis | Symptom chip selector, confidence-scored differential diagnoses, urgency tagging |
| 📊 Live Monitoring | Real-time heart rate chart (1s updates), 4 vital cards, alert feed |
| 🧠 Mental Health | Mood check-in, 7-day chart, CBT resources, crisis helpline |
| 👨‍⚕️ Telemedicine | Doctor directory, live wait times, 5-step queue flow, kiosk finder |
| 🌍 Community | Health map with pins, live feed, like/share interactions |
| 👴 Elder Care | Large-button UI, medication schedule, SOS button |

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Chart.js + react-chartjs-2** — Live heart rate chart & mood tracker
- **CSS Variables** — Theming system (easily switch palettes)
- **DM Sans + DM Serif Display** — Typography (Google Fonts)

---

## 🔌 Extending the Project

### Connect a Real Backend
Replace mock data in `src/data/mockData.js` with API calls:
```js
// Example: fetch real doctors
const doctors = await fetch('/api/doctors').then(r => r.json());
```

### Add Real AI Diagnosis
Integrate with a medical NLP API (e.g., Infermedica, Symptomate):
```js
const results = await fetch('https://api.infermedica.com/v3/diagnosis', {
  method: 'POST',
  headers: { 'App-Id': YOUR_ID, 'App-Key': YOUR_KEY },
  body: JSON.stringify({ symptoms, age, sex })
});
```

### Connect Wearables
Use Web Bluetooth API or a backend WebSocket to stream real sensor data into `Monitor.jsx`.

---

## 📊 Impact Metrics (Target)

- 🌐 2.4 billion people with limited healthcare access — primary target
- 📱 Works on 2G networks (PWA-ready)
- 💰 $0 cost for basic AI diagnostics
- 🗣️ 37+ languages (i18n-ready architecture)
- ⏱️ 8-minute average wait time for telemedicine

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

## 🙌 Contributing

Pull requests welcome! Please open an issue first to discuss major changes.

```bash
git checkout -b feature/your-feature
git commit -m 'Add: your feature'
git push origin feature/your-feature
```

---

Built with ❤️ to make healthcare accessible for everyone.
