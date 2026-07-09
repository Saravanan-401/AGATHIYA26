'use client';

import React, { useState } from 'react';
import { X, Mail, Lock, User, Phone } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import styles from './auth-modal.module.css';

export default function AuthModal({ isOpen, onClose }) {
  const { login, signup } = useAuth();
  const [isLoginTab, setIsLoginTab] = useState(true);
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  
  // Feedback states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all required fields.');
      setLoading(false);
      return;
    }

    if (!isLoginTab && !name) {
      setError('Please provide your name.');
      setLoading(false);
      return;
    }

    // Process authentication
    setTimeout(() => {
      try {
        if (isLoginTab) {
          const res = login(email, password);
          if (res.success) {
            setSuccess('Logged in successfully!');
            setTimeout(() => {
              onClose();
              // Reset state
              setEmail('');
              setPassword('');
            }, 1000);
          } else {
            setError(res.error || 'Invalid credentials');
          }
        } else {
          const res = signup(name, email, password, phone);
          if (res.success) {
            setSuccess('Account created successfully! Logged in.');
            setTimeout(() => {
              onClose();
              // Reset state
              setName('');
              setEmail('');
              setPassword('');
              setPhone('');
            }, 1000);
          } else {
            setError(res.error || 'Failed to create account');
          }
        }
      } catch (err) {
        setError('An unexpected error occurred. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div className={styles.tabs}>
          <button 
            type="button" 
            className={`${styles.tab} ${isLoginTab ? styles.activeTab : ''}`}
            onClick={() => {
              setIsLoginTab(true);
              setError('');
              setSuccess('');
            }}
          >
            Sign In
          </button>
          <button 
            type="button" 
            className={`${styles.tab} ${!isLoginTab ? styles.activeTab : ''}`}
            onClick={() => {
              setIsLoginTab(false);
              setError('');
              setSuccess('');
            }}
          >
            Create Account
          </button>
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>
            {isLoginTab ? 'Welcome Back to Agathiya' : 'Join Agathiya Foundation'}
          </h3>
          <p className={styles.subtitle}>
            {isLoginTab ? 'Log in to track your donations and download tax receipts.' : 'Sign up to start supporting dairy cattle, children, and elderly missions.'}
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {error && <div className={styles.errorAlert}>{error}</div>}
            {success && <div className={styles.successAlert}>{success}</div>}

            {!isLoginTab && (
              <div className={styles.inputGroup}>
                <label className={styles.label}>Full Name *</label>
                <div className={styles.inputWrapper}>
                  <User size={16} className={styles.inputIcon} />
                  <input 
                    type="text" 
                    placeholder="Enter your full name" 
                    className={styles.input}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className={styles.inputGroup}>
              <label className={styles.label}>Email Address *</label>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {!isLoginTab && (
              <div className={styles.inputGroup}>
                <label className={styles.label}>Phone Number (Optional)</label>
                <div className={styles.inputWrapper}>
                  <Phone size={16} className={styles.inputIcon} />
                  <input 
                    type="tel" 
                    placeholder="10-digit mobile number" 
                    className={styles.input}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className={styles.inputGroup}>
              <label className={styles.label}>Password *</label>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn} 
              disabled={loading}
            >
              {loading ? 'Processing...' : (isLoginTab ? 'Sign In' : 'Sign Up')}
            </button>
          </form>

          {isLoginTab && (
            <div className={styles.footerNote}>
              <p>Demo Credentials: <strong>saravanan@example.com</strong> / <strong>password123</strong></p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
