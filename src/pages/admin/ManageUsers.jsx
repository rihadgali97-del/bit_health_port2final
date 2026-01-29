import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Search, Filter, Loader } from 'lucide-react';
import adminService from '../../services/adminService';
import Alert from '../../components/ui/Alert';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, active

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminService.getUsers();
      // Adjust based on actual response structure: response.data is the list if ApiResponse wrapper is handled in service or api.js
      // My backend returns ApiResponse<List<UserDTO>>. 
      // api.js usually returns response, adminService.getUsers returns response.data (which is ApiResponse).
      // So response.data.data would be the list. 
      // Let's check adminService.getUsers again. It returns response.data.
      // So here 'response' is the ApiResponse object { success, message, data }.
      const userList = response.data || [];
      setUsers(userList);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleApprove = async (id) => {
    try {
      await adminService.approveUser(id);
      // Update local state
      setUsers(users.map(user => user.id === id ? { ...user, enabled: true } : user));
    } catch (err) {
      console.error('Error approving user:', err);
      setError('Failed to approve user');
    }
  };

  const filteredUsers = users.filter(user => {
    if (filter === 'pending') return !user.enabled;
    if (filter === 'active') return user.enabled;
    return true;
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
        <Loader className="spin" size={32} color="var(--primary-color)" />
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Manage Users</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`btn ${filter === 'pending' ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
        </div>
      </div>

      {error && <Alert type="error" message={error} />}

      <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--background-secondary)', textAlign: 'left' }}>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>Name</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>Email</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>Role</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>Status</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No users found
                  </td>
                </tr>
              ) : (
                filteredUsers.map(user => (
                  <tr key={user.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem' }}>
                      <div>{user.firstName} {user.lastName}</div>
                      {user.studentId && <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>ID: {user.studentId}</div>}
                    </td>
                    <td style={{ padding: '1rem' }}>{user.email}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: '9999px',
                        fontSize: '0.85rem',
                        backgroundColor: 'var(--background-color)',
                        border: '1px solid var(--border-color)'
                      }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {user.enabled ? (
                        <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <CheckCircle size={16} /> Active
                        </span>
                      ) : (
                        <span style={{ color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Loader size={16} /> Pending
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {!user.enabled && (
                        <button
                          className="btn btn-primary"
                          style={{ padding: '0.25rem 0.75rem', fontSize: '0.85rem' }}
                          onClick={() => handleApprove(user.id)}
                        >
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;
