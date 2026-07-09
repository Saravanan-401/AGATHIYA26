'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { HeartHandshake, CheckCircle2, AlertCircle, ArrowLeft, Users, Mail, Phone, Award } from 'lucide-react';
import Button from '@/components/ui/button';
import styles from './page.module.css';

export default function VolunteerRegistrationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    skills: []
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const availableSkills = [
    'Animal Care & Feed Management',
    'Event Coordination & Volunteering',
    'Content Writing & Social Media',
    'Food Distribution Logistics',
    'Fundraising & Public Outreach',
    'IT support & Tech Assistance'
  ];

  // Mock active volunteers for the left side cards
  const mockVolunteers = [
    {
      name: 'Ramesh Kumar',
      role: 'Animal Rescue Coordinator',
      joined: 'Joined May 2025',
      quote: 'Helping abandoned animals brings deep fulfillment to my weekends.',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Priya Sharma',
      role: 'Outreach & Partnerships Specialist',
      joined: 'Joined Aug 2025',
      quote: 'Raising awareness for animal welfare has connected me with a compassionate team.',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
    },
    {
      name: 'Aniket Patel',
      role: 'Food Distribution Logistics Lead',
      joined: 'Joined Dec 2025',
      quote: 'Coordinating fodder logistics keeps our operations running smoothly daily.',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
    }
  ];

  const handleCheckboxChange = (skill) => {
    const updated = formData.skills.includes(skill)
      ? formData.skills.filter(s => s !== skill)
      : [...formData.skills, skill];
    setFormData({ ...formData, skills: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      
      const res = await fetch('http://localhost:5000/api/volunteer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
      } else {
        throw new Error(data.error || 'Registration failed');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Could not connect to backend server. Try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.backLink}>
        <Link href="/">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>

      <div className={styles.splitLayout}>
        {/* Left Side: Active Volunteers Showcase */}
        <div className={styles.leftPanel}>
          <div className={styles.leftHeader}>
            <Users size={32} className={styles.usersIcon} />
            <h2>Meet Our Dedicated Volunteers</h2>
            <p>Our volunteer network is the backbone of Agathiya. See some of our community members currently serving in the field:</p>
          </div>

          <div className={styles.volunteersList}>
            {mockVolunteers.map((vol, idx) => (
              <div key={idx} className={styles.volunteerCard}>
                <img 
                  src={vol.avatarUrl} 
                  alt={vol.name} 
                  className={styles.volunteerAvatar}
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(vol.name)}&background=16a34a&color=fff`;
                  }}
                />
                <div className={vol.volunteerInfo}>
                  <div className={styles.volName}>{vol.name}</div>
                  <div className={styles.volRole}>{vol.role}</div>
                  <div className={styles.volJoined}>{vol.joined}</div>
                  <div className={styles.volQuote}>"{vol.quote}"</div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.dashboardTeaser}>
            <Award size={20} />
            <span>Interested in viewing live volunteer hours and stats? Check out the <Link href="/volunteer/dashboard">Live Volunteer Hub</Link>.</span>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className={styles.rightPanel}>
          <div className={styles.card}>
            <div className={styles.header}>
              <div className={styles.iconWrapper}>
                <HeartHandshake size={32} />
              </div>
              <h1>Become a Volunteer</h1>
              <p>Fill in the form to register your interest, and our volunteer coordinator will contact you to assign coordinator shifts.</p>
            </div>

            {success ? (
              <div className={styles.successMessage}>
                <CheckCircle2 size={48} className={styles.successIcon} />
                <h2>Application Submitted!</h2>
                <p>Thank you for signing up. Your volunteer registration has been successfully saved in our database records.</p>
                <Link href="/" className={styles.homeBtn}>
                  Return to Website
                </Link>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                {error && (
                  <div className={styles.errorMessage}>
                    <AlertCircle size={18} />
                    <span>{error}</span>
                  </div>
                )}

                <div className={styles.formGroup}>
                  <label>Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter your name..." 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Mail ID (Email) *</label>
                  <input 
                    type="email" 
                    placeholder="you@example.com" 
                    value={formData.email} 
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Contact Number *</label>
                  <input 
                    type="tel" 
                    placeholder="Enter contact number..." 
                    value={formData.phone} 
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    required
                  />
                </div>

                <div className={styles.skillsGroup}>
                  <label>Skills / Interest Area *</label>
                  <div className={styles.skillsGrid}>
                    {availableSkills.map(skill => (
                      <label key={skill} className={styles.checkboxLabel}>
                        <input 
                          type="checkbox" 
                          checked={formData.skills.includes(skill)}
                          onChange={() => handleCheckboxChange(skill)}
                        />
                        <span>{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  disabled={submitting}
                  style={{ width: '100%', padding: '14px', marginTop: '10px' }}
                >
                  {submitting ? 'Submitting Application...' : 'Send Volunteer Request'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
