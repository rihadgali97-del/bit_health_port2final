import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

const Reports = () => {
  const { user } = useAuth();

  if (!user || user.role !== ROLES.ADMIN) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1>Reports</h1>
      <p>System analytics and reports.</p>
    </div>
  );
};

export default Reports;
