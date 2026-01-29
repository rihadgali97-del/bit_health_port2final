import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import doctorService from '../../services/doctorService';
import appointmentService from '../../services/appointmentService';
import Loader from '../../components/ui/Loader';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    appointmentTime: '',
    reason: ''
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(false);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const payload = {
        reason: formData.reason,
        appointmentTime: new Date(formData.appointmentTime).toISOString()
      };

      await appointmentService.bookAppointment(payload);
      navigate('/student/appointments');
    } catch (err) {
      console.error("BOOKING ERROR FULL:", err);
      if (err.response) {
        console.error("STATUS:", err.response.status);
        console.error("DATA:", err.response.data);
        if (err.response.data.data) {
          console.error("VALIDATION DETAILS:", err.response.data.data);
          const validationMsg = Object.entries(err.response.data.data)
            .map(([field, msg]) => `${field}: ${msg}`)
            .join(", ");
          setError(`Validation failed: ${validationMsg}`);
        } else {
          setError(err.response.data.message || "Failed to book appointment. Please try again.");
        }
      } else {
        setError("Network error or server unreachable. Please try again.");
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0', maxWidth: '600px' }}>
      <h1>Book Appointment</h1>
      <p>Schedule a visit with a doctor.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit} className="form-card">
        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="appointmentTime">Preferred Date & Time</label>
          <input
            type="datetime-local"
            id="appointmentTime"
            name="appointmentTime"
            className="form-control"
            value={formData.appointmentTime}
            onChange={handleChange}
            required
            min={new Date().toISOString().slice(0, 16)}
          />
        </div>

        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
          <label htmlFor="reason">Describe your Symptoms</label>
          <textarea
            id="reason"
            name="reason"
            className="form-control"
            rows="5"
            value={formData.reason}
            onChange={handleChange}
            required
            placeholder="Please describe your symptoms, how long you've had them, etc..."
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookAppointment;
