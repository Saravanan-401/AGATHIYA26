import React from 'react';
import { 
  LayoutTemplate, 
  LineChart, 
  Heart, 
  Users, 
  IndianRupee, 
  Globe, 
  HeartHandshake, 
  LogOut 
} from 'lucide-react';
import Button from '../atoms/Button';

export default function Sidebar({ currentTab, setCurrentTab, isConnected, connectionText, onLogout, onSaveAll, saveButtonText }) {
  const menuItems = [
    { id: 'editor', label: 'Content Manager' },
    { id: 'overview', label: 'Analytics Overview' },
    { id: 'beneficiary', label: 'Beneficiary Metrics' },
    { id: 'financial', label: 'Financial Dashboard' },
    { id: 'traffic', label: 'Traffic Insights' },
    { id: 'volunteer', label: 'Volunteer Hub' }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <h2 className="brand-title">
          Agathiya<span className="brand-accent">.Admin</span>
        </h2>
      </div>

      <nav className="nav-list">
        {menuItems.map(item => (
          <div 
            key={item.id} 
            className={`nav-item ${currentTab === item.id ? 'active' : ''}`} 
            onClick={() => setCurrentTab(item.id)}
          >
            {item.label}
          </div>
        ))}
      </nav>

      <div className="status-panel">
        <div className="connection-status" style={{ marginBottom: '12px' }}>
          <div className={`status-dot ${isConnected ? 'connected' : ''}`}></div>
          <span>{connectionText}</span>
        </div>
        {onSaveAll && (
          <Button 
            onClick={onSaveAll} 
            style={{ 
              width: '100%', 
              justifyContent: 'center', 
              backgroundColor: '#10B981', 
              color: 'var(--white)',
              marginBottom: '10px',
              fontWeight: 800,
              padding: '12px'
            }}
          >
            {saveButtonText}
          </Button>
        )}
        <Button variant="secondary" onClick={onLogout} style={{ width: '100%', justifyContent: 'center' }}>
          Super Admin Logout
        </Button>
      </div>
    </aside>
  );
}
