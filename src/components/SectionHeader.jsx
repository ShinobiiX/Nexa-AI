// src/components/SectionHeader.jsx (New File)
import React from 'react';
import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      ease: 'easeOut',
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const SectionHeader = ({ title, subtitle, className }) => {
  return (
    <motion.div
      className={`section-header ${className || ''}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <motion.h2 className="section-title" variants={itemVariants}>
        <span className="gradient-text">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p className="section-subtitle" variants={itemVariants}>
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  className: PropTypes.string,
};

export default SectionHeader;
