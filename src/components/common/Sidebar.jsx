import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  User,
  LayoutDashboard,
  Calendar,
  FileText,
  Activity,
  Users,
  UserCog,
  ClipboardList,
  HeartPulse
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const styles = {
    sidebar: {
      width: '280px',
      backgroundColor: 'var(--surface-color)',
      borderRight: '1px solid var(--border-color)',
      height: 'calc(100vh - 70px)', // Subtract navbar height
      position: 'sticky',
      top: '70px',
      padding: '1.5rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem',
      overflowY: 'auto',
    },
    link: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.875rem 1rem',
      borderRadius: 'var(--radius-md)',
      color: 'var(--text-secondary)',
      textDecoration: 'none',
      transition: 'all 0.2s ease',
      fontWeight: '500',
      fontSize: '0.95rem',
    },
    activeLink: {
      backgroundColor: 'var(--primary-light)',
      color: 'var(--primary-color)',
      fontWeight: '600',
    },
    sectionTitle: {
      fontSize: '0.75rem',
      textTransform: 'uppercase',
      color: 'var(--text-tertiary)',
      fontWeight: '700',
      letterSpacing: '0.05em',
      margin: '1.5rem 0 0.5rem 1rem',
    }
  };

  const getLinks = () => {
    // Normalize role to ensure case-insensitive comparison
    const userRole = (user.role || '').toUpperCase();

    switch (userRole) {
      case 'STUDENT':
        return [
          { path: '/student/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/profile', label: 'My Profile', icon: <User size={20} /> },
          { path: '/student/book-appointment', label: 'Book Appointment', icon: <Calendar size={20} /> },
          { path: '/student/appointments', label: 'My Appointments', icon: <ClipboardList size={20} /> },
          { path: '/student/medical-history', label: 'Medical History', icon: <FileText size={20} /> },
          { path: '/student/wellness', label: 'Wellness Events', icon: <Activity size={20} /> },
        ];
      case 'DOCTOR':
        return [
          { path: '/doctor/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/profile', label: 'My Profile', icon: <User size={20} /> },
          { path: '/doctor/appointments', label: 'Appointments', icon: <Calendar size={20} /> },
          { path: '/doctor/patients', label: 'Patients', icon: <Users size={20} /> },
          { path: '/doctor/records', label: 'Medical Records', icon: <ClipboardList size={20} /> },
        ];
      case 'ADMIN':
        return [
          { path: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
          { path: '/profile', label: 'My Profile', icon: <User size={20} /> },
          { path: '/admin/users', label: 'Manage Users', icon: <UserCog size={20} /> },
          { path: '/admin/doctors', label: 'Manage Doctors', icon: <Users size={20} /> },
          { path: '/admin/wellness', label: 'Manage Wellness', icon: <HeartPulse size={20} /> },
          { path: '/admin/assign-appointments', label: 'Assign Appointments', icon: <Calendar size={20} /> },
          { path: '/admin/reports', label: 'Reports', icon: <FileText size={20} /> },
        ];
      default:
        return [];
    }
  };

  const links = getLinks();

  return (
    <aside style={styles.sidebar}>
      <div style={styles.sectionTitle}>Menu</div>
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            ...styles.link,
            ...(location.pathname === link.path ? styles.activeLink : {})
          }}
          className="sidebar-link"
        >
          {link.icon}
          {link.label}
        </Link>
      ))}

      <style>{`
        .sidebar-link:hover {
          background-color: var(--surface-hover);
          color: var(--text-primary);
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
