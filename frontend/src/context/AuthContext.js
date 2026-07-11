'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('agathiya_token');
      const storedUser = localStorage.getItem('agathiya_user');
      
      if (storedToken && storedUser) {
        setCurrentUser(JSON.parse(storedUser));
        // We could also verify the token with the backend here if needed
      }
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      if (response && response.token) {
        const user = response.user;
        setCurrentUser(user);
        localStorage.setItem('agathiya_token', response.token);
        localStorage.setItem('agathiya_user', JSON.stringify(user));
        return { success: true };
      }
    } catch (error) {
      if (error.response && error.response.data && error.response.data.notVerified) {
        return { success: false, error: error.response.data.error, notVerified: true };
      }
      return { success: false, error: error.response?.data?.error || 'Login failed' };
    }
  };

  const register = async (name, email, phone, password) => {
    try {
      const response = await api.post('/auth/signup', { name, email, phone, password });
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Registration failed' };
    }
  };

  const verifyRegisterOtp = async (email, otp) => {
    try {
      const response = await api.post('/auth/verify-register-otp', { email, otp });
      if (response && response.token) {
        const user = response.user;
        setCurrentUser(user);
        localStorage.setItem('agathiya_token', response.token);
        localStorage.setItem('agathiya_user', JSON.stringify(user));
        return { success: true };
      }
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'OTP verification failed' };
    }
  };

  const forgotPassword = async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to send OTP' };
    }
  };

  const resetPassword = async (email, otp, newPassword) => {
    try {
      const response = await api.post('/auth/reset-password', { email, otp, newPassword });
      return { success: true, message: response.message };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to reset password' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('agathiya_token');
    localStorage.removeItem('agathiya_user');
  };

  const syncDonation = async (donationDetails) => {
    if (!currentUser) return;
    try {
      // For future: update currentUser state if we fetch latest profile
    } catch (error) {
      console.error('Error syncing donation:', error);
    }
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      loading,
      isAuthModalOpen,
      openAuthModal,
      closeAuthModal,
      login,
      logout,
      register,
      verifyRegisterOtp,
      forgotPassword,
      resetPassword,
      syncDonation
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
