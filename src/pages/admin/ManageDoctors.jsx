import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import { Trash2, Plus, User, Stethoscope, FileText, Loader, CheckCircle, XCircle, X, Info } from 'lucide-react';
import Alert from '../../components/ui/Alert';

const SPECIALIZATIONS = [
  'General Practitioner',
  'Cardiologist',
  'Dermatologist',
  'Neurologist',
  'Pediatrician',
  'Psychiatrist',
  'Radiologist',
  'Surgeon',
  'Orthopedist',
  'Ophthalmologist',
  'ENT Specialist',
  'Gynecologist',
  'Urologist'
];

// Toast Component (internal)
const Toast = ({ type, message, onClose }) => {
  const icons = {
    success: <CheckCircle size={20} />,
    error: <XCircle size={20} />,
    info: <Info size={20} />
  };

  const colors = {
    success: { background: '#f0fdf4', border: '#bbf7d0', text: '#166534', icon: '#22c55e' },
    error: { background: '#fef2f2', border: '#fecaca', text: '#991b1b', icon: '#ef4444' },
    info: { background: '#eff6ff', border: '#bfdbfe', text: '#1e40af', icon: '#3b82f6' }
  };

  const style = colors[type];

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '8px',
      border: `1px solid ${style.border}`,
      backgroundColor: style.background,
      color: style.text,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      minWidth: '280px',
      maxWidth: '350px',
      animation: 'slideIn 0.3s ease-out'
    }}>
      <div style={{ color: style.icon, flexShrink: 0 }}>
        {icons[type]}
      </div>
      <p style={{
        fontSize: '14px',
        fontWeight: '500',
        margin: 0,
        flex: 1
      }}>
        {message}
      </p>
      <button
        onClick={onClose}
        style={{
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
          color: style.text,
          opacity: 0.7,
          flexShrink: 0
        }}
        onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
        onMouseOut={(e) => e.currentTarget.style.opacity = '0.7'}
      >
        <X size={16} />
      </button>
    </div>
  );
};

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newDoctor, setNewDoctor] = useState({
    doctorId: '',
    firstName: '',
    lastName: '',
    email: '',
    specialization: '',
    licenseNumber: '',
    password: ''
  });

  // Toast state
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    fetchDoctors();

    // Add CSS animation for toasts
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes fadeOut {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Function to add toast
  const addToast = (type, message, duration = 4000) => {
    const id = Date.now() + Math.random();
    const toast = { id, type, message, duration };
    setToasts(prev => [...prev, toast]);

    // Auto remove after duration
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  // Function to remove toast
  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await adminService.getAllDoctors();
      const doctorList = response.data || response;
      setDoctors(Array.isArray(doctorList) ? doctorList : []);
    } catch (err) {
      console.error('Failed to fetch doctors:', err);
      addToast('error', 'Failed to load doctors list.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check all fields are filled
    const requiredFields = ['doctorId', 'firstName', 'lastName', 'email', 'specialization', 'licenseNumber', 'password'];
    const emptyFields = requiredFields.filter(field => !newDoctor[field].trim());

    if (emptyFields.length > 0) {
      addToast('error', 'Please fill all required fields.');
      return;
    }

    try {
      setLoading(true);
      await adminService.createDoctor(newDoctor);

      // Reset form
      setNewDoctor({
        doctorId: '',
        firstName: '',
        lastName: '',
        email: '',
        specialization: '',
        licenseNumber: '',
        password: ''
      });

      // Refresh list
      fetchDoctors();

      // Show success toast
      addToast('success', 'Doctor registered successfully!');

      // Clear any error state
      setError('');
    } catch (err) {
      console.error('Failed to add doctor:', err);
      const msg = err.response?.data?.message || err.message || 'Failed to add doctor';
      addToast('error', msg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this doctor?')) return;

    try {
      await adminService.deleteDoctor(id);
      fetchDoctors(); // Refresh list
      addToast('success', 'Doctor removed successfully!');
    } catch (err) {
      console.error('Failed to delete doctor:', err);
      addToast('error', 'Failed to delete doctor.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewDoctor(prev => ({ ...prev, [name]: value }));
  };

  if (loading && doctors.length === 0) {
    return (
      <div className="container" style={{ padding: '2rem 0', textAlign: 'center' }}>
        <Loader className="spin" size={40} />
        <p>Loading doctors...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 0', position: 'relative' }}>
      {/* Toast Container */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        alignItems: 'flex-end'
      }}>
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            type={toast.type}
            message={toast.message}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Manage Doctors</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Add, update, or remove medical professionals from the public directory.</p>
      </div>

      {error && <Alert type="error" message={error} />}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
        {/* Add Doctor Form */}
        <div className="card" style={{ height: 'fit-content' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} /> Add New Doctor
          </h2>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Doctor ID</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="text"
                  name="doctorId"
                  value={newDoctor.doctorId}
                  onChange={handleChange}
                  placeholder="DOC-001"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem', width: '100%' }}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>First Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input
                    type="text"
                    name="firstName"
                    value={newDoctor.firstName}
                    onChange={handleChange}
                    placeholder="First Name"
                    className="form-control"
                    style={{ paddingLeft: '2.5rem', width: '100%' }}
                    required
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Last Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input
                    type="text"
                    name="lastName"
                    value={newDoctor.lastName}
                    onChange={handleChange}
                    placeholder="Last Name"
                    className="form-control"
                    style={{ paddingLeft: '2.5rem', width: '100%' }}
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Email</label>
              <input
                type="email"
                name="email"
                value={newDoctor.email}
                onChange={handleChange}
                placeholder="doctor@example.com"
                className="form-control"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Specialization</label>
                <div style={{ position: 'relative' }}>
                  <Stethoscope size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <select
                    name="specialization"
                    value={newDoctor.specialization}
                    onChange={handleChange}
                    className="form-control"
                    style={{ paddingLeft: '2.5rem', width: '100%', appearance: 'none', backgroundColor: 'white' }}
                    required
                  >
                    <option value="">Select Specialization</option>
                    {SPECIALIZATIONS.map((spec) => (
                      <option key={spec} value={spec}>{spec}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Medical License Number</label>
              <div style={{ position: 'relative' }}>
                <FileText size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="text"
                  name="licenseNumber"
                  value={newDoctor.licenseNumber}
                  onChange={handleChange}
                  placeholder="e.g. LIC-12345"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem', width: '100%' }}
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: '500' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="password"
                  name="password"
                  value={newDoctor.password}
                  onChange={handleChange}
                  placeholder="Set Password"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem', width: '100%' }}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{
                marginTop: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} />
                  Processing...
                </>
              ) : 'Create Doctor'}
            </button>
          </form>
        </div>

        {/* Doctors List */}
        <div>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Current Medical Team ({doctors.length})</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {doctors.length === 0 ? (
              <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>No doctors added yet.</p>
              </div>
            ) : (
              doctors.map(doctor => (
                <div key={doctor.id} className="card" style={{
                  display: 'flex',
                  gap: '1rem',
                  padding: '1rem',
                  alignItems: 'center',
                  transition: 'transform 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#e0e7ff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary-color)',
                    flexShrink: 0
                  }}>
                    <User size={30} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', fontWeight: '600' }}>
                      {doctor.firstName && doctor.lastName ? `${doctor.firstName} ${doctor.lastName}` : doctor.name || 'Unknown Doctor'}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                      ID: {doctor.doctorId || 'N/A'}
                    </p>
                    <p style={{
                      fontSize: '0.9rem',
                      color: 'var(--primary-color)',
                      marginBottom: '0.25rem',
                      fontWeight: '500'
                    }}>
                      {doctor.specialization || doctor.role || 'General'}
                    </p>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      {doctor.department ? `Department: ${doctor.department}` : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(doctor.id)}
                    className="btn"
                    style={{
                      color: '#ef4444',
                      padding: '0.5rem',
                      borderRadius: '8px',
                      border: '1px solid #fee2e2',
                      backgroundColor: '#fef2f2',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      flexShrink: 0
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#fee2e2';
                      e.currentTarget.style.borderColor = '#fca5a5';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#fef2f2';
                      e.currentTarget.style.borderColor = '#fee2e2';
                    }}
                    title="Remove Doctor"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add spin animation for loader */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default ManageDoctors;