import React, { useState, useEffect } from 'react';
import { HeartHandshake, Save, Award, Star, RefreshCw, Mail, Phone, Calendar, UserCheck } from 'lucide-react';
import { API_BASE_URL } from '../config/constants';

export default function VolunteerHub({ showToast }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    activeVolunteers: 0,
    newVolunteers: 0,
    volunteerHours: 0,
    eventsCompleted: 0,
    tasksPending: 0,
    volunteerRating: 5.0
  });

  const [volunteersList, setVolunteersList] = useState([]);
  const [listLoading, setListLoading] = useState(false);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/volunteer`);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error(e);
      showToast('Error loading volunteer metrics.', true);
    } finally {
      setLoading(false);
    }
  };

  const fetchVolunteersList = async () => {
    try {
      setListLoading(true);
      const res = await fetch(`${API_BASE_URL}/volunteer/list`);
      if (res.ok) {
        const data = await res.json();
        setVolunteersList(data || []);
      }
    } catch (e) {
      console.error(e);
      showToast('Error loading registered volunteers applicant logs.', true);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchVolunteersList();
  }, []);

  const handleFieldChange = (field, value) => {
    setStats({ ...stats, [field]: Number(value) });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${API_BASE_URL}/volunteer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stats)
      });
      if (res.ok) {
        showToast('Volunteer parameters saved successfully!', false);
        fetchStats();
      } else {
        throw new Error('Save failed');
      }
    } catch (e) {
      console.error(e);
      showToast('Failed to save volunteer parameters.', true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <RefreshCw className="animate-spin" size={24} style={{ color: 'var(--accent)' }} />
        <span style={{ marginLeft: '12px', color: 'var(--text-gray)' }}>Loading volunteer dashboard...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="filter-bar">
        <span style={{ fontSize: '1rem', color: 'var(--text-gray)' }}>
          Manage volunteer registry settings and audit registrations received from the landing page.
        </span>
        <button className="save-all-btn" onClick={handleSave} disabled={saving} style={{ marginLeft: 'auto' }}>
          <Save size={18} /> {saving ? 'Saving...' : 'Save Volunteer Registry'}
        </button>
      </div>

      <div className="cms-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {/* Active Volunteers Card (Read-only as it is count of real database entries) */}
        <div className="cms-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <HeartHandshake size={22} style={{ color: 'var(--secondary)' }} />
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-gray)' }}>Active Volunteers (DB Real-Time)</div>
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, padding: '6px 0', color: 'var(--text-white)' }}>
            {stats.activeVolunteers}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>
            Driven by registered rows in the database.
          </div>
        </div>

        {/* Volunteer Hours Card */}
        <div className="cms-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Award size={22} style={{ color: 'var(--accent)' }} />
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-gray)' }}>Total Logged Hours</div>
          </div>
          <input type="number" value={stats.volunteerHours} onChange={e => handleFieldChange('volunteerHours', e.target.value)} style={{ fontSize: '1.6rem', fontWeight: 800 }} />
        </div>

        {/* Ratings Card */}
        <div className="cms-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Star size={22} style={{ color: '#fbbf24' }} fill="#fbbf24" />
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-gray)' }}>Volunteer Satisfaction Rating</div>
          </div>
          <input type="number" step="0.1" max="5.0" min="1.0" value={stats.volunteerRating} onChange={e => handleFieldChange('volunteerRating', e.target.value)} style={{ fontSize: '1.6rem', fontWeight: 800 }} />
        </div>
      </div>

      <div className="cms-grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
        <div className="cms-card">
          <div className="cms-card-header">
            <span className="cms-card-title">Manage Event settings</span>
          </div>
          <div className="cms-card-body" style={{ gridTemplateColumns: '1fr', gap: '20px' }}>
            <div className="form-group">
              <label>Events Completed Successfully</label>
              <input type="number" value={stats.eventsCompleted} onChange={e => handleFieldChange('eventsCompleted', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Volunteer Coordinator Tasks Pending</label>
              <input type="number" value={stats.tasksPending} onChange={e => handleFieldChange('tasksPending', e.target.value)} />
            </div>
          </div>
        </div>

        <div className="cms-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px', gap: '16px', background: 'rgba(22, 163, 74, 0.05)', border: '1px solid rgba(22, 163, 74, 0.15)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--secondary)' }}>
            <UserCheck size={28} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Join Registration Integration</h3>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-gray)', lineHeight: '1.5' }}>
            When someone submits a request to serve as a volunteer on the client landing page (`/volunteer`), their application is added to the database. The active counters update automatically.
          </p>
        </div>
      </div>

      {/* Volunteer Applicants Table */}
      <h3 className="table-header-title" style={{ marginTop: '40px' }}>
        <HeartHandshake size={20} /> Volunteer Registrations & Applications Audit
      </h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Email Address (Mail ID)</th>
              <th>Contact Number</th>
              <th>Logged Skills / Interest Area</th>
              <th>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {listLoading ? (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>Loading volunteer database rows...</td></tr>
            ) : volunteersList.length === 0 ? (
              <tr><td colSpan="5" style={{ textAlign: 'center' }}>No volunteer applications logged in PostgreSQL yet.</td></tr>
            ) : (
              volunteersList.map(vol => (
                <tr key={vol.id}>
                  <td><strong>{vol.name}</strong></td>
                  <td><code>{vol.email}</code></td>
                  <td>{vol.phone}</td>
                  <td>
                    {vol.skills ? (
                      vol.skills.split(', ').map(skill => (
                        <span key={skill} style={{ display: 'inline-block', backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '4px', padding: '2px 8px', fontSize: '0.75rem', marginRight: '6px', marginBottom: '4px', fontWeight: 600 }}>{skill}</span>
                      ))
                    ) : '—'}
                  </td>
                  <td>{new Date(vol.joinedAt).toLocaleDateString('en-IN', {
                    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                  })}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
