'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  HeartHandshake, 
  Award, 
  Star, 
  Calendar, 
  ListTodo, 
  ArrowLeft, 
  UserCheck, 
  RefreshCw,
  Clock
} from 'lucide-react';
import Button from '@/components/ui/button';
import styles from './page.module.css';

export default function VolunteerDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeVolunteers: 0,
    newVolunteers: 0,
    volunteerHours: 0,
    eventsCompleted: 0,
    tasksPending: 0,
    volunteerRating: 5.0
  });

  const [volunteersList, setVolunteersList] = useState([]);

  useEffect(() => {
    let active = true;
    
    // Fetch stats
    fetch('http://localhost:5000/api/volunteer')
      .then(res => res.json())
      .then(data => {
        if (!active) return;
        setStats(data);
        setLoading(false);
      })
      .catch(err => {
        console.warn('Could not fetch volunteer stats from backend:', err);
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const floor = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floor) {
        stars.push(<Star key={i} size={18} fill="#fbbf24" stroke="#fbbf24" />);
      } else {
        stars.push(<Star key={i} size={18} stroke="#cbd5e1" />);
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <RefreshCw className={styles.spinner} size={28} />
        <span>Loading Live Volunteer Dashboard...</span>
      </div>
    );
  }

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.backLink}>
        <Link href="/volunteer">
          <ArrowLeft size={16} /> Back to Register Form
        </Link>
      </div>

      <div className={styles.header}>
        <div className={styles.iconWrapper}>
          <HeartHandshake size={36} />
        </div>
        <h1>Volunteer Community Hub</h1>
        <p>Real-time impact metrics and logged hours from our active network of local supporters.</p>
      </div>

      {/* Grid statistics tiles */}
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.cardHeader}>
            <UserCheck size={20} style={{ color: '#16a34a' }} />
            <span>Active Volunteers</span>
          </div>
          <div className={styles.cardValue}>{stats.activeVolunteers}</div>
          <div className={styles.cardSub}>+{stats.newVolunteers} joined this month</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.cardHeader}>
            <Clock size={20} style={{ color: '#f59e0b' }} />
            <span>Logged Hours</span>
          </div>
          <div className={styles.cardValue}>{stats.volunteerHours.toLocaleString()}</div>
          <div className={styles.cardSub}>Cumulative community service</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.cardHeader}>
            <Calendar size={20} style={{ color: '#2563eb' }} />
            <span>Events Completed</span>
          </div>
          <div className={styles.cardValue}>{stats.eventsCompleted}</div>
          <div className={styles.cardSub}>Rescue and feeding drives</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.cardHeader}>
            <ListTodo size={20} style={{ color: '#7c3aed' }} />
            <span>Pending Tasks</span>
          </div>
          <div className={styles.cardValue}>{stats.tasksPending}</div>
          <div className={styles.cardSub}>Coordinator duties open</div>
        </div>
      </div>

      {/* Star ratings details */}
      <div className={styles.detailsRow}>
        <div className={styles.detailsCard}>
          <h2>Volunteer Network Rating</h2>
          <div className={styles.ratingBox}>
            <div className={styles.ratingValue}>{stats.volunteerRating.toFixed(1)}</div>
            <div className={styles.starsWrapper}>
              {renderStars(stats.volunteerRating)}
            </div>
            <p>Based on satisfaction surveys collected from active volunteers during recent outreach campaigns.</p>
          </div>
        </div>

        <div className={styles.joinPromoCard}>
          <h2>Be a Part of Our Mission</h2>
          <p>Join hands with us. We conduct weekly fodder distributions, animal rescue operations, and orphanage teaching sessions.</p>
          <Link href="/volunteer" className={styles.ctaButton}>
            Join as a Volunteer
          </Link>
        </div>
      </div>
    </div>
  );
}
