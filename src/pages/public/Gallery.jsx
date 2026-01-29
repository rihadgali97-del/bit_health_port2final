import React from 'react';
import doctor1 from '../../assets/images/1.jpg';
import doctor2 from '../../assets/images/2.jpg';
import doctor3 from '../../assets/images/3.jpg';
import doctor4 from '../../assets/images/5.jpg';
import doctor5 from '../../assets/images/6.jpg';
import doctor6 from '../../assets/images/7.jpg';

const Gallery = () => {
  // You can use an array of image objects
  // For local images, put them in src/assets/images/ and import them
  // For this example, I'm using placeholders
  const photos = [
    {
      id: 1,
      url: doctor1,
      title: 'Dr. Sarah Johnson',
      category: 'Chief Medical Officer'
    },
    {
      id: 2,
      url: doctor2,
      title: 'Dr. James Smith',
      category: 'Senior Surgeon'
    },
    {
      id: 3,
      url: doctor3,
      title: 'Dr. Emily Chen',
      category: 'Pediatrician'
    },
    {
      id: 4,
      url: doctor4,
      title: 'Dr. Michael Wong',
      category: 'Cardiologist'
    },
    {
      id: 5,
      url: doctor5,
      title: 'Dr. Lisa Davis',
      category: 'Neurologist'
    },
    {
      id: 6,
      url: doctor6,
      title: 'Medical Team',
      category: 'Staff'
    }
  ];

  return (
    <div className="container" style={{ padding: '4rem 1rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>Photo Gallery</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Glimpses of our facilities, events, and campus life.</p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem'
      }}>
        {photos.map((photo) => (
          <div key={photo.id} className="card" style={{ padding: '0', overflow: 'hidden', border: 'none' }}>
            <div style={{ height: '250px', overflow: 'hidden' }}>
              <img
                src={photo.url}
                alt={photo.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <span style={{
                fontSize: '0.8rem',
                color: 'var(--primary-color)',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                {photo.category}
              </span>
              <h3 style={{ marginTop: '0.5rem', fontSize: '1.2rem' }}>{photo.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
