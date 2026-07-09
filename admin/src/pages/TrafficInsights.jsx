import React, { useState, useEffect } from 'react';
import { Eye, Save, Compass, Globe, RefreshCw } from 'lucide-react';
import { API_BASE_URL } from '../config/constants';

export default function TrafficInsights({ showToast }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    visitorsToday: 0,
    uniqueVisitors: 0,
    returningVisitors: 0,
    bounceRate: 0,
    sessionDuration: 0,
    organic: 0,
    googleAds: 0,
    facebook: 0,
    instagram: 0,
    whatsapp: 0,
    linkedin: 0,
    direct: 0,
    email: 0
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/traffic`);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error(e);
      showToast('Error loading traffic insights.', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleFieldChange = (field, value) => {
    setStats({ ...stats, [field]: Number(value) });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${API_BASE_URL}/traffic`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stats)
      });
      if (res.ok) {
        showToast('Traffic and analytics logs successfully updated!', false);
        fetchStats();
      } else {
        throw new Error('Save failed');
      }
    } catch (e) {
      console.error(e);
      showToast('Failed to save traffic insights.', true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <RefreshCw className="animate-spin" size={24} style={{ color: 'var(--accent)' }} />
        <span style={{ marginLeft: '12px', color: 'var(--text-gray)' }}>Loading traffic logs...</span>
      </div>
    );
  }

  const referralSources = [
    { key: 'organic', label: 'Organic Search' },
    { key: 'googleAds', label: 'Google Ads' },
    { key: 'facebook', label: 'Facebook Social' },
    { key: 'instagram', label: 'Instagram Social' },
    { key: 'whatsapp', label: 'WhatsApp Groups' },
    { key: 'linkedin', label: 'LinkedIn Professional' },
    { key: 'direct', label: 'Direct URL Entry' },
    { key: 'email', label: 'Email Campaigns' }
  ];

  return (
    <div>
      <div className="filter-bar">
        <span style={{ fontSize: '1rem', color: 'var(--text-gray)' }}>
          Monitor visitor hits, session duration, and campaign routing analytics.
        </span>
        <button className="save-all-btn" onClick={handleSave} disabled={saving} style={{ marginLeft: 'auto' }}>
          <Save size={18} /> {saving ? 'Saving...' : 'Save Traffic Data'}
        </button>
      </div>

      {/* Summary card row */}
      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', marginBottom: '40px' }}>
        <div className="dashboard-card" style={{ padding: '20px' }}>
          <div className="card-stats">
            <span className="stat-label">Visitors Today</span>
            <input type="number" value={stats.visitorsToday} onChange={e => handleFieldChange('visitorsToday', e.target.value)} style={{ fontSize: '1.4rem', fontWeight: 800, border: 'none', background: 'transparent', padding: 0 }} />
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '20px' }}>
          <div className="card-stats">
            <span className="stat-label">Unique Visitors</span>
            <input type="number" value={stats.uniqueVisitors} onChange={e => handleFieldChange('uniqueVisitors', e.target.value)} style={{ fontSize: '1.4rem', fontWeight: 800, border: 'none', background: 'transparent', padding: 0 }} />
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '20px' }}>
          <div className="card-stats">
            <span className="stat-label">Bounce Rate (%)</span>
            <input type="number" step="0.1" value={stats.bounceRate} onChange={e => handleFieldChange('bounceRate', e.target.value)} style={{ fontSize: '1.4rem', fontWeight: 800, border: 'none', background: 'transparent', padding: 0 }} />
          </div>
        </div>

        <div className="dashboard-card" style={{ padding: '20px' }}>
          <div className="card-stats">
            <span className="stat-label">Avg Duration (Sec)</span>
            <input type="number" value={stats.sessionDuration} onChange={e => handleFieldChange('sessionDuration', e.target.value)} style={{ fontSize: '1.4rem', fontWeight: 800, border: 'none', background: 'transparent', padding: 0 }} />
          </div>
        </div>
      </div>

      {/* Referrals split */}
      <div className="cms-card">
        <div className="cms-card-header">
          <span className="cms-card-title">Traffic Channel Referrers (Visits Count)</span>
        </div>
        <div className="cms-card-body" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {referralSources.map(source => (
            <div key={source.key} className="form-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <Globe size={16} style={{ color: 'var(--primary-hover)' }} />
                <label>{source.label}</label>
              </div>
              <input type="number" value={stats[source.key]} onChange={e => handleFieldChange(source.key, e.target.value)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
