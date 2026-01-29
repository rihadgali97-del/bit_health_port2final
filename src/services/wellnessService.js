import api from './api';

const wellnessService = {
  getEvents: async () => {
    const response = await api.get('/wellness');
    return response.data;
  },
  getAllEvents: async (page = 0, size = 10) => {
    const response = await api.get(`/wellness?page=${page}&size=${size}`);
    return response.data;
  },
  bookEvent: async (id) => {
    const response = await api.post(`/wellness/${id}/book`);
    return response.data;
  },
};

export default wellnessService;
