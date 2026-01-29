import React from 'react';
import { Target, Eye, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      {/* Hero Section */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>About BiT Health Portal</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8' }}>
          The BiT Health Portal is a dedicated digital health platform designed to streamline healthcare services 
          for the students and staff of Bahir Dar Institute of Technology. We bridge the gap between 
          patients and healthcare providers through technology.
        </p>
      </div>

      {/* Mission & Vision */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '3rem',
        marginBottom: '5rem'
      }}>
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ 
            width: '60px', height: '60px', margin: '0 auto 1.5rem', 
            background: 'var(--primary-light)', borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--primary-color)'
          }}>
            <Target size={32} />
          </div>
          <h2 style={{ marginBottom: '1rem' }}>Our Mission</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            To provide accessible, efficient, and high-quality healthcare services to the university community 
            by leveraging modern digital solutions and ensuring patient-centric care.
          </p>
        </div>

        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ 
            width: '60px', height: '60px', margin: '0 auto 1.5rem', 
            background: '#dcfce7', borderRadius: '50%', 
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#16a34a'
          }}>
            <Eye size={32} />
          </div>
          <h2 style={{ marginBottom: '1rem' }}>Our Vision</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            To be a model digital health ecosystem in Ethiopian higher education institutions, 
            promoting wellness and healthy living through innovation.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ 
        background: 'var(--surface-color)', 
        borderRadius: 'var(--radius-xl)', 
        padding: '4rem 2rem',
        boxShadow: 'var(--shadow-md)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '2rem',
        textAlign: 'center'
      }}>
        <div>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>5000+</h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Students Served</p>
        </div>
        <div>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>50+</h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Medical Staff</p>
        </div>
        <div>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>24/7</h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Emergency Care</p>
        </div>
        <div>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '0.5rem' }}>10+</h3>
          <p style={{ color: 'var(--text-secondary)', fontWeight: '500' }}>Specialized Services</p>
        </div>
      </div>
    </div>
  );
};

export default About;
