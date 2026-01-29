import api from './api';

const appointmentService = {
  bookAppointment: async (data) => {
    const response = await api.post('/appointments', data);
    return response.data;
  },
  updateAppointment: async (id, data) => {
    const response = await api.put(`/appointments/${id}`, data);
    return response.data;
  },
  getMyAppointments: async (page = 0, size = 10) => {
    const response = await api.get(`/appointments?page=${page}&size=${size}`);
    return response.data;
  },
  cancelAppointment: async (id) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
  },
  assignDoctor: async (id, doctorId) => {
    const response = await api.put(`/appointments/${id}/assign`, { doctorId });
    return response.data;
  },
  provideFeedback: async (id, feedback) => {
    const response = await api.put(`/appointments/${id}/feedback`, { feedback });
    return response.data;
  },
  getPendingAssignments: async (page = 0, size = 10) => {
    const response = await api.get(`/appointments/pending-assignment?page=${page}&size=${size}`);
    return response.data;
  },
  updateStatus: async (id, status) => {
    const response = await api.patch(`/appointments/${id}/status?status=${status}`);
    return response.data;
  },
  // Chat
  getMessages: async (appointmentId) => {
    const response = await api.get(`/chat/${appointmentId}`);
    return response.data;
  },
  sendMessage: async (appointmentId, content) => {
    const response = await api.post(`/chat/${appointmentId}`, { content });
    return response.data;
  }
};

export default appointmentService;
