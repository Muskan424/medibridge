// =============================================
//  MediBridge — Centralized Mock Data
// =============================================

export const SYMPTOMS = [
  'Fever', 'Headache', 'Cough', 'Fatigue', 'Shortness of breath',
  'Chest pain', 'Nausea', 'Vomiting', 'Diarrhea', 'Sore throat',
  'Body aches', 'Dizziness', 'Rash', 'Abdominal pain',
  'Loss of appetite', 'Night sweats', 'Swollen lymph nodes', 'Blurred vision',
  'Joint pain', 'Runny nose', 'Chills', 'Back pain',
];

export const DIAGNOSIS_RESULTS = [
  {
    name: 'Upper Respiratory Infection',
    confidence: 87,
    level: 'high',
    action: 'routine',
    detail:
      'Viral infection of the upper airway. Usually resolves in 7–10 days. Rest, hydration, and analgesics recommended.',
    tags: ['Routine care', 'Self-care advised'],
    tagStyles: ['routine', 'routine'],
  },
  {
    name: 'Seasonal Influenza',
    confidence: 72,
    level: 'med',
    action: 'monitor',
    detail:
      'Flu-like presentation. Monitor for complications in at-risk individuals. Antiviral within 48 hrs if confirmed.',
    tags: ['Monitor closely', 'Watch for fever > 39°C'],
    tagStyles: ['monitor', 'monitor'],
  },
  {
    name: 'COVID-19',
    confidence: 58,
    level: 'med',
    action: 'urgent',
    detail:
      'Consider RAT or PCR test. Isolate until negative result. Seek emergency care if oxygen falls below 94%.',
    tags: ['Test recommended', 'Urgent review'],
    tagStyles: ['urgent', 'urgent'],
  },
  {
    name: 'Bacterial Pharyngitis',
    confidence: 44,
    level: 'low',
    action: 'routine',
    detail:
      'Strep throat possible. Throat swab recommended. Antibiotics only if bacterial cause confirmed by culture.',
    tags: ['Swab test advised', 'Routine care'],
    tagStyles: ['routine', 'routine'],
  },
];

export const DOCTORS = [
  {
    name: 'Dr. Priya Sharma',
    specialty: 'General Physician',
    emoji: '👩‍⚕️',
    color: '#1d5fa8',
    colorBg: '#e6f0fb',
    rating: '4.9',
    waitTime: '~6 min',
    available: true,
    experience: '12 yrs',
    languages: 'Hindi, English',
    consultations: 3240,
  },
  {
    name: 'Dr. Rahul Mehta',
    specialty: 'Cardiologist',
    emoji: '👨‍⚕️',
    color: '#0d7a6b',
    colorBg: '#e0f5f1',
    rating: '4.8',
    waitTime: '~14 min',
    available: true,
    experience: '18 yrs',
    languages: 'Hindi, English, Gujarati',
    consultations: 5120,
  },
  {
    name: 'Dr. Anika Patel',
    specialty: 'Dermatologist',
    emoji: '👩‍⚕️',
    color: '#5e3db5',
    colorBg: '#eeebfc',
    rating: '4.7',
    waitTime: '~22 min',
    available: true,
    experience: '9 yrs',
    languages: 'English, Marathi',
    consultations: 2890,
  },
  {
    name: 'Dr. Suresh Kumar',
    specialty: 'Orthopedist',
    emoji: '👨‍⚕️',
    color: '#b87a12',
    colorBg: '#fdf3e0',
    rating: '4.9',
    waitTime: 'Busy',
    available: false,
    experience: '21 yrs',
    languages: 'Tamil, English',
    consultations: 6400,
  },
  {
    name: 'Dr. Fatima Noor',
    specialty: 'Pediatrician',
    emoji: '👩‍⚕️',
    color: '#c44b2b',
    colorBg: '#fdeee9',
    rating: '5.0',
    waitTime: '~8 min',
    available: true,
    experience: '14 yrs',
    languages: 'Urdu, Hindi, English',
    consultations: 4780,
  },
];

export const COMMUNITY_POSTS = [
  {
    name: 'Sunita R.',
    initials: 'SR',
    color: '#0d7a6b',
    time: '1h ago',
    content:
      'Free vaccination camp at Sector 8 community hall this Saturday. BCG and polio vaccines for children 0–5. No registration needed!',
    likes: 24,
    comments: 8,
    category: 'Event',
    categoryColor: 'teal',
  },
  {
    name: 'Dr. Arun Singh',
    initials: 'AS',
    color: '#1d5fa8',
    time: '3h ago',
    content:
      'Dengue cases rising in our area. Please ensure no stagnant water near your home. Use mosquito nets. Stay alert for fever with rash.',
    likes: 47,
    comments: 15,
    category: 'Health Alert',
    categoryColor: 'coral',
  },
  {
    name: 'Meena K.',
    initials: 'MK',
    color: '#5e3db5',
    time: '5h ago',
    content:
      "MediBridge helped me detect my mother's high BP early. The AI symptom checker flagged it in minutes. Truly a life-saver for remote families.",
    likes: 89,
    comments: 22,
    category: 'Story',
    categoryColor: 'purple',
  },
  {
    name: 'Health Worker Rajan',
    initials: 'HR',
    color: '#c44b2b',
    time: '8h ago',
    content:
      'Village health camp results: 34 new hypertension cases identified, 12 anemia cases, 6 diabetes. All referrals sent to district hospital.',
    likes: 36,
    comments: 11,
    category: 'Report',
    categoryColor: 'amber',
  },
];

