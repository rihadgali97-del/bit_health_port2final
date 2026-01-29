import React, { useState, useEffect } from 'react';
import wellnessService from '../../services/wellnessService';
import Loader from '../../components/ui/Loader';
import { Calendar, MapPin, User, CheckCircle } from 'lucide-react';

const WellnessEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await wellnessService.getAllEvents();
      setEvents(response.data.content || []);
    } catch (err) {
      console.error("Error fetching events:", err);
      setError("Failed to load wellness events.");
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (id) => {
    try {
      await wellnessService.bookEvent(id);
      alert("Successfully booked! This has been added to your medical records.");
      fetchEvents(); // Refresh to potentially update state (if we tracked booked status)
    } catch (err) {
      console.error("Booking failed:", err);
      alert("Booking failed: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem' }}>
      <h2>Wellness Events</h2>
      <p className="text-secondary">Join our community health initiatives.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
        {events.map(event => (
          <div key={event.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem' }}>{event.title}</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              <Calendar size={18} />
              <span>{new Date(event.eventDate).toLocaleDateString()} at {new Date(event.eventDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
              <MapPin size={18} />
              <span>{event.location}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
              <User size={18} />
              <span>Sorted by: {event.organizer}</span>
            </div>

            <p style={{ flex: 1, lineHeight: '1.6', marginBottom: '1.5rem' }}>
              {event.description}
            </p>

            <button className="btn btn-primary" onClick={() => handleBook(event.id)} style={{ width: '100%' }}>
              Book Now <CheckCircle size={18} />
            </button>
          </div>
        ))}
      </div>

      {events.length === 0 && !loading && !error && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          No upcoming wellness events found.
        </div>
      )}
    </div>
  );
};

export default WellnessEvents;
