import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Shield, Clock, ArrowRight, Activity } from 'lucide-react';
import { useData } from '../../context/DataContext';

// Import Gallery Images
import imgA from '../../assets/images/a.jpg';
import imgB from '../../assets/images/b.jpg';
import imgC from '../../assets/images/c.jpg';
import imgD from '../../assets/images/d.jpg';
import imgE from '../../assets/images/e.jpg';
import imgF from '../../assets/images/f.jpg';

const Home = () => {
  const { doctors } = useData();

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section
        style={{
          textAlign: 'center',
          padding: '6rem 1rem',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '0 0 50% 50% / 4rem',
          isolation: 'isolate',
        }}
      >
        <div className="container" style={{ maxWidth: '900px', position: 'relative', zIndex: 2 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-color)',
              borderRadius: 'var(--radius-full)',
              marginBottom: '1.5rem',
              fontWeight: '600',
              fontSize: '0.9rem',
            }}
          >
            <Activity size={16} />
            <span>BiT Health Center Digital Services</span>
          </div>

          <h1
            style={{
              fontSize: '3.5rem',
              lineHeight: '1.1',
              marginBottom: '1.5rem',
              background: 'linear-gradient(135deg, var(--text-primary) 0%, var(--primary-color) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-1px',
            }}
          >
            Your Health, Our Priority
          </h1>

          <p
            style={{
              fontSize: '1.25rem',
              color: 'var(--text-secondary)',
              marginBottom: '2.5rem',
              maxWidth: '700px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: '1.6',
            }}
          >
            Access comprehensive healthcare services at Bahir Dar Institute of Technology.
            Book appointments, view medical records, and get emergency support instantly.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
              Get Started <ArrowRight size={20} />
            </Link>
            <Link to="/services" className="btn btn-outline" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
              View Services
            </Link>
            <Link to="/about" className="btn btn-outline" style={{ padding: '0.875rem 2rem', fontSize: '1.1rem' }}>
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container" style={{ padding: '4rem 1rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            marginTop: '2rem',
          }}
        >
          <div className="card" style={{ padding: '2.5rem' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: 'var(--primary-light)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                color: 'var(--primary-color)',
              }}
            >
              <Calendar size={28} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Easy Scheduling</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Book appointments with doctors and specialists online without waiting in long queues.
            </p>
          </div>

          <div className="card" style={{ padding: '2.5rem' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#dcfce7',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                color: '#16a34a',
              }}
            >
              <Shield size={28} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure Records</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Your medical history and personal information are encrypted and stored securely.
            </p>
          </div>

          <div className="card" style={{ padding: '2.5rem' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#fee2e2',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.5rem',
                color: '#dc2626',
              }}
            >
              <Clock size={28} />
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>24/7 Emergency</h3>
            <p style={{ color: 'var(--text-secondary)' }}>
              Round-the-clock emergency care and ambulance services for urgent medical needs.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section style={{ padding: '4rem 1rem', backgroundColor: 'var(--surface-hover)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Campus Gallery</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Glimpses of our beautiful campus and facilities.</p>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {[imgA, imgB, imgC, imgD, imgE, imgF].map((img, index) => (
              <div
                key={index}
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  height: '250px',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <img
                  src={img}
                  alt={`Campus Gallery ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Doctors Section */}
      <section style={{ padding: '6rem 1rem', backgroundColor: 'var(--surface-hover)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span
              style={{
                color: 'var(--primary-color)',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontSize: '0.9rem',
              }}
            >
              Our Medical Team
            </span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Meet Our Specialists</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '1rem auto 0' }}>
              Our team of experienced doctors and medical professionals is dedicated to providing the best healthcare services to the BiT community.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {doctors.map((doctor) => (
              <div key={doctor.id} className="card hover-card" style={{ padding: 0, overflow: 'hidden', border: 'none' }}>
                <div style={{ height: '300px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                      padding: '2rem 1rem 1rem',
                      color: 'white',
                    }}
                  >
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'white' }}>{doctor.name}</h3>
                    <p style={{ fontSize: '0.9rem', opacity: 0.9, margin: 0 }}>{doctor.role}</p>
                  </div>
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <p
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.95rem',
                      lineHeight: '1.6',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {doctor.history}
                  </p>
                  <Link
                    to="/services"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                    }}
                  >
                    Book Appointment <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
