import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Contact Us</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
          Have questions or need assistance? Reach out to our team.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '3rem' 
      }}>
        {/* Contact Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ 
              padding: '1rem', background: 'var(--primary-light)', 
              borderRadius: '12px', color: 'var(--primary-color)' 
            }}>
              <MapPin size={24} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Visit Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                BiT Health Center<br />
                Bahir Dar Institute of Technology<br />
                Bahir Dar, Ethiopia
              </p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ 
              padding: '1rem', background: '#dcfce7', 
              borderRadius: '12px', color: '#16a34a' 
            }}>
              <Phone size={24} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Call Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                Emergency: +251 911 234 567<br />
                Reception: +251 583 20 6059
              </p>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ 
              padding: '1rem', background: '#ede9fe', 
              borderRadius: '12px', color: '#8b5cf6' 
            }}>
              <Mail size={24} />
            </div>
            <div>
              <h3 style={{ marginBottom: '0.5rem' }}>Email Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                health@bit.edu.et<br />
                support@bit.edu.et
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="card">
          <h2 style={{ marginBottom: '1.5rem' }}>Send a Message</h2>
          <form>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
              <input type="text" className="input-field" placeholder="Your Name" />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
              <input type="email" className="input-field" placeholder="your@email.com" />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message</label>
              <textarea 
                className="input-field" 
                rows="4" 
                placeholder="How can we help you?"
                style={{ resize: 'vertical' }}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
