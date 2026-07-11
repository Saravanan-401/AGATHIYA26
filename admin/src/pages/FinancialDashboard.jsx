import React, { useState, useEffect } from 'react';
import { IndianRupee, Save, ShieldCheck, FileSpreadsheet, RefreshCw } from 'lucide-react';
import { API_BASE_URL } from '../config/constants';

export default function FinancialDashboard({ showToast }) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [stats, setStats] = useState({
    fundsCollected: 0,
    platformFee: 0,
    gatewayCharges: 0,
    refunds: 0,
    pendingSettlements: 0,
    completedSettlements: 0,
    withdrawals: 0,
    netAmount: 0,
    taxReceipts: 0,
    receipts80G: 0,
    receiptsCSR: 0
  });
  const [donations, setDonations] = useState([]);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/financial`);
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
      
      const donRes = await fetch(`${API_BASE_URL}/payment/donations`);
      if (donRes.ok) {
        const donData = await donRes.json();
        setDonations(donData);
      }
    } catch (e) {
      console.error(e);
      showToast('Error loading financial data.', true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleFieldChange = (field, value) => {
    const updated = { ...stats, [field]: Number(value) };
    
    // Auto-calculate netAmount if applicable
    if (field === 'fundsCollected' || field === 'gatewayCharges' || field === 'platformFee' || field === 'refunds' || field === 'withdrawals') {
      updated.netAmount = updated.fundsCollected - updated.gatewayCharges - updated.platformFee - updated.refunds - updated.withdrawals;
    }
    
    setStats(updated);
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await fetch(`${API_BASE_URL}/financial`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stats)
      });
      if (res.ok) {
        showToast('Financial parameters updated and logged!', false);
        fetchStats();
      } else {
        throw new Error('Save failed');
      }
    } catch (e) {
      console.error(e);
      showToast('Failed to update financial parameters.', true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
        <RefreshCw className="animate-spin" size={24} style={{ color: 'var(--accent)' }} />
        <span style={{ marginLeft: '12px', color: 'var(--text-gray)' }}>Loading financial logs...</span>
      </div>
    );
  }

  return (
    <div>
      <div className="filter-bar">
        <span style={{ fontSize: '1rem', color: 'var(--text-gray)' }}>
          Manage gateway fees, pending settlements, refunds, and tax receipt indices.
        </span>
        <button className="save-all-btn" onClick={handleSave} disabled={saving} style={{ marginLeft: 'auto' }}>
          <Save size={18} /> {saving ? 'Saving...' : 'Save Financial Logs'}
        </button>
      </div>

      {/* Grid of editable fields */}
      <div className="cms-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        {/* Funds section */}
        <div className="cms-card" style={{ padding: '20px', borderLeft: '4px solid var(--secondary)' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Total Funds Collected</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
            <IndianRupee size={22} style={{ color: 'var(--secondary)' }} />
            <input type="number" value={stats.fundsCollected} onChange={e => handleFieldChange('fundsCollected', e.target.value)} style={{ fontSize: '1.2rem', fontWeight: 800 }} />
          </div>
        </div>

        <div className="cms-card" style={{ padding: '20px', borderLeft: '4px solid var(--accent)' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Completed Settlements</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
            <ShieldCheck size={22} style={{ color: 'var(--accent)' }} />
            <input type="number" value={stats.completedSettlements} onChange={e => handleFieldChange('completedSettlements', e.target.value)} style={{ fontSize: '1.2rem', fontWeight: 800 }} />
          </div>
        </div>

        <div className="cms-card" style={{ padding: '20px', borderLeft: '4px solid #ef4444' }}>
          <label style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>Withdrawn / Spent Funds</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
            <IndianRupee size={22} style={{ color: '#ef4444' }} />
            <input type="number" value={stats.withdrawals} onChange={e => handleFieldChange('withdrawals', e.target.value)} style={{ fontSize: '1.2rem', fontWeight: 800 }} />
          </div>
        </div>
      </div>

      <div className="cms-grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Settlement breakups */}
        <div className="cms-card">
          <div className="cms-card-header">
            <span className="cms-card-title">Settlement & Charges Breakup</span>
          </div>
          <div className="cms-card-body" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="form-group">
              <label>Gateway Transaction Charges (INR)</label>
              <input type="number" value={stats.gatewayCharges} onChange={e => handleFieldChange('gatewayCharges', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Platform Commission Fee (INR)</label>
              <input type="number" value={stats.platformFee} onChange={e => handleFieldChange('platformFee', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Refunds Logged (INR)</label>
              <input type="number" value={stats.refunds} onChange={e => handleFieldChange('refunds', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Pending Gateway Settlements (INR)</label>
              <input type="number" value={stats.pendingSettlements} onChange={e => handleFieldChange('pendingSettlements', e.target.value)} />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label>Calculated Net Remaining Funds (INR)</label>
              <input type="number" value={stats.netAmount} readOnly style={{ backgroundColor: 'rgba(255,255,255,0.02)', borderStyle: 'dashed', color: 'var(--secondary)', fontWeight: 800 }} />
            </div>
          </div>
        </div>

        {/* Tax Receipt logs */}
        <div className="cms-card">
          <div className="cms-card-header">
            <span className="cms-card-title">Tax Exemption Receipts (Counts)</span>
          </div>
          <div className="cms-card-body" style={{ gridTemplateColumns: '1fr', gap: '16px' }}>
            <div className="form-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileSpreadsheet size={16} style={{ color: 'var(--accent)' }} />
                <label>Total Tax Receipts Generated</label>
              </div>
              <input type="number" value={stats.taxReceipts} onChange={e => handleFieldChange('taxReceipts', e.target.value)} />
            </div>
            <div className="form-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileSpreadsheet size={16} style={{ color: 'var(--accent)' }} />
                <label>80G Exemption Slips Issued</label>
              </div>
              <input type="number" value={stats.receipts80G} onChange={e => handleFieldChange('receipts80G', e.target.value)} />
            </div>
            <div className="form-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <FileSpreadsheet size={16} style={{ color: 'var(--accent)' }} />
                <label>Corporate CSR Slips Issued</label>
              </div>
              <input type="number" value={stats.receiptsCSR} onChange={e => handleFieldChange('receiptsCSR', e.target.value)} />
            </div>
          </div>
        </div>
      </div>

      {/* Donations List */}
      <div className="cms-card" style={{ marginTop: '30px' }}>
        <div className="cms-card-header">
          <span className="cms-card-title">Recent Donations (Razorpay)</span>
        </div>
        <div className="cms-card-body" style={{ display: 'block', padding: '0' }}>
          {donations.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-gray)' }}>No donations found.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-gray)' }}>
                  <th style={{ padding: '12px' }}>Date</th>
                  <th style={{ padding: '12px' }}>Donor</th>
                  <th style={{ padding: '12px' }}>Amount</th>
                  <th style={{ padding: '12px' }}>Campaign</th>
                  <th style={{ padding: '12px' }}>Payment ID</th>
                </tr>
              </thead>
              <tbody>
                {donations.map((don) => (
                  <tr key={don.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '12px' }}>{new Date(don.date).toLocaleDateString()}</td>
                    <td style={{ padding: '12px' }}>
                      <div style={{ fontWeight: 600 }}>{don.donorName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-gray)' }}>{don.email}</div>
                    </td>
                    <td style={{ padding: '12px', fontWeight: 700, color: 'var(--secondary)' }}>₹{don.amount}</td>
                    <td style={{ padding: '12px' }}>{don.campaignTitle}</td>
                    <td style={{ padding: '12px', fontFamily: 'monospace' }}>{don.payment_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
