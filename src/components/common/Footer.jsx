import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
  const styles = {
    footer: {
      backgroundColor: 'var(--footer-bg)',
      color: 'var(--footer-text)',
      paddingTop: '1.5rem',
      marginTop: 'auto',
      fontFamily: 'var(--font-sans)',
      transition: 'background-color 0.3s ease, color 0.3s ease',
    },
    topSection: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
      display: 'flex',
      justifyContent: 'flex-end',
      marginBottom: '1rem',
    },
    subscribeBox: {
      display: 'flex',
      backgroundColor: 'var(--surface-color)',
      padding: '0.25rem',
      borderRadius: '2px',
      width: '100%',
      maxWidth: '300px',
    },
    input: {
      border: 'none',
      padding: '0.5rem 1rem',
      flex: 1,
      outline: 'none',
      fontSize: '0.9rem',
      color: 'var(--text-primary)',
      backgroundColor: 'transparent',
    },
    sendBtn: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '0.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-primary)',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '1.5rem',
      paddingBottom: '1.5rem',
    },
    column: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    title: {
      fontSize: '1rem',
      fontWeight: 'bold',
      marginBottom: '0.5rem',
      color: 'var(--footer-text)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
    },
    text: {
      fontSize: '0.85rem',
      lineHeight: '1.5',
      color: 'var(--footer-text)',
      opacity: 0.9,
      margin: 0,
    },
    linkList: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '0 1rem',
    },
    link: {
      color: 'var(--footer-text)',
      textDecoration: 'none',
      fontSize: '0.85rem',
      transition: 'all 0.2s',
      padding: '3px 0',
      display: 'block',
      opacity: 0.9,
    },
    socialLinks: {
      display: 'flex',
      gap: '1rem',
    },
    socialIcon: {
      color: 'var(--footer-text)',
      cursor: 'pointer',
      backgroundColor: 'rgba(255,255,255,0.1)',
      padding: '0.25rem',
      borderRadius: '4px',
    },
    bottomBar: {
      padding: '1.5rem 0',
      textAlign: 'left',
      color: 'var(--footer-text)',
      fontSize: '0.875rem',
      maxWidth: '1280px',
      margin: '0 auto',
      paddingLeft: '1.5rem',
      paddingRight: '1.5rem',
      borderTop: '1px solid rgba(255,255,255,0.1)',
    }
  };

  return (
    <footer style={styles.footer}>
      {/* Top Subscribe Section */}
      <div style={styles.topSection}>
        <div style={styles.subscribeBox}>
          <input type="email" placeholder="Subscribe" style={styles.input} />
          <button style={styles.sendBtn}>
            <Send size={18} />
          </button>
        </div>
      </div>

      <div style={styles.container}>
        {/* Contact Us */}
        <div style={styles.column}>
          <h3 style={styles.title}>Contact Us</h3>
          <div style={styles.text}>
            <p>BiT Health Center</p>
            <p>Bahir Dar Institute of Technology</p>
            <p>P.O. Box 26, Bahir Dar, Ethiopia</p>
            <br />
            <p>Emergency: +251 911 234 567</p>
            <p>Reception: +251 583 20 6059</p>
            <p>Email: health@bit.edu.et</p>
            <br />
            <p>Working Hours:</p>
            <p>Mon - Fri: 24 Hours</p>
            <p>Sat - Sun: Emergency Only</p>
          </div>
        </div>
        
        {/* Quick Links */}
        <div style={styles.column}>
          <h3 style={styles.title}>Quick Links</h3>
          <div style={styles.linkList}>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/login" className="footer-link">Student Login</Link>
            <Link to="/login" className="footer-link">Staff Login</Link>
            <Link to="/services" className="footer-link">Our Services</Link>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/contact" className="footer-link">Contact Support</Link>
            <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          </div>
        </div>

        {/* Health Services */}
        <div style={styles.column}>
          <h3 style={styles.title}>Health Services</h3>
          <div style={styles.linkList}>
            <Link to="/services" className="footer-link">Book Appointment</Link>
            <Link to="/services" className="footer-link">Emergency Care</Link>
            <Link to="/services" className="footer-link">Pharmacy Services</Link>
            <Link to="/services" className="footer-link">Laboratory</Link>
            <Link to="/services" className="footer-link">Mental Wellness</Link>
            <Link to="/services" className="footer-link">Ambulance Service</Link>
          </div>
        </div>
        
        {/* Follow Us */}
        <div style={styles.column}>
          <h3 style={styles.title}>Follow Us</h3>
          <div style={styles.socialLinks}>
            <a href="https://www.facebook.com/bduethiopia" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}><Facebook size={20} /></a>
            <a href="https://twitter.com/bdueduet" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}><Twitter size={20} /></a>
            <a href="https://www.linkedin.com/school/bduethiopia/" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}><Linkedin size={20} /></a>
            <a href="https://www.instagram.com/bduethiopia/" target="_blank" rel="noopener noreferrer" style={styles.socialIcon}><Instagram size={20} /></a>
          </div>
        </div>
      </div>
      
      <div style={styles.bottomBar}>
        &copy; {new Date().getFullYear()}. All Rights Reserved. Bahir Dar University
      </div>

      <style>{`
        .footer-link {
          color: var(--footer-text);
          opacity: 0.9;
          text-decoration: none;
          font-size: 0.85rem;
          transition: all 0.3s ease;
          padding: 3px 0;
          display: block;
          position: relative;
        }
        .footer-link:hover {
          color: var(--footer-text);
          opacity: 1;
          transform: translateX(5px);
          text-shadow: 0 0 10px rgba(255,255,255,0.3);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
