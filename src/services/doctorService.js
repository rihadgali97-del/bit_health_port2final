import api from './api';

const doctorService = {
  getDoctors: async () => {
    const response = await api.get('/doctors');
    return response.data;
  },
  getDoctorById: async (id) => {
    const response = await api.get(`/doctors/${id}`);
    return response.data;
  },
  getAppointments: async () => {
    // Current doctor's appointments
    const response = await api.get('/appointments');
    // Unwrap ApiResponse and Page
    const data = response.data.data || response.data;
    return data.content || data;
  },
  getPatients: async () => {
    const response = await api.get('/doctors/patients');
    const data = response.data.data || response.data;
    return data;
  },
  // Medical Records
  getStudentRecords: async (studentId) => {
    const response = await api.get(`/medical-records/student/${studentId}`);
    const data = response.data.data || response.data;
    return data.content || data;
  },
  createMedicalRecord: async (recordData) => {
    const response = await api.post('/medical-records', recordData);
    return response.data;
  }
};

export default doctorService;
