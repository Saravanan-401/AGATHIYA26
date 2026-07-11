import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/constants';

export default function FundingRequests({ showToast }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/funding-request`);
      if (!res.ok) throw new Error('Failed to fetch requests');
      const data = await res.json();
      setRequests(data);
    } catch (err) {
      console.error(err);
      if (showToast) showToast('Failed to load funding requests', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', backgroundColor: 'var(--white)', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)' }}>
      <h2 style={{ color: 'var(--dark)', marginBottom: '16px', fontSize: '1.5rem', fontWeight: 'bold' }}>
        Funding / Assistance Requests
      </h2>
      <p style={{ color: 'var(--gray-600)', marginBottom: '24px' }}>
        Manage requests submitted by organizer institutions, farms, and other sectors needing assistance.
      </p>

      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: 'var(--gray-500)' }}>Loading requests...</div>
      ) : requests.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', backgroundColor: 'var(--gray-100)', borderRadius: '8px', color: 'var(--gray-500)' }}>
          No requests found.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: 'var(--gray-100)', borderBottom: '2px solid var(--gray-200)' }}>
                <th style={{ padding: '12px', color: 'var(--gray-700)' }}>Organization</th>
                <th style={{ padding: '12px', color: 'var(--gray-700)' }}>Contact Phone</th>
                <th style={{ padding: '12px', color: 'var(--gray-700)' }}>Email ID</th>
                <th style={{ padding: '12px', color: 'var(--gray-700)' }}>Description</th>
                <th style={{ padding: '12px', color: 'var(--gray-700)' }}>Date Submitted</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} style={{ borderBottom: '1px solid var(--gray-200)', transition: 'background-color 0.2s' }}>
                  <td style={{ padding: '12px', fontWeight: '500', color: 'var(--dark)' }}>{req.organization}</td>
                  <td style={{ padding: '12px', color: 'var(--gray-600)' }}>{req.contactPhone}</td>
                  <td style={{ padding: '12px', color: 'var(--gray-600)' }}>
                    <a href={`mailto:${req.email}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                      {req.email}
                    </a>
                  </td>
                  <td style={{ padding: '12px', color: 'var(--gray-600)', maxWidth: '300px' }}>
                    <div style={{ maxHeight: '80px', overflowY: 'auto' }}>
                      {req.description}
                    </div>
                  </td>
                  <td style={{ padding: '12px', color: 'var(--gray-500)', fontSize: '0.9rem' }}>
                    {new Date(req.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
