import React, { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import adminService from '../../services/adminService';
import { ROLES } from '../../utils/constants';
import { Users, UserPlus, Calendar, Activity } from 'lucide-react';

const StatCard = ({ title, value, icon, color, loading }) => {
  const Icon = icon;
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <div style={{ 
        backgroundColor: `${color}20`, 
        padding: '1rem', 
        borderRadius: '50%',
        color: color 
      }}>
        <Icon size={24} />
      </div>
      <div>
        <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{title}</h3>
        <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--text-primary)' }}>
          {loading ? '...' : value}
        </p>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  // Option 1: Only tracking totalUsers for now as per backend limitation
  const [stats, setStats] = useState({
    totalUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('Current User:', user); // Debugging

    const fetchStats = async () => {
      try {
        const response = await adminService.getStats();
        // Assuming backend returns ApiResponse with data field containing the count
        // or just the count directly. Adjusting for "Option 1" (User Count only)
        const count = response.data || 0;
        setStats({
          totalUsers: typeof count === 'number' ? count : 0
        });
      } catch (error) {
        console.error('Failed to fetch admin stats:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user?.role === ROLES.ADMIN) {
      fetchStats();
    }
  }, [user]);

  // Extra security: Prevent unauthorized access even if route protection fails
  if (!user || user.role !== ROLES.ADMIN) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Admin Dashboard</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <StatCard 
          title="Total Users" 
          value={stats.totalUsers} 
          icon={Users} 
          color="#3b82f6" 
          loading={loading}
        />
        {/* 
        Temporarily removed other cards until backend supports full stats
        <StatCard 
          title="Medical Staff" 
          value={stats.totalDoctors} 
          icon={UserPlus} 
          color="#10b981" 
          loading={loading}
        />
        <StatCard 
          title="Appointments" 
          value={stats.totalAppointments} 
          icon={Calendar} 
          color="#f59e0b" 
          loading={loading}
        />
        <StatCard 
          title="Wellness Events" 
          value={stats.activeWellnessEvents} 
          icon={Activity} 
          color="#8b5cf6" 
          loading={loading}
        /> 
        */}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '2rem' }}>
        <div className="card">
          <h3>Quick Actions</h3>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/admin/doctors')}>Add Doctor</button>
            <button className="btn btn-outline" onClick={() => navigate('/admin/users')}>Manage Users</button>
          </div>
        </div>
        <div className="card">
          <h3>System Status</h3>
          <p style={{ marginTop: '1rem', color: 'var(--success-color)' }}>● All systems operational</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Last backup: Today, 04:00 AM</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
