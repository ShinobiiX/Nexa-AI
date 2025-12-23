import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import './Contact.css';
import { RiMailSendLine, RiTelegramLine, RiTwitterXLine, RiDiscordLine } from 'react-icons/ri';

const Contact = () => {
  const contactItems = [
    { icon: RiMailSendLine, label: 'General Inquiries', value: 'arianexa6@gmail.com', href: 'mailto:arianexa6@gmail.com' },
    { icon: RiTelegramLine, label: 'Telegram', value: '@NexaAICommunity', href: 'https://t.me/+2SWEu7u4Xcs3YTY0', target: '_blank', rel: 'noopener noreferrer' },
    { icon: RiDiscordLine, label: 'Discord', value: 'Nexa AI Community', href: 'https://discord.com/invite/ucK2Bx8xWT', target: '_blank', rel: 'noopener noreferrer' },
    { icon: RiTwitterXLine, label: 'X', value: '@NexaAI', href: 'https://x.com/Nexa___AI', target: '_blank', rel: 'noopener noreferrer' },
  ];

  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    setSendStatus('');




/* EmailJS Details:
  service  id : service_qjk5w78,  template id : template_h6lzsx2 , public key : Qkg1R67cHQ048F6wW   */

    emailjs.sendForm(
      'service_qjk5w78', 
      'template_h6lzsx2', 
      form.current, 
      'Qkg1R67cHQ048F6wW'
    )
      .then((result) => {
          console.log('SUCCESS!', result.text);
          setSendStatus('success');
          setIsSending(false);
          form.current.reset();
          setTimeout(() => setSendStatus(''), 5000); // Hide message after 5s
      }, (error) => {
          console.log('FAILED...', error.text);
          setSendStatus('error');
          setIsSending(false);
          setTimeout(() => setSendStatus(''), 5000); // Hide message after 5s
      });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-background">
        <div className="contact-blob-1"></div>
        <div className="contact-blob-2"></div>
        <div className="contact-grid-bg"></div>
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
            <span className="gradient-text">Get in Touch</span>
          </h2>
          <p className="section-subtitle">Have questions or want to collaborate? We'd love to hear from you.</p>
        </motion.div>

        <div className="contact-grid">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Contact Information</h3>
            <p>Reach out to us through any of the channels below.</p>
            <div className="contact-items">
              {contactItems.map((item, index) => (
                <motion.a 
                  key={index} 
                  href={item.href} 
                  target={item.target}
                  rel={item.rel}
                  className="contact-item"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div className="contact-icon"><item.icon size={24} /></div>
                  <div className="contact-text">
                    <h4>{item.label}</h4>
                    <span>{item.value}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>Send Us a Message</h3>
            <form ref={form} className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" name="name" className="form-input" placeholder="Your Name" required disabled={isSending} />
              </div>
              <div className="form-group">
                <input type="email" name="email" className="form-input" placeholder="Your Email" required disabled={isSending} />
              </div>
              <div className="form-group">
                <textarea name="message" className="form-textarea" placeholder="Your Message" rows="5" required disabled={isSending}></textarea>
              </div>
              <motion.button 
                type="submit" 
                className="btn-submit"
                whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(1, 26, 247, 0.5)' }}
                disabled={isSending}
              >
                {isSending ? 'Sending...' : 'Send Message'}
              </motion.button>
              {sendStatus === 'success' && <p className="form-status success">Message sent successfully!</p>}
              {sendStatus === 'error' && <p className="form-status error">Failed to send. Please try again.</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;