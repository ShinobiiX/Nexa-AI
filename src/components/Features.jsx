import React from 'react';
import { motion } from 'framer-motion';
import './Features.css';
import { RiRobot2Line, RiChatVoiceLine } from "react-icons/ri";
import { RiImageAddLine, RiMagicLine, RiPaintBrushLine } from "react-icons/ri";
import { RiShareCircleLine, RiShareForwardLine, RiEarthLine } from "react-icons/ri";
import { RiGroupLine, RiTeamLine } from "react-icons/ri";
import { RiGraduationCapLine, RiBookOpenLine, RiLightbulbFlashLine } from "react-icons/ri";
import { RiStackLine, RiRocketLine } from "react-icons/ri";




const Features = () => {
  const features = [
    {
      icon: RiRobot2Line,
      title: 'AI Chatbot',
      description: 'Conversational assistant tailored to DeFi, NFTs, and blockchain learning',
    },
    {
      icon: RiMagicLine,
      title: 'Visual Generator',
      description: 'Image and video AI tools for creators and learners',
    },
    {
      icon: RiShareCircleLine,
      title: 'Telegram & Discord',
      description: 'Deployed across major community platforms for seamless access',
    },
    {
      icon: RiGroupLine,
      title: 'Community Access',
      description: 'Nexa AI can be licensed by other communities via $NEXA token',
    },
    {
      icon: RiGraduationCapLine,
      title: 'Educational Support',
      description: 'Guides, tasks, and AI-powered quests for continuous learning',
    },
    {
      icon: RiRocketLine,
      title: 'Future Integrations',
      description: 'Prediction tools, gamified rewards, and creator incentives',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="features" className="features">
      <div className="features-background">
        <div className="feature-glow-1"></div>
        <div className="feature-glow-2"></div>
        <div className="features-grid-bg"></div>
      </div>

      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            <span className="gradient-text">Key Features</span>
          </h2>
          <p className="section-subtitle">Everything you need to thrive in the Web3 and AI ecosystem</p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card glass-effect"
              variants={itemVariants}
              whileHover={{
                y: -10,
                boxShadow: '0 20px 60px rgba(1, 26, 247, 0.2)',
              }}
            >
              <div className="feature-icon-wrapper">
                <feature.icon size={40} color="#011af7" />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;