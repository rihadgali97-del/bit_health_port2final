import { jwtDecode } from 'jwt-decode';
import api from './api';

const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', {
      username: credentials.username,
      password: credentials.password
    });

    // Support potentially different response structures
    const data = response.data.data || response.data;
    const { token, role, forcePasswordChange } = data;

    if (token) {
      localStorage.setItem('token', token);

      const decoded = jwtDecode(token);
      // Prioritize role from response, fallback to token claims
      const userRole = role || decoded.role || decoded.roles?.[0] || decoded.authorities?.[0];
      const user = {
        ...decoded,
        role: userRole,
        forcePasswordChange: forcePasswordChange || decoded.forcePasswordChange
      };

      localStorage.setItem('user', JSON.stringify(user));

      return user;
    }
    return null;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (userStr) return JSON.parse(userStr);
    return null;
  },

  fetchCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      const user = response.data.data;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error) {
      return null;
    }
  },

  isTokenValid: () => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    try {
      const decoded = jwtDecode(token);
      // ...
      // Check if token is expired (exp is in seconds, Date.now() is ms)
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  },

  requestOtp: async () => {
    const response = await api.post('/auth/request-otp');
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.put('/auth/change-password', passwordData);
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  verifyOtp: async (email, otp) => {
    const response = await api.post('/auth/verify-otp', { email, otp });
    return response.data;
  },

  resetPassword: async (resetData) => {
    const response = await api.post('/auth/reset-password', resetData);
    return response.data;
  }
};

export default authService;
