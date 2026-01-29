import React, { useState, useEffect } from 'react';
import appointmentService from '../../services/appointmentService';
import Loader from '../../components/ui/Loader';

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [editMode, setEditMode] = useState(false);
    const [selectedAppt, setSelectedAppt] = useState(null);
    const [editFormData, setEditFormData] = useState({ reason: '', appointmentTime: '' });

    // Chat State
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [chatLoading, setChatLoading] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, []);

    useEffect(() => {
        if (selectedAppt) {
            fetchMessages(selectedAppt.id);
            // Optional: Set up polling or websocket here for real-time
            const interval = setInterval(() => fetchMessages(selectedAppt.id, true), 5000);
            return () => clearInterval(interval);
        }
    }, [selectedAppt]);

    const fetchMessages = async (id, silent = false) => {
        if (!silent) setChatLoading(true);
        try {
            const data = await appointmentService.getMessages(id);
            // ChatController returns a raw list, not an ApiResponse wrapper
            if (Array.isArray(data)) {
                setMessages(data);
            } else if (data && data.data) {
                // Fallback in case it is wrapped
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
            console.error("Error sending message:", err);
            alert("Failed to send message: " + (err.response?.data?.message || err.message));
        }
    };

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const response = await appointmentService.getMyAppointments();
            if (response.data && response.data.content) {
                setAppointments(response.data.content);
            } else if (Array.isArray(response.data)) {
                setAppointments(response.data);
            } else {
                console.warn("Unexpected response format:", response);
                setAppointments([]);
            }
        } catch (err) {
            console.error("Error fetching appointments:", err);
            setError("Failed to load appointments.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (window.confirm("Are you sure you want to cancel this appointment?")) {
            try {
                await appointmentService.cancelAppointment(id);
                fetchAppointments(); // Refresh list
                alert("Appointment cancelled successfully.");
            } catch (err) {
                console.error("Error cancelling appointment:", err);
                alert("Failed to cancel appointment.");
            }
        }
    };

    const openEditModal = (appt) => {
        setSelectedAppt(appt);
        setEditFormData({
            reason: appt.reason,
            appointmentTime: appt.appointmentTime // Assuming ISO string format compatible with input or needs formatting
        });
        setEditMode(true);
    };

    const handleEditChange = (e) => {
        setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            await appointmentService.updateAppointment(selectedAppt.id, editFormData);
            setEditMode(false);
            fetchAppointments();
            alert("Appointment updated successfully.");
        } catch (err) {
            console.error("Error updating appointment:", err);
            alert("Failed to update appointment.");
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'PENDING_ASSIGNMENT': return <span className="badge badge-warning">Waiting for Assignment</span>;
            case 'PENDING_CONFIRMATION': return <span className="badge badge-info">Waiting for Doctor</span>;
            case 'CONFIRMED': return <span className="badge badge-success">Approved</span>;
            case 'CANCELLED': return <span className="badge badge-danger">Cancelled</span>;
            case 'REJECTED': return <span className="badge badge-danger">Rejected</span>;
            case 'COMPLETED': return <span className="badge badge-primary">Completed / Feedback given</span>;
            default: return <span className="badge badge-secondary">{status}</span>;
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <h2>My Appointments</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            {appointments.length === 0 && !error ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p>No appointments found. <a href="/student/book-appointment" className="btn btn-primary" style={{ marginTop: '1rem' }}>Book one now!</a></p>
                </div>
            ) : (
                <div className="table-container card" style={{ padding: '0', overflow: 'hidden' }}>
                    <table className="table" style={{ margin: 0 }}>
                        <thead style={{ backgroundColor: 'var(--background-color)' }}>
                            <tr>
                                <th style={{ padding: '1.5rem' }}>Doctor</th>
                                <th style={{ padding: '1.5rem' }}>Date & Time</th>
                                <th style={{ padding: '1.5rem' }}>Status</th>
                                <th style={{ padding: '1.5rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((appt) => (
                                <tr key={appt.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                    <td style={{ padding: '1.5rem', fontWeight: '500' }}>{appt.doctorName}</td>
                                    <td style={{ padding: '1.5rem' }}>{new Date(appt.appointmentTime).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</td>
                                    <td style={{ padding: '1.5rem' }}>{getStatusBadge(appt.status)}</td>
                                    <td style={{ padding: '1.5rem', textAlign: 'right' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button className="btn btn-sm btn-outline-primary" onClick={() => setSelectedAppt(appt)}>
                                                View Details
                                            </button>
                                            {(appt.status === 'PENDING_ASSIGNMENT' || appt.status === 'PENDING_CONFIRMATION') && (
                                                <>
                                                    <button className="btn btn-sm btn-outline" onClick={() => openEditModal(appt)}>Edit</button>
                                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancel(appt.id)}>Cancel</button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* View Details Drawer */}
            {selectedAppt && !editMode && (
                <div className="drawer-overlay" onClick={() => setSelectedAppt(null)}>
                    <div className="drawer" onClick={e => e.stopPropagation()}>
                        <div className="drawer-header">
                            <h3 className="drawer-title">Appointment Details</h3>
                            <button className="drawer-close" onClick={() => setSelectedAppt(null)}>&times;</button>
                        </div>

                        <div className="drawer-body">
                            <div className="detail-group">
                                <span className="detail-label">Status</span>
                                <div className="detail-value">{getStatusBadge(selectedAppt.status)}</div>
                            </div>

                            <div className="detail-group">
                                <span className="detail-label">Doctor</span>
                                <div className="detail-value" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{selectedAppt.doctorName}</div>
                            </div>

                            <div className="detail-group">
                                <span className="detail-label">Date & Time</span>
                                <div className="detail-value">
                                    {new Date(selectedAppt.appointmentTime).toLocaleString(undefined, {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>

                            <div className="detail-group">
                                <span className="detail-label">Symptoms / Reason</span>
                                <div className="detail-value" style={{ lineHeight: '1.6' }}>
                                    {selectedAppt.reason}
                                </div>
                            </div>

                            <div className="detail-group">
                                <span className="detail-label">Doctor's Feedback</span>
                                <div className="feedback-box">
                                    {selectedAppt.feedback ? (
                                        <div style={{ fontStyle: 'italic' }}>"{selectedAppt.feedback}"</div>
                                    ) : (
                                        <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                                            {selectedAppt.status === 'COMPLETED' ? 'No feedback recorded.' : 'Feedback pending...'}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Chat Section */}
                            <div className="detail-group" style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                                <span className="detail-label">Conversation</span>
                                <div style={{
                                    border: '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    height: '300px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    backgroundColor: '#f9fafb'
                                }}>
                                    <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        {chatLoading && messages.length === 0 ? <Loader /> : messages.length === 0 ? (
                                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' }}>No messages yet.</p>
                                        ) : (
                                            messages.map((msg) => {
                                                // Safe token decoding
                                                let currentUserEmail = null;
                                                try {
                                                    const token = localStorage.getItem('token');
                                                    if (token) {
                                                        currentUserEmail = JSON.parse(atob(token.split('.')[1])).sub;
                                                    }
                                                } catch (e) {
                                                    console.error("Error parsing token for chat", e);
                                                }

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
                                {selectedAppt.status === 'HEALED' && <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>This conversation is closed.</p>}
                            </div>

                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: '2rem', display: 'flex', gap: '1rem' }}>
                            {(selectedAppt.status === 'PENDING_ASSIGNMENT' || selectedAppt.status === 'PENDING_CONFIRMATION') && (
                                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => openEditModal(selectedAppt)}>
                                    Modify Appointment
                                </button>
                            )}
                            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setSelectedAppt(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal (re-used existing logic but slightly styled) */}
            {editMode && (
                <div className="drawer-overlay" style={{ alignItems: 'center', justifyContent: 'center' }}>
                    <div className="card" style={{ width: '500px', backgroundColor: 'white', padding: '2rem', animation: 'fadeIn 0.2s' }}>
                        <h3>Edit Appointment</h3>
                        <form onSubmit={handleEditSubmit}>
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Date & Time</label>
                                <input
                                    type="datetime-local"
                                    name="appointmentTime"
                                    className="input-field"
                                    value={editFormData.appointmentTime ? new Date(editFormData.appointmentTime).toISOString().slice(0, 16) : ''}
                                    onChange={handleEditChange}
                                    required
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Symptoms / Reason</label>
                                <textarea
                                    name="reason"
                                    className="input-field"
                                    rows="4"
                                    value={editFormData.reason}
                                    onChange={handleEditChange}
                                    required
                                ></textarea>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                                <button type="button" className="btn btn-outline" onClick={() => setEditMode(false)}>Cancel</button>
                                <button type="submit" className="btn btn-primary">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyAppointments;
