import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import { AuthContext } from './AuthContextType';
import { setupInterceptors } from '../services/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      // 1. Setup logout interceptor
      setupInterceptors(logout);

      // 2. Check if token is valid
      if (authService.isTokenValid()) {
        try {
          const user = await authService.fetchCurrentUser();
          if (user && user.enabled) {
            setUser(user);
          } else {
            // Not enabled or user fetch failed
            authService.logout();
            setUser(null);
            if (user && !user.enabled) {
              // Ideally show toast here, but we can rely on Login page to show it if they try again
              alert("Account pending approval. Please contact administrator.");
            }
          }
        } catch (err) {
          authService.logout();
          setUser(null);
        }
      } else {
        // If invalid, clear it
        authService.logout();
        setUser(null);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    const user = await authService.login(credentials);
    setUser(user);
    return user;
  };

  const register = async (userData) => {
    return await authService.register(userData);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    setUser,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
