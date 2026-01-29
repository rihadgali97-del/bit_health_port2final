import api from './api';

const adminService = {
  getUsers: async () => {
    const response = await api.get('/admin/users');
    return response.data;
  },
  getStats: async () => {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // Doctor Management
  getAllDoctors: async () => {
    const response = await api.get('/admin/doctors');
    return response.data;
  },
  createDoctor: async (doctorData) => {
    const response = await api.post('/admin/doctors', doctorData);
    return response.data;
  },
  deleteDoctor: async (id) => {
    const response = await api.delete(`/admin/doctors/${id}`);
    return response.data;
  },

  // Student Approval API
  // Note: These endpoints are assumed. Adjust if backend URLs differ.
  getPendingStudents: async () => {
    const response = await api.get('/admin/users?role=STUDENT&status=PENDING');
    // If backend returns all users, we might need to filter client-side:
    // return response.data.filter(u => u.role === 'STUDENT' && u.status === 'PENDING');
    return response.data;
  },

  approveUser: async (id) => {
    const response = await api.put(`/admin/users/${id}/approve`);
    return response.data;
  },

  rejectUser: async (id) => {
    const response = await api.delete(`/admin/users/${id}`); // Or a specific /reject endpoint
    return response.data;
  }
};

export default adminService;
