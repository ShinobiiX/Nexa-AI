import React from 'react';
import { motion } from 'framer-motion';
import './Team.css';
import team1 from '../assets/images/team/image1.jpg'
import team2 from '../assets/images/team/image2.jpg'
import team3 from '../assets/images/team/image3.jpg'
import team4 from '../assets/images/team/image4.jpg'
import team5 from '../assets/images/team/image5.jpg'
import team6 from '../assets/images/team/image6.jpg'

const Team = () => {
  const teamMembers = [
    {
      name: 'Samson U. Vinci',
      role: 'Founder & Visionary',
      imgSrc: team1,
      bio: 'Samson U. Vinci is the visionary & strategist shaping Nexa AI\’s mission and long-term direction.With a deep belief in the power of decentralization, he founded Nexa AI to bridge innovation with real-world impact.  ',
    },
    {
      name: 'Shinobii X',
      role: 'Co-Founder & TechOps Lead',
      imgSrc: team2,
      bio: 'Shinobii oversees the technical operations and infrastructure efficiency of Nexa AI. His expertise spans blockchain systems, automation, and cross-chain integrations, ensuring the project runs with seamless precision.',
    },
    {
      name: 'Freyr',
      role: 'CFO Assisstant',
      imgSrc: team3,
      bio: 'Freyr supports the project’s financial coordination and resource management, ensuring transparency and accountability across every operational process with a strong analytical mindset and attention to detail.',
    },
    {
      name: 'Amazing',
      role: 'Collab Manager & BD',
      imgSrc: team4,
      bio: 'Amazing leads Nexa AI’s partnerships and collaboration efforts, identifying and nurturing relationships that drive ecosystem growth , with an eye for synergy and long-term potential,networks closely with allied projects, influencers, and platforms to expand Nexa AI’s reach.',
    },
    // {
    //   name: 'David Kim',
    //   role: 'Strategic Partnerships',
    //   imgSrc: team5,
    //   bio: 'Connecting Zyria with key industry players. Former VC analyst with a deep network in crypto.',
    // },
    {
      name: 'De_BossLady',
      role: 'Social Media Manager',
      imgSrc: team6,
      bio: 'De_BossLady is the creative pulse behind Nexa AI’s social media presence and community  engagement. She manages the project’s digital platforms with strategy and authenticity, translating Nexa AI’s vision into relatable, compelling content. ',
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="team" className="team">
      <div className="team-background">
        <div className="team-blob-1"></div>
        <div className="team-blob-2"></div>
        <div className="team-grid-bg"></div>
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
            <span className="gradient-text">Meet the Team</span>
          </h2>
          <p className="section-subtitle">The minds behind Nexa AI's vision and technology.</p>
        </motion.div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="team-card"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ 
                scale: 0.9, 
                boxShadow: '0 0 40px rgba(1, 26, 247, 0.4)',
                borderColor: 'rgba(1, 26, 247, 0.5)'
              }}
            >
              <div className="team-member-img-wrapper">
                <img src={member.imgSrc} alt={`${member.name}, ${member.role}`} className="team-member-img" />
                <div className="img-glow"></div>
              </div>
              <h3 className="team-member-name">{member.name}</h3>
              <p className="team-member-role">{member.role}</p>
              <p className="team-member-bio">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;