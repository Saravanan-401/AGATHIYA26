'use client';

import React, { useState, useRef } from 'react';
import { X, Mail, Lock, User, Phone, Key, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import styles from './AuthModal.module.css';

export default function AuthModal({ isOpen, onClose }) {
  const { login, register, verifyRegisterOtp, forgotPassword, resetPassword } = useAuth();
  
  // VIEWS: 'LOGIN', 'REGISTER', 'VERIFY_OTP', 'FORGOT_PASSWORD', 'RESET_OTP', 'NEW_PASSWORD'
  const [view, setView] = useState('LOGIN');
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Feedback states
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // OTP split input logic
  const otpRefs = useRef([]);

  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;
    
    // Ensure otp is a string of length 6
    const currentOtp = (otp || '').padEnd(6, ' ').split('');
    currentOtp[index] = value || ' ';
    const newOtp = currentOtp.join('').trim();
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5 && otpRefs.current[index + 1]) {
      otpRefs.current[index + 1].focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && (!otp[index] || otp[index] === ' ') && index > 0 && otpRefs.current[index - 1]) {
      otpRefs.current[index - 1].focus();
    }
  };

  if (!isOpen) return null;

  const handleClose = () => {
    setView('LOGIN');
    setName('');
    setEmail('');
    setPassword('');
    setPhone('');
    setOtp('');
    setNewPassword('');
    setError('');
    setSuccess('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (view === 'LOGIN') {
        if (!email || !password) {
          setError('Please fill in all required fields.');
          setLoading(false); return;
        }
        const res = await login(email, password);
        if (res.success) {
          setSuccess('Logged in successfully!');
          setTimeout(handleClose, 1000);
        } else {
          setError(res.error || 'Invalid credentials');
          if (res.notVerified) {
            // Need to verify
            const sendRes = await register(name || 'User', email, phone || '0000000000', password);
            setView('VERIFY_OTP');
          }
        }
      } 
      
      else if (view === 'REGISTER') {
        if (!name || !email || !password || !phone) {
          setError('Please fill in all required fields.');
          setLoading(false); return;
        }
        const res = await register(name, email, phone, password);
        if (res.success) {
          setSuccess('OTP sent to your email!');
          setTimeout(() => {
            setSuccess('');
            setView('VERIFY_OTP');
          }, 1500);
        } else {
          setError(res.error || 'Registration failed');
        }
      }

      else if (view === 'VERIFY_OTP') {
        if (!otp) {
          setError('Please enter the OTP.');
          setLoading(false); return;
        }
        const res = await verifyRegisterOtp(email, otp);
        if (res.success) {
          setSuccess('Email verified! Logged in successfully.');
          setTimeout(handleClose, 1000);
        } else {
          setError(res.error || 'Invalid OTP');
        }
      }

      else if (view === 'FORGOT_PASSWORD') {
        if (!email) {
          setError('Please enter your email.');
          setLoading(false); return;
        }
        const res = await forgotPassword(email);
        if (res.success) {
          setSuccess('OTP sent to your email for password reset.');
          setTimeout(() => {
            setSuccess('');
            setView('RESET_OTP');
          }, 1500);
        } else {
          setError(res.error || 'Failed to send reset email');
        }
      }

      else if (view === 'RESET_OTP') {
        if (!otp) {
          setError('Please enter the OTP.');
          setLoading(false); return;
        }
        // Instead of verifying immediately, we just proceed to ask for new password
        // We will verify the OTP along with the new password in the final step.
        setView('NEW_PASSWORD');
      }

      else if (view === 'NEW_PASSWORD') {
        if (!newPassword || newPassword.length < 6) {
          setError('Password must be at least 6 characters.');
          setLoading(false); return;
        }
        const res = await resetPassword(email, otp, newPassword);
        if (res.success) {
          setSuccess('Password reset successfully!');
          setTimeout(() => {
            setSuccess('');
            setPassword('');
            setView('LOGIN');
          }, 1500);
        } else {
          setError(res.error || 'Failed to reset password');
        }
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={handleClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {(view === 'LOGIN' || view === 'REGISTER') && (
          <div className={styles.tabs}>
            <button 
              type="button" 
              className={`${styles.tab} ${view === 'LOGIN' ? styles.activeTab : ''}`}
              onClick={() => { setView('LOGIN'); setError(''); setSuccess(''); }}
            >
              Log In
            </button>
            <button 
              type="button" 
              className={`${styles.tab} ${view === 'REGISTER' ? styles.activeTab : ''}`}
              onClick={() => { setView('REGISTER'); setError(''); setSuccess(''); }}
            >
              Sign Up
            </button>
          </div>
        )}

        <div className={styles.content}>
          <div className={styles.header}>
            <h2 className={styles.title}>
              {view === 'LOGIN' ? 'Welcome Back' : 
               view === 'REGISTER' ? 'Create an Account' : 
               view === 'VERIFY_OTP' ? 'Verify Your Email' :
               view === 'FORGOT_PASSWORD' ? 'Reset Password' :
               view === 'RESET_OTP' ? 'Enter Reset Code' :
               'Create New Password'}
            </h2>
            <p className={styles.subtitle}>
              {view === 'LOGIN' ? 'Log in to manage your donations and receipts.' : 
               view === 'REGISTER' ? 'Join us to make a difference.' : 
               view === 'VERIFY_OTP' ? `We sent a 6-digit code to ${email}` :
               view === 'FORGOT_PASSWORD' ? 'Enter your email to receive a reset code.' :
               view === 'RESET_OTP' ? `We sent a reset code to ${email}` :
               'Enter your new password below.'}
            </p>
          </div>

          {error && <div className={styles.errorAlert}>{error}</div>}
          {success && <div className={styles.successAlert}>{success}</div>}

          <form onSubmit={handleSubmit} className={styles.form}>
            {view === 'LOGIN' && (
              <>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <Mail className={styles.inputIcon} size={18} />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <Lock className={styles.inputIcon} size={18} />
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="Password" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)}
                      className={styles.input}
                    />
                    <button type="button" className={styles.passwordToggleBtn} onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', marginTop: '-6px', marginBottom: '8px' }}>
                  <button 
                    type="button" 
                    className={styles.forgotBtn} 
                    onClick={() => { setView('FORGOT_PASSWORD'); setError(''); setSuccess(''); }}
                    style={{ background: 'none', border: 'none', color: 'var(--brand)', cursor: 'pointer', fontSize: '0.9rem' }}
                  >
                    Forgot Password?
                  </button>
                </div>
              </>
            )}

            {view === 'REGISTER' && (
              <>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <User className={styles.inputIcon} size={18} />
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      value={name} 
                      onChange={(e) => setName(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <Mail className={styles.inputIcon} size={18} />
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      value={email} 
                      onChange={(e) => setEmail(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <Phone className={styles.inputIcon} size={18} />
                    <input 
                      type="tel" 
                      placeholder="Phone Number" 
                      value={phone} 
                      onChange={(e) => setPhone(e.target.value)}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <div className={styles.inputWrapper}>
                    <Lock className={styles.inputIcon} size={18} />
                    <input 
                      type={showPassword ? "text" : "password"}
                      placeholder="Password" 
                      value={password} 
                      onChange={(e) => setPassword(e.target.value)}
                      className={styles.input}
                    />
                    <button type="button" className={styles.passwordToggleBtn} onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </>
            )}

            {(view === 'VERIFY_OTP' || view === 'RESET_OTP') && (
              <div className={styles.inputGroup}>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '10px' }}>
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <input
                      key={index}
                      ref={el => otpRefs.current[index] = el}
                      type="text"
                      maxLength={1}
                      value={otp[index] && otp[index] !== ' ' ? otp[index] : ''}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      style={{
                        width: '45px',
                        height: '50px',
                        fontSize: '1.5rem',
                        textAlign: 'center',
                        borderRadius: '8px',
                        border: '1px solid var(--border)',
                        backgroundColor: '#f8fafc',
                        color: 'var(--text-dark)',
                        fontWeight: 'bold',
                        outlineColor: 'var(--brand)'
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {view === 'FORGOT_PASSWORD' && (
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Mail className={styles.inputIcon} size={18} />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>
            )}

            {view === 'NEW_PASSWORD' && (
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock className={styles.inputIcon} size={18} />
                  <input 
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password" 
                    value={newPassword} 
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={styles.input}
                  />
                  <button type="button" className={styles.passwordToggleBtn} onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            )}

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? 'Processing...' : 
               view === 'LOGIN' ? 'Log In' :
               view === 'REGISTER' ? 'Sign Up' :
               view === 'VERIFY_OTP' || view === 'RESET_OTP' ? 'Verify Code' :
               view === 'FORGOT_PASSWORD' ? 'Send Reset Code' :
               view === 'NEW_PASSWORD' ? 'Update Password' :
               'Submit'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
