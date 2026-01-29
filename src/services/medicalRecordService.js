import api from './api';

const medicalRecordService = {
  getMyRecords: async () => {
    const response = await api.get('/medical-records/my');
    return response.data;
  },
  getPatientRecords: async (patientId) => {
    const response = await api.get(`/medical-records/patient/${patientId}`);
    return response.data;
  },
};

export default medicalRecordService;
