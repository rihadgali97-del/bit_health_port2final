import React, { useState, useEffect } from 'react';
import appointmentService from '../../services/appointmentService';
import api from '../../services/api';
import Loader from '../../components/ui/Loader';
import { Calendar, User, MessageSquare, Check, X, AlertCircle } from 'lucide-react';

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [feedbackData, setFeedbackData] = useState({});

  // Chat State
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    if (selectedAppt) {
      fetchMessages(selectedAppt.id);
      const interval = setInterval(() => fetchMessages(selectedAppt.id, true), 5000);
      return () => clearInterval(interval);
    }
  }, [selectedAppt]);

  const fetchMessages = async (id, silent = false) => {
    if (!silent) setChatLoading(true);
    try {
      const data = await appointmentService.getMessages(id);
      // Handle raw list vs API response wrapper
      if (Array.isArray(data)) {
        setMessages(data);
      } else if (data && data.data) {
        setMessages(data.data);
      } else {
        setMessages([]);
      }
    } catch (err) {
      console.error("Error loading chat:", err);
      setMessages([]);
    } finally {
      if (!silent) setChatLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    try {
      await appointmentService.sendMessage(selectedAppt.id, newMessage);
      setNewMessage('');
      fetchMessages(selectedAppt.id, true);
    } catch (err) {
      alert("Failed to send message: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    console.log("ManageAppointments: Fetching appointments...");
    try {
      setLoading(true);
      const data = await appointmentService.getMyAppointments();
      console.log("ManageAppointments: Data received", data);
      console.log("ManageAppointments: Data received", data);
      // Handle ApiResponse structure: { success: true, data: { content: [...] } }
      const pageData = data?.data || data;
      const content = pageData?.content || (Array.isArray(pageData) ? pageData : []);
      setAppointments(content);
    } catch (err) {
      console.error("Error fetching appointments:", err);
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await appointmentService.updateStatus(id, status);
      fetchAppointments();
      alert(`Appointment ${status.toLowerCase()} successfully`);
    } catch (err) {
      console.error("Status update failed:", err);
      const msg = err.response?.data?.message || "Failed to update status";
      alert(msg);
    }
  };

  const handleFeedbackSubmit = async (id) => {
    const feedback = feedbackData[id];
    if (!feedback) return;

    try {
      await appointmentService.provideFeedback(id, feedback);
      fetchAppointments();
      alert("Feedback provided and appointment completed");
    } catch (err) {
      console.error("Feedback submission failed:", err);
      const msg = err.response?.data?.message || "Failed to provide feedback";
      alert(msg);
    }
  };

  const handleFeedbackChange = (id, value) => {
    setFeedbackData({
      ...feedbackData,
      [id]: value
    });
  };

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Appointment Management</h1>
      <p>Manage your patient consultations and provide feedback.</p>

      {error && <div className="alert alert-danger">{error}</div>}

      {appointments.length === 0 && !error ? (
        <div className="card" style={{ textAlign: 'center', padding: '3rem', marginTop: '2rem' }}>
          <Calendar size={48} color="var(--text-tertiary)" style={{ marginBottom: '1rem' }} />
          <h3>No appointments scheduled</h3>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
          {appointments.map(app => (
            <div key={app?.id || Math.random()} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <User size={20} color="var(--primary-color)" /> {app?.studentName || "Unknown Student"}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Calendar size={16} /> {app?.appointmentTime ? new Date(app.appointmentTime).toLocaleString() : "Date not set"}
                  </p>
                </div>
                <div>
                  <span className={`badge badge-${app?.status === 'CONFIRMED' ? 'success' :
                    app?.status === 'PENDING_CONFIRMATION' ? 'info' :
                      app?.status === 'COMPLETED' ? 'primary' : 'secondary'
                    }`}>
                    {app?.status ? app.status.replace('_', ' ') : "UNKNOWN"}
                  </span>
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: 'var(--background-color)', borderRadius: '8px' }}>
                <p style={{ fontWeight: '600', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Reported Symptoms:</p>
                <p style={{ fontSize: '0.95rem' }}>{app?.reason || "No reason provided"}</p>
              </div>

              {/* Chat / Details Button (Always Visible if assigned) */}
              <div style={{ marginBottom: '1rem' }}>
                <button className="btn btn-outline-primary btn-sm" onClick={() => setSelectedAppt(app)}>
                  <MessageSquare size={16} style={{ marginRight: '0.5rem' }} /> Chat / Details
                </button>
              </div>

              {app?.status === 'PENDING_CONFIRMATION' && (
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => handleStatusUpdate(app.id, 'CONFIRMED')}>
                    <Check size={18} style={{ marginRight: '0.5rem' }} /> Confirm Appointment
                  </button>
                  <button className="btn btn-outline-danger" style={{ flex: 1 }} onClick={() => handleStatusUpdate(app.id, 'REJECTED')}>
                    <X size={18} style={{ marginRight: '0.5rem' }} /> Reject
                  </button>
                </div>
              )}

              {(app?.status === 'CONFIRMED' || app?.status === 'COMPLETED') && (
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1rem' }}>
                    <MessageSquare size={18} color="var(--primary-color)" />
                    {app.status === 'COMPLETED' ? 'Feedback Given' : 'Provide Medical Feedback'}
                  </h4>

                  {app.status === 'COMPLETED' ? (
                    <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>{app.feedback}</p>
                  ) : (
                    <>
                      <textarea
                        className="form-control"
                        rows="3"
                        placeholder="Enter medical advice or feedback based on symptoms..."
                        value={feedbackData[app.id] || ""}
                        onChange={(e) => handleFeedbackChange(app.id, e.target.value)}
                        style={{ marginBottom: '1rem' }}
                      ></textarea>
                      <button
                        className="btn btn-primary"
                        disabled={!feedbackData[app.id]}
                        onClick={() => handleFeedbackSubmit(app.id)}
                      >
                        Complete & Send Feedback
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {/* Chat Drawer */}
      {selectedAppt && (
        <div className="drawer-overlay" onClick={() => setSelectedAppt(null)}>
          <div className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h3 className="drawer-title">Chat with {selectedAppt.studentName}</h3>
              <button className="drawer-close" onClick={() => setSelectedAppt(null)}>&times;</button>
            </div>

            <div className="drawer-body">
              <div className="detail-group">
                <span className="detail-label">Appointment</span>
                <div className="detail-value">{new Date(selectedAppt.appointmentTime).toLocaleString()}</div>
              </div>

              <div className="detail-group">
                <span className="detail-label">Reason</span>
                <div className="detail-value">{selectedAppt.reason}</div>
              </div>

              {/* Chat Section */}
              <div className="detail-group" style={{ marginTop: '1rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span className="detail-label">Conversation</span>
                <div style={{
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  flex: 1,
                  minHeight: '300px',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: '#f9fafb'
                }}>
                  <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {chatLoading && messages.length === 0 ? <Loader /> : messages.length === 0 ? (
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' }}>No messages yet.</p>
                    ) : (
                      messages.map((msg) => {
                        // Safe token decoding for "isMe" check
                        let currentUserEmail = null;
                        try {
                          const token = localStorage.getItem('token');
                          if (token) {
                            currentUserEmail = JSON.parse(atob(token.split('.')[1])).sub;
                          }
                        } catch (e) { console.error(e); }

                        const isMe = msg.sender && msg.sender.email === currentUserEmail;

                        return (
                          <div key={msg.id} style={{
                            alignSelf: isMe ? 'flex-end' : 'flex-start',
                            maxWidth: '80%',
                            backgroundColor: isMe ? 'var(--primary-color)' : 'white',
                            color: isMe ? 'white' : 'var(--text-primary)',
                            padding: '0.5rem 0.75rem',
                            borderRadius: '1rem',
                            fontSize: '0.9rem',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
                            border: isMe ? 'none' : '1px solid var(--border-color)'
                          }}>
                            <div>{msg.content}</div>
                            <div style={{ fontSize: '0.7rem', opacity: 0.8, textAlign: 'right', marginTop: '0.25rem' }}>
                              {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                  <form onSubmit={handleSendMessage} style={{ padding: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      disabled={selectedAppt.status === 'HEALED'}
                      style={{ fontSize: '0.9rem', padding: '0.5rem' }}
                    />
                    <button type="submit" className="btn btn-primary" disabled={!newMessage.trim() || selectedAppt.status === 'HEALED'}>
                      Send
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAppointments;
