import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiMenu, FiX } from 'react-icons/fi';
import './Navigation.css';
import logo1 from '../assets/images/logo/logo1.png';

const Navigation = ({ onLaunchApp }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    if (isOpen) {
      setIsOpen(false);
    }
  });

  const navItems = [
    { label: 'Home', to: 'hero' },
    { label: 'Mission', to: 'mission' },
    { label: 'Features', to: 'features' },
    { label: 'Roadmap', to: 'roadmap' },
    { label: 'Tokenomics', to: 'tokenomics' },
    { label: 'Team', to: 'team' },
    { label: 'Contact', to: 'contact' }
  ];

  return (
    <div className="navbar-wrapper">
      <motion.nav
        className="navbar"
        variants={{
          visible: { y: 0 },
          hidden: { y: '-150%' }, // Increased to clear the top margin
        }}
        animate={hidden ? 'hidden' : 'visible'}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        <div className="container navbar-container">
          <motion.div className="logo" whileHover={{ scale: 1.1 }}>
            <img src={logo1} alt="Nexa AI" style={{ height: '40px', width: 'auto' , cursor: 'pointer'}} />
          </motion.div>
  
          <div className="nav-links">
            {navItems.map((item, i) => (
              <Link
                key={i}
                to={item.to}
                smooth={true}
                duration={500}
                className="nav-link"
                activeClass="active"
              >
                {item.label}
              </Link>
            ))}
          </div>
  
          <div className="nav-cta">
            <motion.button 
              className="btn btn-primary" 
              whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 20px rgba(1, 26, 247, 0.4)' }} 
              whileTap={{ scale: 0.95 }}
              onClick={onLaunchApp}
            >
              Launch App
            </motion.button>
          </div>
  
          <div className="mobile-menu-icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={45} /> : <FiMenu size={45} />}
          </div>
  
          {isOpen && (
            <motion.div className="mobile-menu" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
              {navItems.map((item, i) => (
                <Link key={i} to={item.to} smooth={true} duration={500} className="mobile-nav-link" onClick={() => setIsOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </div>
      </motion.nav>
    </div>
  );
};

export default Navigation;