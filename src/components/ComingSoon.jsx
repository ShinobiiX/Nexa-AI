import React from 'react';
import { motion } from 'framer-motion';
import './ComingSoon.css';
import { RiTwitterXLine, RiTelegramLine, RiDiscordLine, RiArrowLeftLine } from 'react-icons/ri';
import logo1 from '../assets/images/logo/logo1.png';


const ComingSoon = () => {
  return (
    <section className="coming-soon">
      <div className="coming-soon-background">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="grid-bg"></div>
      </div>
      
      <div className="container coming-soon-container">
        <motion.div 
          className="coming-soon-content"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="logo-badge">
            <img src={logo1} alt="Nexa AI" style={{ height: '40px', width: 'auto' }} />
          </div>
          
          <h1 className="coming-soon-title">
            Something <span className="gradient-text">Extraordinary</span> is Coming
          </h1>
          
          <p className="coming-soon-subtitle">
            We are building the next generation of AI-powered DeFi tools. 
            Join the waitlist to get early access to the future of Web3.
          </p>

          <div className="social-links">
            <a href="https://x.com/Nexa___AI" target="_blank" rel="noopener noreferrer"><RiTwitterXLine size={24} /></a>
            <a href="https://t.me/+2SWEu7u4Xcs3YTY0" target="_blank" rel="noopener noreferrer"><RiTelegramLine size={24} /></a>
            <a href="https://discord.com/invite/ucK2Bx8xWT" target="_blank" rel="noopener noreferrer"><RiDiscordLine size={24} /></a>
          </div>
          
          <motion.a
            href="/"
            className="back-home-link"
            whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(1, 26, 247, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '30px',
              padding: '12px 24px',
              background: '#011af7',
              color: '#fff',
              borderRadius: '12px',
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(1, 26, 247, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <RiArrowLeftLine />
            Back to Home
          </motion.a>

          <p className="copyright">&copy; {new Date().getFullYear()} Nexa AI. All Rights Reserved.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default ComingSoon;