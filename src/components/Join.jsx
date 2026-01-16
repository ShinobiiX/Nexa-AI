import React from 'react';
import { motion } from 'framer-motion';
import './Join.css';
import { RiRocketLine, RiTeamLine, RiTimeLine } from 'react-icons/ri';

const Join = ({ onLaunchApp }) => {
  return (
    <section id="join" className="join">
      <div className="join-background">
        <div className="blob-1"></div>
        <div className="blob-2"></div>
        <div className="join-grid-bg"></div>
      </div>
      <div className="container">
        <motion.div
          className="join-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="join-title gradient-text">Join the Movement</h2>
          <p className="join-subtitle">
            Become part of a growing ecosystem dedicated to making AI and Web3 accessible for everyone. Explore, create, and earn with Nexa AI.
          </p>
          <div className="cta-buttons">
            <motion.a
              href="#"
              className="cta-button primary"
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(1, 26, 247, 0.5)' }}
              onClick={(e) => { e.preventDefault(); onLaunchApp && onLaunchApp(); }}
            >
              <RiRocketLine />
              Launch App
            </motion.a>
            <motion.a
              href="https://t.me/+2SWEu7u4Xcs3YTY0"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button secondary"
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(1, 26, 247, 0.4)' }}
            >
              <RiTeamLine />
              Join Community
            </motion.a>
            <motion.a
              href="https://docs.google.com/forms/u/7/d/e/1FAIpQLSeUWXTNm3aIYN8ccKZC-8frhccQXUHd1k0k9ElbsY7DyK50qg/viewform?usp=send_form"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button secondary"
              whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(1, 26, 247, 0.4)' }}
            >
              <RiTimeLine />
              Join Waitlist
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Join;