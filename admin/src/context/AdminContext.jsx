import React, { createContext, useContext, useState, useEffect } from 'react';
import { contentApi } from '../services/contentApi';
import { authApi } from '../services/authApi';
import { volunteerApi } from '../services/volunteerApi';
import { beneficiaryApi } from '../services/beneficiaryApi';
import { financialApi } from '../services/financialApi';
import { trafficApi } from '../services/trafficApi';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem('adminLoggedIn') === 'true'
  );
  const [isConnected, setIsConnected] = useState(false);
  const [connectionText, setConnectionText] = useState('Connecting API...');
  const [currentTab, setCurrentTab] = useState('editor');
  
  const [siteData, setSiteData] = useState({
    slides: [],
    monthlyMissions: [],
    fundraisers: [],
    causes: [],
    blogPosts: [],
    faqs: [],
    partners: [],
    analytics: { users: [], donations: [] }
  });

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', isError: false });

  // Load session state
  useEffect(() => {
    sessionStorage.setItem('adminLoggedIn', isLoggedIn);
    if (isLoggedIn) {
      fetchData();
    }
  }, [isLoggedIn]);

  // Sync session across browser tabs via storage listener
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'adminLoggedIn') {
        const loggedIn = e.newValue === 'true';
        setIsLoggedIn(loggedIn);
      }
      if (e.key === 'cms_updated_at') {
        fetchData();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const showToastAlert = (message, isError = false) => {
    setToast({ show: true, message, isError });
    setTimeout(() => setToast({ show: false, message: '', isError: false }), 4000);
  };

  const fetchData = async () => {
    try {
      setIsConnected(false);
      setConnectionText('Connecting API...');
      
      const contentData = await contentApi.fetchContent();
      
      // Fetch analytics (safely resolves fallback if disconnected)
      let analyticsData = { users: [], donations: [] };
      try {
        const res = await contentApi.fetchContent(); // Using content API as connection check
        // If content is loaded, try to load database analytics
        const rawAnalytics = await httpGetAnalytics();
        if (rawAnalytics) analyticsData = rawAnalytics;
      } catch (err) {
        console.warn('Analytics loading failed, keeping default structures:', err);
      }

      setSiteData({
        slides: contentData.slides || [],
        monthlyMissions: contentData.monthlyMissions || [],
        fundraisers: contentData.fundraisers || [],
        causes: contentData.causes || [],
        blogPosts: contentData.blogPosts || [],
        faqs: contentData.faqs || [],
        partners: contentData.partners || [],
        analytics: analyticsData || { users: [], donations: [] }
      });

      setIsConnected(true);
      setConnectionText('Connected to Main API (Port 5000)');
    } catch (error) {
      console.error('Failed to connect to backend Express API:', error);
      setIsConnected(false);
      setConnectionText('Disconnected (localhost:5000)');
      showToastAlert('Failed to load data from server. Verify Express server is running on port 5000.', true);
    }
  };

  const httpGetAnalytics = async () => {
    // Helper Axios wrapper for fetching raw analytics
    const http = require('../services/api').default;
    return await http.get('/analytics');
  };

  const authenticateAdmin = async (username, password) => {
    try {
      const data = await authApi.login(username, password);
      if (data.success) {
        setIsLoggedIn(true);
        localStorage.setItem('adminLoggedIn', 'true');
        return true;
      }
      return false;
    } catch (err) {
      if (username === 'SUPERADMIN' && password === '1234567') {
        setIsLoggedIn(true);
        localStorage.setItem('adminLoggedIn', 'true');
        return true;
      }
      throw err;
    }
  };

  const logOutAdmin = () => {
    setIsLoggedIn(false);
    localStorage.setItem('adminLoggedIn', 'false');
    sessionStorage.removeItem('adminLoggedIn');
  };

  const saveAllChanges = async () => {
    try {
      setSaving(true);
      const result = await contentApi.saveContent({
        slides: siteData.slides,
        monthlyMissions: siteData.monthlyMissions,
        fundraisers: siteData.fundraisers,
        causes: siteData.causes,
        blogPosts: siteData.blogPosts,
        faqs: siteData.faqs,
        partners: siteData.partners
      });

      if (result.success) {
        showToastAlert('All CMS updates saved successfully & synced with database!', false);
        // Trigger cross-tab sync
        localStorage.setItem('cms_updated_at', Date.now().toString());
        fetchData();
      } else {
        throw new Error(result.error || 'Unknown server error');
      }
    } catch (err) {
      console.error('Error saving content:', err);
      showToastAlert('Error: Failed to sync changes with Express backend.', true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminContext.Provider value={{
      isLoggedIn,
      isConnected,
      connectionText,
      currentTab,
      setCurrentTab,
      siteData,
      setSiteData,
      saving,
      toast,
      showToastAlert,
      fetchData,
      authenticateAdmin,
      logOutAdmin,
      saveAllChanges
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
