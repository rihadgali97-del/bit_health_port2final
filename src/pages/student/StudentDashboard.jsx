import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import appointmentService from '../../services/appointmentService';
import medicalRecordService from '../../services/medicalRecordService';
import wellnessService from '../../services/wellnessService';
import Loader from '../../components/ui/Loader';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appointments: 0,
    history: 0,
    events: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const results = await Promise.allSettled([
          appointmentService.getMyAppointments(),
          medicalRecordService.getMyRecords(),
          wellnessService.getAllEvents()
        ]);

        const getCount = (result) => {
          if (result.status === 'rejected') return 0;
          const data = result.value?.data || result.value;
          // Handle Page object (content + totalElements) or Array
          if (data?.totalElements !== undefined) return data.totalElements;
          if (Array.isArray(data?.content)) return data.content.length;
          if (Array.isArray(data)) return data.length;
          return 0;
        };

        setStats({
          appointments: getCount(results[0]),
          history: getCount(results[1]),
          events: getCount(results[2])
        });
      } catch (error) {
        console.error("Error fetching student dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Student Dashboard</h1>
      <p>Welcome, {user?.name || 'Student'}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <h3>Upcoming Appointments</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.appointments}</p>
          <p>Scheduled appointments</p>
        </div>
        <div className="card">
          <h3>Medical History</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.history}</p>
          <p>Past records available</p>
        </div>
        <div className="card">
          <h3>Wellness Events</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.events}</p>
          <p>Upcoming events</p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
