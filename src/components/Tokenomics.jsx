import React from 'react';
import { motion } from 'framer-motion';
import './Tokenomics.css';
import {
  RiToolsLine,
  RiRobot2Line,
  RiCoinsLine,
  RiGovernmentLine,
  RiWalletLine,
  RiRocketLine,
} from 'react-icons/ri';

const Tokenomics = () => {
  const useCases = [
    { icon: RiToolsLine, label: 'Premium Tools', description: 'Unlock premium AI tools and prediction engines' },
    { icon: RiRobot2Line, label: 'Bot Integration', description: 'Integrate Nexa AI into external communities' },
    { icon: RiCoinsLine, label: 'Earn Rewards', description: 'Access interact-to-earn and chat-to-earn incentives' },
    { icon: RiGovernmentLine, label: 'Governance', description: 'Participate in project governance' },
    { icon: RiWalletLine, label: 'Staking', description: 'Stake for rewards and passive income' },
    { icon: RiRocketLine, label: 'Launchpad', description: 'Access launchpad perks (future)' },
  ];

  const allocation = [
    { category: 'Community/Ecosystem', percentage: 32.5, amount: '3.25B' },
    { category: 'Private Series A', percentage: 15, amount: '1.5B' },
    { category: 'Private Series B', percentage: 15, amount: '1.5B' },
    { category: 'Founding Team', percentage: 12, amount: '1.2B' },
    { category: 'Treasury', percentage: 15, amount: '1.5B' },
    { category: 'IDO/Public Sale', percentage: 8, amount: '800M' },
    { category: 'Partnerships', percentage: 5, amount: '500M' },
  ];

  return (
    <section id="tokenomics" className="tokenomics">
      <div className="tokenomics-background" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="tokenomics-grid-bg"></div>
      </div>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">$NEXA Tokenomics</span>
          </h2>
          <p className="section-subtitle">Total Supply: 10 Billion Tokens</p>
        </motion.div>

        <div className="tokenomics-grid">
          <motion.div
            className="tokenomics-section"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="gradient-text">Token Use Cases</h3>
            <div className="use-cases">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={index}
                  className="use-case-card"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="use-case-icon"><useCase.icon size={28} /></div>
                  <div className="use-case-content">
                    <h4>{useCase.label}</h4>
                    <p>{useCase.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="tokenomics-section"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="gradient-text">Token Allocation</h3>
            <div className="allocation-chart">
              {allocation.map((item, index) => (
                <div key={index} className="allocation-item">
                  <div className="allocation-bar-wrapper">
                    <motion.div
                      className="allocation-bar"
                      initial={{ width: '0%' }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 1, ease: 'easeOut' }}
                    ></motion.div>
                  </div>
                  <div className="allocation-label">
                    <span>{item.category}</span>
                    <span className="allocation-value">
                      {item.percentage}% ({item.amount})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="tokenomics-info"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="info-grid">
            <div className="info-item">
              <h4>Token Name</h4>
              <p>Nexa AI</p>
            </div>
            <div className="info-item">
              <h4>Symbol</h4>
              <p>$NEXA</p>
            </div>
            <div className="info-item">
              <h4>Total Supply</h4>
              <p>10,000,000,000</p>
            </div>
            <div className="info-item">
              <h4>Distribution</h4>
              <p>Gradual Release + Vesting</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Tokenomics;