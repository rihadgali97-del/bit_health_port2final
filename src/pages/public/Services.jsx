import React from 'react';
import { Stethoscope, Pill, Activity, Heart, Brain, Truck, Microscope, UserCheck } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Stethoscope size={32} />,
      title: 'General Consultation',
      description: 'Expert medical consultation for students and staff with experienced physicians.',
      color: 'var(--primary-color)',
      bg: 'var(--primary-light)'
    },
    {
      icon: <Pill size={32} />,
      title: 'Pharmacy',
      description: 'Fully stocked pharmacy providing prescription medications and over-the-counter drugs.',
      color: '#10b981',
      bg: '#d1fae5'
    },
    {
      icon: <Microscope size={32} />,
      title: 'Laboratory',
      description: 'Modern diagnostic laboratory services for accurate and timely test results.',
      color: '#8b5cf6',
      bg: '#ede9fe'
    },
    {
      icon: <Truck size={32} />,
      title: 'Ambulance Service',
      description: '24/7 emergency ambulance service for rapid transport to medical facilities.',
      color: '#ef4444',
      bg: '#fee2e2'
    },
    {
      icon: <Brain size={32} />,
      title: 'Mental Wellness',
      description: 'Counseling and mental health support services for stress, anxiety, and more.',
      color: '#f59e0b',
      bg: '#fef3c7'
    },
    {
      icon: <Heart size={32} />,
      title: 'Cardiology',
      description: 'Specialized heart health checkups and monitoring for at-risk individuals.',
      color: '#ec4899',
      bg: '#fce7f3'
    }
  ];

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Our Medical Services</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
          We provide comprehensive healthcare services to the Bahir Dar Institute of Technology community.
          From routine checkups to emergency care, we are here for you.
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        {services.map((service, index) => (
          <div key={index} className="card" style={{ 
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
          }}>
            <div style={{ 
              padding: '1rem', 
              borderRadius: '12px', 
              backgroundColor: service.bg, 
              color: service.color,
              marginBottom: '1.5rem'
            }}>
              {service.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{service.title}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{service.description}</p>
            <button className="btn" style={{ 
              marginTop: '1.5rem', 
              padding: '0', 
              color: service.color, 
              background: 'none',
              fontWeight: '600' 
            }}>
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
