import React, { useState } from 'react';
import Navbar      from './components/Navbar';
import Home        from './views/Home';
import Diagnosis   from './views/Diagnosis';
import Monitor     from './views/Monitor';
import Mental      from './views/Mental';
import Telemedicine from './views/Telemedicine';
import Community   from './views/Community';
import Elderly     from './views/Elderly';

const VIEWS = {
  home:      Home,
  diagnosis: Diagnosis,
  monitor:   Monitor,
  mental:    Mental,
  tele:      Telemedicine,
  community: Community,
  elderly:   Elderly,
};

export default function App() {
  const [activeView, setActiveView] = useState('home');

  const navigate = (id) => {
    setActiveView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ActiveView = VIEWS[activeView] || Home;

  return (
    <div>
      <Navbar activeView={activeView} onNavigate={navigate} />
      <main>
        <ActiveView onNavigate={navigate} />
      </main>
    </div>
  );
}
