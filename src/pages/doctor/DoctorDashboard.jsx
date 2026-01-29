import React, { useState, useEffect } from 'react';
import useAuth from '../../hooks/useAuth';
import doctorService from '../../services/doctorService';
import Loader from '../../components/ui/Loader';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    appointments: 0,
    patients: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointments, patients] = await Promise.all([
          doctorService.getAppointments(),
          doctorService.getPatients()
        ]);

        const activeAppointments = (appointments || []).filter(app =>
          ['PENDING_CONFIRMATION', 'CONFIRMED'].includes(app.status)
        );

        setStats({
          appointments: activeAppointments.length,
          patients: patients?.length || 0
        });
      } catch (error) {
        console.error("Error fetching doctor dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Doctor Dashboard</h1>
      <p>Welcome, Dr. {user?.name || 'Doctor'}</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <h3>Today's Appointments</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.appointments}</p>
          <p>Scheduled appointments</p>
        </div>
        <div className="card">
          <h3>My Patients</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.patients}</p>
          <p>Total patients assigned</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
