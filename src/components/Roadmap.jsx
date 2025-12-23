import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Roadmap.css';
import { RiCheckboxCircleLine } from "react-icons/ri";

const Roadmap = () => {
  const phases = [
    {
      quarter: 'Q4 2025',
      phase: 'Phase 1',
      title: 'Community Building',
      items: ['Community Building', 'Discord/Telegram outreach', 'Strategic Web3 collaborations', 'Community onboarding'],
      color: '#011af7',
    },
    {
      quarter: 'Q1 2026',
      phase: 'Phase 2',
      title: 'Soft Launch',
      items: ['Ambassador opportunities', 'Community Expansion', 'Team Expansion', 'AI Development (Beta-version)'],
      color: '#011af7',
    },
    {
      quarter: 'Q2 2026',
      phase: 'Phase 3',
      title: 'Test Deployment',
      items: ['Deploy test versions across platforms', 'Testers onboarding', 'Collect feedback and metrics'],
      color: '#011af7',
    },
    {
      quarter: 'Q3 2026',
      phase: 'Phase 4',
      title: 'Public Launch',
      items: ['Deploy AI to the public', 'Launch reward campaigns', '$NEXA PUBLIC launch'],
      color: '#011af7',
    },
    {
      quarter: 'Q4 2026',
      phase: 'Phase 5',
      title: 'Expansion',
      items: ['Interact-to-Earn integration', 'Bot licensing model', 'Monetization enablement'],
      color: '#011af7',
    },
    {
      quarter: 'Q1 2027',
      phase: 'Phase 6',
      title: 'Coming Soon...',
      items: ['Next Generation Features', 'Global Expansion', 'Ecosystem Growth'],
      color: '#011af7',
    },
  ];

  const [activePhase, setActivePhase] = useState(0);

  return (
    <section id="roadmap" className="roadmap" style={{ position: 'relative' }}>
      <div className="roadmap-background" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div className="roadmap-blob-1"></div>
        <div className="roadmap-blob-2"></div>
        <div className="roadmap-grid-bg"></div>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="section-subtitle">Our journey to revolutionize Web3 and AI accessibility</p>
        </motion.div>

        <div className="roadmap-timeline">
          {phases.map((phase, index) => (
            <motion.button
              key={phase.quarter}
              className={`roadmap-node ${activePhase === index ? 'active' : ''}`}
              style={{ '--active-color': phases[activePhase].color }}
              onClick={() => setActivePhase(index)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              aria-label={`View details for ${phase.phase}, ${phase.quarter}`}
            >
              <div className="node-dot" style={{ borderColor: phase.color, boxShadow: `0 0 20px ${phase.color}80` }}>
                <div className="node-dot-inner" style={{ backgroundColor: phase.color }}></div>
              </div>
              <div className="node-label">
                <span className="node-quarter">{phase.quarter}</span>
                <span className="node-phase">{phase.phase}</span>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div
          className="roadmap-details glass-effect"
          key={activePhase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="detail-header">
            <h3 style={{ color: phases[activePhase].color }}>{phases[activePhase].title}</h3>
            <span className="detail-phase">{phases[activePhase].quarter}</span>
          </div>
          <ul className="detail-items">
            {phases[activePhase].items.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <RiCheckboxCircleLine size={20} color={phases[activePhase].color} />
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Roadmap;