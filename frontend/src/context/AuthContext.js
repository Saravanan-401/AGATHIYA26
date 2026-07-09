'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load users and current session from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedUsers = localStorage.getItem('agathiya_users');
      const storedCurrentUser = localStorage.getItem('agathiya_current_user');
      
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers));
      } else {
        // Initialize with a mock user for testing if none exists
        const defaultUsers = [
          {
            name: "Saravanan P",
            email: "saravanan@example.com",
            password: "password123",
            phone: "9876543210",
            donations: [
              {
                id: "don_mock_1",
                payment_id: "pay_PF3oK9xZ1LqJt8",
                order_id: "order_PF3nS8dK2MsLp4",
                amount: 1500,
                campaignTitle: "Feed a Hungry Child Today",
                campaignId: "food_children_01",
                date: "2026-06-25T10:30:00.000Z"
              },
              {
                id: "don_mock_2",
                payment_id: "pay_PF7yU2wX9PqLt5",
                order_id: "order_PF7xV4mR3TsKp9",
                amount: 3000,
                campaignTitle: "Support Slum Community Kitchens",
                campaignId: "food_kitchen_02",
                date: "2026-06-28T14:45:00.000Z"
              }
            ]
          }
        ];
        localStorage.setItem('agathiya_users', JSON.stringify(defaultUsers));
        setUsers(defaultUsers);
      }

      if (storedCurrentUser) {
        setCurrentUser(JSON.parse(storedCurrentUser));
      }
      setLoading(false);
    }
  }, []);

  const signup = (name, email, password, phone = '') => {
    // Check if user exists
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, error: 'Email already registered.' };
    }

    const newUser = {
      name,
      email,
      password, // In a real app, hash this
      phone,
      donations: []
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('agathiya_users', JSON.stringify(updatedUsers));
    
    // Auto log in after sign up
    setCurrentUser(newUser);
    localStorage.setItem('agathiya_current_user', JSON.stringify(newUser));

    // Sync to admin server in background
    fetch('http://localhost:5000/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'user',
        data: { name, email, phone }
      })
    }).catch(err => console.warn('Sync failed:', err));

    return { success: true };
  };

  const login = (email, password) => {
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      return { success: false, error: 'Invalid email or password.' };
    }

    setCurrentUser(user);
    localStorage.setItem('agathiya_current_user', JSON.stringify(user));
    return { success: true };
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('agathiya_current_user');
  };

  const addDonation = (donation) => {
    if (!currentUser) return;

    // Create donation record
    const newDonation = {
      id: `don_${Date.now()}`,
      payment_id: donation.payment_id,
      order_id: donation.order_id,
      amount: parseFloat(donation.amount),
      campaignTitle: donation.campaignTitle,
      campaignId: donation.campaignId,
      date: new Date().toISOString()
    };

    // Update currentUser donations
    const updatedUser = {
      ...currentUser,
      donations: [newDonation, ...(currentUser.donations || [])]
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('agathiya_current_user', JSON.stringify(updatedUser));

    // Update users array
    const updatedUsers = users.map(u => 
      u.email.toLowerCase() === currentUser.email.toLowerCase() ? updatedUser : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('agathiya_users', JSON.stringify(updatedUsers));

    // Sync to admin server in background
    fetch('http://localhost:5000/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'donation',
        data: {
          payment_id: donation.payment_id,
          order_id: donation.order_id,
          amount: parseFloat(donation.amount),
          campaignTitle: donation.campaignTitle,
          campaignId: donation.campaignId,
          email: currentUser.email,
          donorName: currentUser.name
        }
      })
    }).catch(err => console.warn('Sync failed:', err));
  };

  const updateProfile = (name, phone) => {
    if (!currentUser) return { success: false, error: 'Not logged in' };

    const updatedUser = {
      ...currentUser,
      name,
      phone
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('agathiya_current_user', JSON.stringify(updatedUser));

    const updatedUsers = users.map(u => 
      u.email.toLowerCase() === currentUser.email.toLowerCase() ? updatedUser : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('agathiya_users', JSON.stringify(updatedUsers));

    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout, addDonation, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
