import React from 'react';
import Sidebar from '../organisms/Sidebar';
import Button from '../atoms/Button';
import { Save } from 'lucide-react';

export default function AdminLayout({ 
  children, 
  currentTab, 
  setCurrentTab, 
  isConnected, 
  connectionText, 
  onLogout,
  onSaveAll,
  saveButtonText = 'Save All Changes'
}) {
  const getPageTitle = () => {
    switch (currentTab) {
      case 'editor': return 'Website Content Editor';
      case 'overview': return 'Analytics Overview';
      case 'beneficiary': return 'Beneficiary Hub';
      case 'financial': return 'Financial Dashboard';
      case 'traffic': return 'Traffic Insights';
      case 'volunteer': return 'Volunteer Dashboard';
      default: return 'Super Admin Dashboard';
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        isConnected={isConnected} 
        connectionText={connectionText} 
        onLogout={onLogout} 
        onSaveAll={currentTab === 'editor' ? onSaveAll : null}
        saveButtonText={saveButtonText}
      />

      <main className="main-content">
        <div className="header-bar">
          <div>
            <h1 className="page-title">{getPageTitle()}</h1>
          </div>
        </div>

        <div className="dashboard-body-content">
          {children}
        </div>
      </main>
    </div>
  );
}
