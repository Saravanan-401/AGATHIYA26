import React, { useState, useEffect } from 'react';
import { Heart, Save, AlertCircle, RefreshCw } from 'lucide-react';
import { API_BASE_URL } from '../config/constants';

export default function BeneficiaryHub({ showToast }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    projectsSupported: 0,
    beneficiariesHelped: 0,
    familiesSupported: 0,
    childrenEducated: 0,
    patientsTreated: 0,
    mealsServed: 0,
    treesPlanted: 0,
    animalsRescued: 0,
    scholarshipsGiven: 0,
    womenEmpowered: 0
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/beneficiary`);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error(e);
      showToast('Error loading beneficiary metrics.', true);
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
      const res = await fetch(`${API_BASE_URL}/beneficiary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stats)
      });
      if (res.ok) {
        showToast('Beneficiary impact statistics saved successfully!', false);
        fetchStats();
      } else {
        throw new Error('Save failed');
      }
    } catch (e) {
      console.error(e);
      showToast('Failed to save beneficiary metrics.', true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <RefreshCw className="animate-spin" size={24} style={{ color: 'var(--accent)' }} />
        <span style={{ marginLeft: '12px', color: 'var(--text-gray)' }}>Loading beneficiary statistics...</span>
      </div>
    );
  }

  const impactMetrics = [
    { key: 'projectsSupported', label: 'Projects Supported', desc: 'Number of active support programs' },
    { key: 'beneficiariesHelped', label: 'Beneficiaries Helped', desc: 'Total individuals assisted' },
    { key: 'familiesSupported', label: 'Families Supported', desc: 'Sustained relief for household units' },
    { key: 'childrenEducated', label: 'Children Educated', desc: 'Orphans and students sponsored' },
    { key: 'patientsTreated', label: 'Patients Treated', desc: 'Medical kits and first aid care' },
    { key: 'mealsServed', label: 'Meals Served', desc: 'Nourishing food distributed' },
    { key: 'treesPlanted', label: 'Trees Planted', desc: 'Environmental green campaigns' },
    { key: 'animalsRescued', label: 'Animals Rescued', desc: 'Stray welfare and veterinary care' },
    { key: 'scholarshipsGiven', label: 'Scholarships Given', desc: 'Higher learning fee support logs' },
    { key: 'womenEmpowered', label: 'Women Empowered', desc: 'Vocational training and livelihood' }
  ];

  return (
    <div>
      <div className="filter-bar">
        <span style={{ fontSize: '1rem', color: 'var(--text-gray)' }}>
          Update the real-time social impact metrics displayed across the donor application.
        </span>
        <button className="save-all-btn" onClick={handleSave} disabled={saving} style={{ marginLeft: 'auto' }}>
          <Save size={18} /> {saving ? 'Saving...' : 'Save Beneficiary Metrics'}
        </button>
      </div>

      <div className="cms-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {impactMetrics.map(m => (
          <div key={m.key} className="cms-card" style={{ padding: '20px', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Heart size={20} style={{ color: 'var(--secondary)' }} />
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{m.label}</div>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>{m.desc}</div>
            <input 
              type="number" 
              value={stats[m.key]} 
              onChange={e => handleFieldChange(m.key, e.target.value)} 
              style={{ marginTop: '8px' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
