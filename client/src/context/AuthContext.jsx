import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('kinetic_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('kinetic_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = async () => {
      if (token) {
        try {
          const res = await authService.getProfile();
          if (res.success && res.user) {
            setUser(res.user);
            localStorage.setItem('kinetic_user', JSON.stringify(res.user));
          }
        } catch (err) {
          console.error('[AuthContext Error]: Session verification failed', err);
          logoutUser();
        }
      }
      setLoading(false);
    };

    checkAuthStatus();
  }, [token]);

  const loginUser = (data) => {
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('kinetic_token', data.token);
    localStorage.setItem('kinetic_user', JSON.stringify(data.user));
  };

  const logoutUser = async () => {
    try {
      await authService.logout();
    } catch (err) {
      console.warn('Logout request failed or user already logged out');
    }
    setUser(null);
    setToken(null);
    localStorage.removeItem('kinetic_token');
    localStorage.removeItem('kinetic_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
