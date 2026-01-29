import React, { useState, useEffect } from 'react';
import appointmentService from '../../services/appointmentService';
import adminService from '../../services/adminService';
import Loader from '../../components/ui/Loader';
import { Calendar, User, Stethoscope, CheckCircle } from 'lucide-react';

const AssignAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [assigning, setAssigning] = useState(null); // id of appointment being assigned
    const [selectedDoctor, setSelectedDoctor] = useState({});

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [appData, docData] = await Promise.all([
                appointmentService.getPendingAssignments(),
                adminService.getAllDoctors()
            ]);
            setAppointments(appData.data?.content || appData.content || []);
            setDoctors(docData.data || docData || []);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            alert("Failed to load appointments: " + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    const handleAssign = async (appointmentId) => {
        const doctorId = selectedDoctor[appointmentId];
        if (!doctorId) return;

        try {
            await appointmentService.assignDoctor(appointmentId, doctorId);
            setAppointments(appointments.filter(a => a.id !== appointmentId));
//             alert("Doctor assigned successfully");
        } catch (error) {
            console.error("Assignment failed:", error);
            const msg = error.response?.data?.message || "Failed to assign doctor";
            alert(msg);
        }
    };

    const handleDoctorChange = (appointmentId, doctorId) => {
        setSelectedDoctor({
            ...selectedDoctor,
            [appointmentId]: doctorId
        });
    };

    if (loading) return <Loader />;

    return (
        <div className="container" style={{ padding: '2rem 0' }}>
            <h1>Pending Assignments</h1>
            <p>Assign specialists to student appointment requests.</p>

            {appointments.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem', marginTop: '2rem' }}>
                    <CheckCircle size={48} color="var(--success-color)" style={{ marginBottom: '1rem' }} />
                    <h3>All caught up!</h3>
                    <p>No pending appointment assignments.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1.5rem', marginTop: '2rem' }}>
                    {appointments.map(app => (
                        <div key={app.id} className="card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
                            <div>
                                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <User size={20} color="var(--primary-color)" /> {app.studentName}
                                </h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Calendar size={16} /> {new Date(app.appointmentTime).toLocaleString()}
                                </p>
                                <div style={{ padding: '1rem', backgroundColor: 'var(--background-color)', borderRadius: '8px', fontSize: '0.9rem' }}>
                                    <strong>Symptoms:</strong> {app.reason}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Assign Specialist Doctor</label>
                                <select
                                    className="form-control"
                                    value={selectedDoctor[app.id] || ""}
                                    onChange={(e) => handleDoctorChange(app.id, e.target.value)}
                                >
                                    <option value="">-- Select Specialist --</option>
                                    {doctors.map(doc => (
                                        <option key={doc.id} value={doc.id}>
                                            Dr. {doc.firstName} {doc.lastName} ({doc.specialization})
                                        </option>
                                    ))}
                                </select>
                                <button
                                    className="btn btn-primary"
                                    onClick={() => handleAssign(app.id)}
                                    disabled={!selectedDoctor[app.id]}
                                >
                                    Assign Doctor
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AssignAppointments;
