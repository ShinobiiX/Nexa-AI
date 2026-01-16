import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import './Footer.css';
import { RiTelegramLine, RiTwitterXLine, RiDiscordLine, RiMailLine } from 'react-icons/ri';
import logo2 from '../assets/images/logo/logo2.png';

const Footer = () => {
  const socialLinks = [
    { icon: RiTwitterXLine, href: 'https://x.com/Nexa___AI' },
    { icon: RiTelegramLine, href: 'https://t.me/+2SWEu7u4Xcs3YTY0' },
    { icon: RiDiscordLine, href: 'https://discord.com/invite/ucK2Bx8xWT' },
    { icon: RiMailLine, href: 'mailto:arianexa6@gmail.com' },
  ];

  const navLinks = [
    { label: 'Mission', to: 'mission' },
    { label: 'Features', to: 'features' },
    { label: 'Roadmap', to: 'roadmap' },
    { label: 'Team', to: 'team' },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            <img src={logo2} alt="Nexa AI" style={{ height: '30px', width: 'auto', cursor: 'pointer' }} />
          </div>
          <nav className="footer-nav">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                to={link.to}
                smooth={true}
                duration={500}
                className="footer-link"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer-socials">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                whileHover={{ y: -3, scale: 1.1 }}
                aria-label={`Follow us on ${social.icon.name.replace('Ri', '').replace('Line', '')}`}
              >
                <social.icon size={22} />
              </motion.a>
            ))}
          </div>
        </div>
        <div className="footer-divider"></div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Nexa AI. All Rights Reserved.</p>
          <p>A New Era of AI in Web3</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;