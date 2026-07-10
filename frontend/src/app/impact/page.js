'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart, MapPin, Award, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { beneficiaryApi } from '@/services/beneficiaryApi';
import styles from './page.module.css';

export default function ImpactPage() {
  const [activeTab, setActiveTab] = useState('schoolMeals');
  const [dbStats, setDbStats] = useState({
    projectsSupported: 24,
    beneficiariesHelped: 18505,
    familiesSupported: 4202,
    childrenEducated: 620,
    patientsTreated: 950,
    mealsServed: 35100,
    treesPlanted: 2400,
    animalsRescued: 430,
    scholarshipsGiven: 120,
    womenEmpowered: 85
  });

  useEffect(() => {
    beneficiaryApi.fetchStats()
      .then(data => {
        if (data) setDbStats(data);
      })
      .catch(err => console.warn('Could not load dynamic beneficiary stats:', err));
  }, []);

  // Cause-wise food donation transformation percentages
  const causes = [
    { name: 'School Mid-Day Meals', percent: 41.9, color: '#F59E0B' }, // Golden Amber (Accent)
    { name: 'Slum Feeding & Community Kitchens', percent: 20.0, color: '#3B82F6' },
    { name: 'Old Age Shelter Groceries', percent: 19.7, color: '#16A34A' }, // Emerald Green (Secondary)
    { name: 'Emergency Disaster Food Relief', percent: 14.2, color: '#EC4899' },
    { name: 'Malnutrition Recovery Care', percent: 3.0, color: '#8B5CF6' }
  ];

  // State-wise regional impact table data (Food Donation themed)
  const regionalData = [
    { state: 'Maharashtra', count: '63,248', highlight: 'High density school lunch and community kitchen projects' },
    { state: 'Uttarakhand', count: '30,124', highlight: 'Disaster response dry food kits distributed to mountain villages' },
    { state: 'Telangana', count: '22,045', highlight: 'Weekly community lunch feeding and dry rations for orphans' },
    { state: 'Karnataka', count: '18,901', highlight: 'Shelter grocery stockpiles and daily hot dinners served' },
    { state: 'Tamil Nadu & Kerala', count: '16,710', highlight: 'Migrant worker hot meal distributions and baby milk kits' }
  ];

  // Interactive tab detailed content (Food Donation themed)
  // Interactive tab detailed content (Food Donation themed)
  const tabContent = {
    schoolMeals: {
      title: 'Nutritious Mid-Day School Meals',
      text: 'Thanks to your monthly contributions, children are returning to school classrooms. Providing hot, freshly cooked meals has proven to boost both school attendance and nutritional index.',
      image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'Children Fed', val: dbStats.childrenEducated.toLocaleString('en-IN') },
        { label: 'Active Programs', val: dbStats.projectsSupported.toString() },
        { label: 'Meals Served', val: dbStats.mealsServed.toLocaleString('en-IN') },
        { label: 'Trees Planted', val: dbStats.treesPlanted.toLocaleString('en-IN') }
      ]
    },
    communityKitchens: {
      title: 'Community Kitchens & Slum Feeding',
      text: 'Our network of mobile vans and base kitchens prepare daily hot dinners for homeless people, daily wage earners, and manual laborers who struggle to afford basic nutrition.',
      image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'Beneficiaries Helped', val: dbStats.beneficiariesHelped.toLocaleString('en-IN') },
        { label: 'Hot Meals Served', val: dbStats.mealsServed.toLocaleString('en-IN') },
        { label: 'Animals Rescued', val: dbStats.animalsRescued.toLocaleString('en-IN') },
        { label: 'Trees Planted', val: dbStats.treesPlanted.toLocaleString('en-IN') }
      ]
    },
    elderRations: {
      title: 'Dry Grocery Kits for Elderly Widows',
      text: 'Many abandoned senior citizens lack cooking abilities or income. We distribute custom monthly grain sacks containing rice, whole wheat, pulses, oil, spices, and tea leaves.',
      image: 'https://images.unsplash.com/photo-1534080391025-347b4c98a0f7?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'Seniors Supported', val: dbStats.familiesSupported.toLocaleString('en-IN') },
        { label: 'Scholarships Given', val: dbStats.scholarshipsGiven.toLocaleString('en-IN') },
        { label: 'Women Empowered', val: dbStats.womenEmpowered.toLocaleString('en-IN') },
        { label: 'Active Programs', val: dbStats.projectsSupported.toString() }
      ]
    },
    foodRelief: {
      title: 'Disaster Food Packing & Relief Response',
      text: 'During floods, landslides, or cyclones, normal kitchens collapse. We deliver ready-to-eat packets, survival snacks, and potable water cans directly to the disaster centers.',
      image: 'https://images.unsplash.com/photo-1489659639091-8b687bc4386e?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'Patients Treated', val: dbStats.patientsTreated.toLocaleString('en-IN') },
        { label: 'Beneficiaries Helped', val: dbStats.beneficiariesHelped.toLocaleString('en-IN') },
        { label: 'Families Supported', val: dbStats.familiesSupported.toLocaleString('en-IN') },
        { label: 'Meals Served', val: dbStats.mealsServed.toLocaleString('en-IN') }
      ]
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className={styles.impactHero}>
        <div className="container">
          <span className={styles.heroSubtitle}>Mid-Year Report 2025-2026</span>
          <h1 className={styles.heroTitle}>Our Collective Giving Footprint</h1>
          <div style={{ margin: '32px 0' }}>
            <span className={styles.livesCount}>{dbStats.beneficiariesHelped.toLocaleString('en-IN')}</span>
            <span className={styles.metricSubtitle}>Beneficiaries supported across India thanks to your donations</span>
          </div>
          <Link href="/">
            <Button variant="secondary" style={{ backgroundColor: 'var(--white)', color: 'var(--primary)', border: 'none' }}>
              <ArrowLeft size={16} /> Back to Fundraisers
            </Button>
          </Link>
        </div>
      </section>

      {/* Main Impact Statistics Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.splitSection}>
            {/* Left: Cause distribution percentages */}
            <div className={styles.distributionCard}>
              <h2 className={styles.sectionHeading}>
                <TrendingUp size={20} color="var(--primary)" /> Transformation by Cause
              </h2>
              <p style={{ color: 'var(--dark-light)', fontSize: '0.95rem', marginBottom: '32px' }}>
                Your donations are split dynamically based on emergency requests and targeted donor preferences.
              </p>
              
              {causes.map((c, i) => (
                <div key={i} className={styles.causeBarGroup}>
                  <div className={styles.causeBarMeta}>
                    <span>{c.name}</span>
                    <span className={styles.highlightText}>{c.percent}%</span>
                  </div>
                  <div className={styles.causeBarOuter}>
                    <div 
                      className={styles.causeBarInner} 
                      style={{ width: `${c.percent}%`, backgroundColor: c.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Regional impact table */}
            <div className={styles.tableCard}>
              <h2 className={styles.sectionHeading}>
                <MapPin size={20} color="var(--primary)" /> Impact across States
              </h2>
              <p style={{ color: 'var(--dark-light)', fontSize: '0.95rem', marginBottom: '24px' }}>
                State-wise breakdown of lives supported:
              </p>
              <div className={styles.tableWrapper}>
                <table className={styles.stateTable}>
                  <thead>
                    <tr>
                      <th>State</th>
                      <th>Lives Aided</th>
                    </tr>
                  </thead>
                  <tbody>
                    {regionalData.map((data, idx) => (
                      <tr key={idx}>
                        <td>
                          <strong>{data.state}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginTop: '2px' }}>
                            {data.highlight}
                          </div>
                        </td>
                        <td className={styles.highlightText}>{data.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outcome Tabs Section */}
      <section className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '8px' }}>Transformational Outcomes</h2>
          <p className="section-subtitle">Select a cause below to view exact outcome numbers achieved in this reporting period.</p>

          {/* Tab buttons (Food Donation themed) */}
          <div className={styles.tabsContainer}>
            <button 
              className={`${styles.tabButton} ${activeTab === 'schoolMeals' ? styles.tabButtonActive : ''}`}
              onClick={() => setActiveTab('schoolMeals')}
            >
              School Mid-Day Meals
            </button>
            <button 
              className={`${styles.tabButton} ${activeTab === 'communityKitchens' ? styles.tabButtonActive : ''}`}
              onClick={() => setActiveTab('communityKitchens')}
            >
              Slum Feeding & Kitchens
            </button>
            <button 
              className={`${styles.tabButton} ${activeTab === 'elderRations' ? styles.tabButtonActive : ''}`}
              onClick={() => setActiveTab('elderRations')}
            >
              Elderly Dry Rations
            </button>
            <button 
              className={`${styles.tabButton} ${activeTab === 'foodRelief' ? styles.tabButtonActive : ''}`}
              onClick={() => setActiveTab('foodRelief')}
            >
              Disaster Food Relief
            </button>
          </div>

          {/* Active Tab Card Content */}
          <div className={styles.outcomeCard}>
            <div>
              <img 
                src={tabContent[activeTab].image} 
                alt={tabContent[activeTab].title}
                className={styles.outcomeImage}
              />
            </div>
            <div>
              <h3 className={styles.outcomeTitle}>{tabContent[activeTab].title}</h3>
              <p style={{ color: 'var(--dark-light)', lineHeight: '1.6', marginBottom: '24px', fontSize: '1rem' }}>
                {tabContent[activeTab].text}
              </p>
              
              <div className={styles.outcomeGrid}>
                {tabContent[activeTab].stats.map((st, i) => (
                  <div key={i} className={styles.outcomeStat}>
                    <span className={styles.outcomeNumber}>{st.val}</span>
                    <span className={styles.outcomeLabel}>{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Action CTA Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', maxWidth: '600px' }}>
          <Award size={48} color="var(--primary)" style={{ marginBottom: '16px' }} />
          <h2 style={{ fontSize: '1.8rem', marginBottom: '12px' }}>Your Giving is Changing India</h2>
          <p style={{ color: 'var(--dark-light)', marginBottom: '32px', lineHeight: '1.5' }}>
            We audit partner kitchens, perform random quality inspections on grain stockpiles, and verify every rupee spent. Start sponsoring dry grains or daily hot meals today.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <Link href="/#fundraisers">
              <Button variant="primary" size="lg">
                View Active Fundraisers <Heart size={16} fill="currentColor" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
