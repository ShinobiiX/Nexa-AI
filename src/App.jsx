import React, { useState } from 'react';
import './components/Hero.css';
import { motion } from 'framer-motion';
import './components/MissionVision.css';
import './components/Features.css';
import './components/Roadmap.css';
import './components/Tokenomics.css';
import './components/Team.css';
import './components/Contact.css';
import './components/Join.css';
import './components/Footer.css';
import './components/ComingSoon.css';

import Hero from './components/Hero';
import Navigation from './components/Navigation';
import MissionVision from './components/MissionVision';
import Features from './components/Features';
import Roadmap from './components/Roadmap';
import Tokenomics from './components/Tokenomics';
import Team from './components/Team';
import Contact from './components/Contact';
import Join from './components/Join';
import Footer from './components/Footer';
import ComingSoon from './components/ComingSoon';

function App() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  if (showComingSoon) {
    return <ComingSoon />;
  }

  return (
    <div className="app">
      <Navigation onLaunchApp={() => setShowComingSoon(true)} />
      <Hero onEnterApp={() => setShowComingSoon(true)} />
      <MissionVision />
      <Features />
      <Roadmap />
      <Tokenomics />
      <Team />
      <Join onLaunchApp={() => setShowComingSoon(true)} />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
