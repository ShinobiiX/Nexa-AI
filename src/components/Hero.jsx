import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import './HeroScene.css';
import HeroScene from './HeroScene';
// import whitepaper from './assets/Arianexa_Official_Whitepaper.pdf';
import whitepaper from '../assets/Arianexa_Official_Whitepaper.pdf';
import { RiStackLine, RiRocketLine } from "react-icons/ri";

const Hero = ({ onEnterApp }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="container hero-container">
        <motion.div
          className="hero-content-top"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* <motion.div className="hero-badge" variants={itemVariants}>
            <span><RiRocketLine size={20}  /> Welcome to the Future of Web3 AI</span>
          </motion.div> */}

          <motion.h1 className="hero-title" variants={itemVariants}>
            <span className="gradient-text">Nexa AI</span>
            <br />
            <motion.span
              animate={{
                backgroundPosition: ['0% center', '100% center'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
              style={{
                backgroundSize: '200% 200%',
              }}
            >
              Bridging Global Access to DeFi  through AI
            </motion.span>
          </motion.h1>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            A revolutionary multichain AI-powered Web3 initiative designed to democratize access to financial literacy, DeFi tools, and AI technology for underserved communities worldwide.
          </motion.p>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <HeroScene />
        </motion.div>

        <motion.div
          className="hero-content-bottom"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="hero-ctas" variants={itemVariants}>
            <motion.button className="btn btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onEnterApp}>
              Explore Nexa AI
            </motion.button>
            <motion.a
              href={whitepaper}
              download="Arianexa_Official_Whitepaper.pdf"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ textDecoration: 'none' }}
            >
              Whitepaper
            </motion.a>
            {/* <motion.a
              href="https://docs.google.com/document/d/1KHgO2gaZH0xW0XZigzuoIPYx5qXK88dKSbx_3_gyx_E/edit?usp=drivesdk"
              className="btn btn-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ textDecoration: 'none' }}
            >
              Pitchdeck
            </motion.a> */}
          </motion.div>

          <motion.div className="hero-stats" variants={itemVariants}>
            <div className="stat">
              <span className="stat-value gradient-text">10B</span>
              <span className="stat-label">$NEXA Tokens</span>
            </div>
            <div className="stat">
              <span className="stat-value gradient-text">∞</span>
              <span className="stat-label">Global Community</span>
            </div>
            <div className="stat">
              <span className="stat-value gradient-text">Q4 2025</span>
              <span className="stat-label">Phase 1 Launch</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;