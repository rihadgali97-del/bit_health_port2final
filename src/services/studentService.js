import api from './api';

const studentService = {
  getProfile: async () => {
    const response = await api.get('/student/profile');
    return response.data;
  },
  updateProfile: async (data) => {
    const response = await api.put('/student/profile', data);
    return response.data;
  },
  getAppointments: async () => {
    const response = await api.get('/appointments');
    return response.data;
  },
  getMedicalHistory: async () => {
    const response = await api.get('/medical-records');
    return response.data;
  },
  getWellnessEvents: async () => {
    const response = await api.get('/wellness');
    return response.data;
  },
};

export default studentService;
