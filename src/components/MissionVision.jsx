import React from 'react';
import { motion } from 'framer-motion';
import './MissionVision.css';
import SectionHeader from './SectionHeader'; // Assuming you create this file
import { RiFocus3Line, RiEyeLine, RiBrainLine, RiPaletteLine, RiGroupLine, RiHandCoinLine } from "react-icons/ri";


const MissionVision = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const offerings = [
    {
      text: 'Smart, multilingual AI interaction trained on DeFi, Web3, and creator content',
      icon: RiBrainLine,
    },
    {
      text: 'Free access to image/video generation tools for content creators and learners',
      icon: RiPaletteLine,
    },
    {
      text: 'Seamless integration into communities, enabling both personal and group usage',
      icon: RiGroupLine,
    },
    {
      text: 'Interact-to-Earn and Chat-to-Earn model to incentivize consistent participation',
      icon: RiHandCoinLine,
    },
  ];

  return (
    <section id="mission" className="mission-vision">
      <div className="mission-background">
        <div className="mission-blob-1"></div>
        <div className="mission-blob-2"></div>
        <div className="mission-grid-bg"></div>
      </div>
      <div className="container">
        <SectionHeader 
          title="Mission & Vision" 
          subtitle="Bridging the Gap Between AI and Decentralized Finance" 
        />

        <div className="mission-grid">
          <motion.div
            className="mission-card glass-effect"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -10, boxShadow: '0 20px 60px #011af7 ' }}
          >
            <div className="mission-icon"> <RiFocus3Line size={80} color="#011af7 " /></div>
            <h3>Our Mission</h3>
            <p>
              To empower third-world countried by bridging  the gap between artificial intelligence and decentralized finance by delivering premium AI tools and education to developing nations.
            </p>
            <div className="accent-line"></div>
          </motion.div>

          <motion.div
            className="mission-card glass-effect"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10, boxShadow: '0 20px 60px #011af7 ' }}
          >
            <div className="mission-icon"> <RiEyeLine size={80} color="#011af7 " /></div>
            <h3>Our Vision</h3>
            <p>
              We believe everyone deserves equal access to knowledge, opportunity, and financial freedom, regardless of where they live or their background. Through AI and Web3, we aim to give people everywhere the same powerful tools and possibilities found in leading innovation hubs.
              {/* Nexa AI is more than a tool. She is a mentor and guide, empowering people to discover their potential and step into Web3 as confident creators and leaders. */}
            </p>
            <div className="accent-line"></div>
          </motion.div>
        </div>

        <div className="mission-highlight">
          <h3>What Nexa AI Offers</h3>
          <div className="offer-grid">
            {offerings.map((offer, index) => (
              <motion.div
                key={index}
                className="offer-card glass-effect"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.15 }}
                whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(1, 26, 247, 0.2)' }}
              >
                <div className="offer-icon">
                  <offer.icon size={40} />
                </div>
                <p>{offer.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;