export const SCHEDULE = [
  { time: '8:00 AM',  icon: '💊', text: 'Amlodipine 5mg — with water',          done: true  },
  { time: '9:00 AM',  icon: '🩺', text: 'Blood pressure check via wearable',     done: true  },
  { time: '11:00 AM', icon: '🚶', text: '15-minute morning walk recommended',     done: false },
  { time: '1:00 PM',  icon: '🍽️', text: 'Lunch — Low sodium diet',               done: false },
  { time: '3:00 PM',  icon: '💊', text: 'Metformin 500mg — after meal',           done: false },
  { time: '6:00 PM',  icon: '👨‍⚕️', text: 'Video call follow-up with Dr. Sharma', done: false },
];

export const MOODS = [
  { emoji: '😄', label: 'Great',  score: 5 },
  { emoji: '🙂', label: 'Good',   score: 4 },
  { emoji: '😐', label: 'Okay',   score: 3 },
  { emoji: '😔', label: 'Low',    score: 2 },
  { emoji: '😢', label: 'Rough',  score: 1 },
];

export const MOOD_SUGGESTIONS = [
  "You're thriving — keep up your sleep and hydration routine today!",
  'A short walk in sunlight can boost your serotonin even further.',
  'Consider a 5-minute breathing exercise to maintain your balance.',
  'Reach out to one person you trust today — connection heals.',
  'Be gentle with yourself. Rest if you need it. Help is available.',
];

export const MENTAL_RESOURCES = [
  { icon: '🧘', title: '5-Minute Breathing Exercise',  sub: 'Guided box breathing for anxiety relief'         },
  { icon: '📖', title: 'CBT Thought Journal',           sub: 'Reframe negative thought patterns'               },
  { icon: '💬', title: 'Anonymous Peer Circle',         sub: '12 people online • Support group'                },
  { icon: '📞', title: 'Crisis Helpline — iCall',       sub: '9152987821 · Free · Confidential'                },
  { icon: '🎵', title: 'Calming Soundscapes',           sub: 'Sleep, focus, and stress relief'                 },
  { icon: '👨‍⚕️', title: 'Talk to a Therapist',          sub: 'Next available: 2:30 PM today'                   },
];

export const STAT_BAR = [
  { num: '2.4B',  label: 'People with limited healthcare access' },
  { num: '94%',   label: 'AI diagnosis accuracy rate'            },
  { num: '8 min', label: 'Average doctor wait time'              },
  { num: '37+',   label: 'Languages supported'                   },
  { num: '$0',    label: 'Cost for basic diagnostics'            },
];

export const MODULES = [
  {
    id: 'diagnosis',
    color: 'teal',
    icon: '🔬',
    label: 'AI Engine',
    title: 'Remote Symptom Diagnosis',
    desc: 'Describe symptoms in your language. Our AI cross-references 15,000+ conditions and provides prioritized differential diagnoses with confidence scores.',
    tag: 'NLP + ML',
  },
  {
    id: 'monitor',
    color: 'blue',
    icon: '📊',
    label: 'IoT Health',
    title: 'Real-Time Patient Monitoring',
    desc: 'Wearable integration for continuous vital tracking — heart rate, SpO2, glucose, and BP. Instant alerts for anomalies sent to doctors and caregivers.',
    tag: 'Live Data',
  },
  {
    id: 'mental',
    color: 'purple',
    icon: '🧠',
    label: 'Wellbeing',
    title: 'Mental Health Support',
    desc: 'Daily check-ins, mood tracking, CBT-based exercises, and anonymous peer support. Crisis detection with immediate resource routing.',
    tag: '24/7 Support',
  },
  {
    id: 'tele',
    color: 'amber',
    icon: '👨‍⚕️',
    label: 'Telemedicine',
    title: 'On-Demand Specialist Access',
    desc: 'Video, audio, and text consultations with verified doctors in 12 specialties. Smart queue routing prioritizes by urgency, not wealth.',
    tag: 'Video Ready',
  },
  {
    id: 'community',
    color: 'coral',
    icon: '🌍',
    label: 'Community',
    title: 'Community Health Network',
    desc: 'Peer support circles, local health alerts, vaccination drives, and verified health worker directories for rural and urban communities alike.',
    tag: 'Social Health',
  },
  {
    id: 'elderly',
    color: 'green',
    icon: '👴',
    label: 'Elder Care',
    title: 'Elderly Care & Assistance',
    desc: 'Large-interface medication reminders, fall detection, caregiver dashboards, and simplified teleconsult flows designed for seniors.',
    tag: 'Accessible UI',
  },
];
