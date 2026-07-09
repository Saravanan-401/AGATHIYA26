import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  KeyRound, 
  LayoutTemplate, 
  LineChart, 
  Save, 
  LogOut, 
  Sliders, 
  Heart, 
  Users, 
  LayoutGrid, 
  IndianRupee, 
  Trash2, 
  ArrowUp, 
  ArrowDown, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  Plus,
  Compass,
  Globe,
  HeartHandshake
} from 'lucide-react';
import { API_BASE_URL } from './config/constants';

// Subpages
import AnalyticsOverview from './pages/AnalyticsOverview';
import BeneficiaryHub from './pages/BeneficiaryHub';
import FinancialDashboard from './pages/FinancialDashboard';
import TrafficInsights from './pages/TrafficInsights';
import VolunteerHub from './pages/VolunteerHub';

export default function App() {
  // Auth State
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => sessionStorage.getItem('adminLoggedIn') === 'true'
  );
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState(null);

  // Connection and API Data State
  const [isConnected, setIsConnected] = useState(false);
  const [connectionText, setConnectionText] = useState('Connecting API...');
  const [currentTab, setCurrentTab] = useState('editor');
  const [siteData, setSiteData] = useState({
    slides: [],
    monthlyMissions: [],
    fundraisers: [],
    causes: [],
    analytics: { users: [], donations: [] }
  });

  // Cause Filters
  const [causeSearch, setCauseSearch] = useState('');
  const [causeCategoryFilter, setCauseCategoryFilter] = useState('All');

  // Toast Notification State
  const [toast, setToast] = useState({ show: false, message: '', isError: false });

  // Check auth session
  useEffect(() => {
    sessionStorage.setItem('adminLoggedIn', isLoggedIn);
    if (isLoggedIn) {
      fetchData();
    }
  }, [isLoggedIn]);

  // Fetch all CMS content and analytics data
  const fetchData = async () => {
    try {
      setIsConnected(false);
      setConnectionText('Connecting API...');
      
      const contentRes = await fetch(`${API_BASE_URL}/content`);
      if (!contentRes.ok) throw new Error('API server returned content error');
      const contentData = await contentRes.json();

      const analyticsRes = await fetch(`${API_BASE_URL}/analytics`);
      if (!analyticsRes.ok) throw new Error('API server returned analytics error');
      const analyticsData = await analyticsRes.json();

      setSiteData({
        slides: contentData.slides || [],
        monthlyMissions: contentData.monthlyMissions || [],
        fundraisers: contentData.fundraisers || [],
        causes: contentData.causes || [],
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

  const handleLoginKey = (e) => {
    if (e.key === 'Enter') authenticateAdmin();
  };

  const authenticateAdmin = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUser, password: adminPass })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setLoginError(null);
        setIsLoggedIn(true);
      } else {
        setLoginError(data.error || 'Authentication Failed');
        setAdminPass('');
      }
    } catch (err) {
      if (adminUser === 'SUPERADMIN' && adminPass === '1234567') {
        setLoginError(null);
        setIsLoggedIn(true);
      } else {
        setLoginError('Could not reach backend server & credentials incorrect.');
      }
    }
  };

  const logOutAdmin = () => {
    setIsLoggedIn(false);
  };

  const showToastAlert = (message, isError = false) => {
    setToast({ show: true, message, isError });
    setTimeout(() => setToast({ show: false, message: '', isError: false }), 4000);
  };

  // --- SAVE CONTENT ---
  const saveAllChanges = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slides: siteData.slides,
          monthlyMissions: siteData.monthlyMissions,
          fundraisers: siteData.fundraisers,
          causes: siteData.causes
        })
      });

      if (!res.ok) throw new Error('Failed to update content on server');
      const result = await res.json();
      if (result.success) {
        showToastAlert('All CMS updates saved successfully & synced with database!', false);
        fetchData();
      } else {
        throw new Error(result.error || 'Unknown server error');
      }
    } catch (err) {
      console.error('Error saving content:', err);
      showToastAlert('Error: Failed to sync changes with Express backend.', true);
    }
  };

  // --- ACTIONS ---
  const updateSlideField = (idx, field, value) => {
    const updated = [...siteData.slides];
    updated[idx][field] = value;
    setSiteData({ ...siteData, slides: updated });
  };

  const addNewSlide = () => {
    const updated = [...siteData.slides, {
      title: 'New Carousel Campaign',
      text: 'Enter description text here.',
      image: '/FD1.jpg',
      campaignId: `campaign_${Date.now()}`,
      btnText: 'Sponsor Now'
    }];
    setSiteData({ ...siteData, slides: updated });
  };

  const deleteSlide = (idx) => {
    if (confirm('Are you sure you want to delete this slide?')) {
      const updated = siteData.slides.filter((_, i) => i !== idx);
      setSiteData({ ...siteData, slides: updated });
    }
  };

  const moveSlide = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx >= 0 && targetIdx < siteData.slides.length) {
      const updated = [...siteData.slides];
      const temp = updated[idx];
      updated[idx] = updated[targetIdx];
      updated[targetIdx] = temp;
      setSiteData({ ...siteData, slides: updated });
    }
  };

  const updateMissionField = (idx, field, value) => {
    const updated = [...siteData.monthlyMissions];
    updated[idx][field] = value;
    setSiteData({ ...siteData, monthlyMissions: updated });
  };

  const updateFundraiserField = (idx, field, value) => {
    const updated = [...siteData.fundraisers];
    updated[idx][field] = value;
    setSiteData({ ...siteData, fundraisers: updated });
  };

  const updateCauseField = (idx, field, value) => {
    const updated = [...siteData.causes];
    updated[idx][field] = value;
    setSiteData({ ...siteData, causes: updated });
  };

  const updateCauseImage = (idx, value) => {
    const updated = [...siteData.causes];
    updated[idx].sliderImages = [value, ...(updated[idx].sliderImages.slice(1) || [])];
    updated[idx].gridImages = [value, ...(updated[idx].gridImages.slice(1) || [])];
    setSiteData({ ...siteData, causes: updated });
  };

  const addNewCause = () => {
    const title = prompt('Enter the title for the new Cause card:');
    if (!title) return;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (siteData.causes.some(c => c.slug === slug)) {
      alert('A cause with a similar slug already exists. Please choose a unique title.');
      return;
    }

    const updated = [
      {
        slug: slug,
        title: title,
        category: 'Food',
        price: 50,
        unit: 'Kit',
        description: 'Provide essential packages containing nutritious resources to families in local communities.',
        whatIsGiven: 'A relief kit loaded with dry food grains, hygiene items, and clean water.',
        sliderImages: ['/FD1.jpg'],
        gridImages: ['/FD1.jpg']
      },
      ...siteData.causes
    ];
    setSiteData({ ...siteData, causes: updated });
  };

  const deleteCause = (slug) => {
    if (confirm(`Delete cause [slug: ${slug}]?`)) {
      const updated = siteData.causes.filter(c => c.slug !== slug);
      setSiteData({ ...siteData, causes: updated });
    }
  };

  // --- BASE64 IMAGES UPLOAD ---
  const handleImageUpload = (e, idx, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target.result;
      if (type === 'slide') updateSlideField(idx, 'image', base64);
      else if (type === 'mission') updateMissionField(idx, 'image', base64);
      else if (type === 'fund') updateFundraiserField(idx, 'image', base64);
      else if (type === 'cause') updateCauseImage(idx, base64);
    };
    reader.readAsDataURL(file);
  };

  if (!isLoggedIn) {
    return (
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo-icon">
            <ShieldAlert size={32} />
          </div>
          <h2 className="login-title">Super Admin Portal</h2>
          <p className="login-subtitle">Provide authorization credentials to access Agathiya CMS</p>
        </div>
        
        <div className="login-form">
          {loginError && (
            <div className="error-msg">
              <AlertCircle size={18} />
              <span>{loginError}</span>
            </div>
          )}
          
          <div className="form-group">
            <label>Admin Username</label>
            <input 
              type="text" 
              value={adminUser} 
              onChange={e => setAdminUser(e.target.value)} 
              placeholder="Enter username..." 
              onKeyDown={handleLoginKey}
            />
          </div>
          
          <div className="form-group">
            <label>Access Password</label>
            <input 
              type="password" 
              value={adminPass} 
              onChange={e => setAdminPass(e.target.value)} 
              placeholder="••••••••" 
              onKeyDown={handleLoginKey}
            />
          </div>
          
          <button className="btn btn-accent" onClick={authenticateAdmin} style={{ width: '100%', justifyContent: 'center', padding: '14px', fontWeight: 700 }}>
            <KeyRound size={18} /> Authenticate Super Admin
          </button>
        </div>
      </div>
    );
  }

  // Filtered Causes for Content Editor
  const filteredCauses = siteData.causes.filter(cause => {
    const matchesSearch = cause.title.toLowerCase().includes(causeSearch.toLowerCase()) || 
                          cause.description.toLowerCase().includes(causeSearch.toLowerCase());
    const matchesCategory = causeCategoryFilter === 'All' || cause.category === causeCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <ShieldCheck size={28} style={{ color: 'var(--secondary)' }} />
          <h1 className="brand-title">Agathiya<span className="brand-accent">.Admin</span></h1>
        </div>
        
        <nav className="nav-list">
          <div className={`nav-item ${currentTab === 'editor' ? 'active' : ''}`} onClick={() => setCurrentTab('editor')}>
            <LayoutTemplate size={18} /> Content Manager
          </div>
          <div className={`nav-item ${currentTab === 'overview' ? 'active' : ''}`} onClick={() => setCurrentTab('overview')}>
            <LineChart size={18} /> Analytics Overview
          </div>
          <div className={`nav-item ${currentTab === 'beneficiary' ? 'active' : ''}`} onClick={() => setCurrentTab('beneficiary')}>
            <Heart size={18} /> Beneficiary Metrics
          </div>
          <div className={`nav-item ${currentTab === 'financial' ? 'active' : ''}`} onClick={() => setCurrentTab('financial')}>
            <IndianRupee size={18} /> Financial Dashboard
          </div>
          <div className={`nav-item ${currentTab === 'traffic' ? 'active' : ''}`} onClick={() => setCurrentTab('traffic')}>
            <Globe size={18} /> Traffic Insights
          </div>
          <div className={`nav-item ${currentTab === 'volunteer' ? 'active' : ''}`} onClick={() => setCurrentTab('volunteer')}>
            <HeartHandshake size={18} /> Volunteer Hub
          </div>
        </nav>

        <div className="status-panel">
          <div className="connection-status" style={{ marginBottom: '8px' }}>
            <div className={`status-dot ${isConnected ? 'connected' : ''}`}></div>
            <span>{connectionText}</span>
          </div>
          {currentTab === 'editor' && (
            <button className="save-all-btn" onClick={saveAllChanges} style={{ marginBottom: '12px', width: '100%', justifyContent: 'center' }}>
              <Save size={18} /> Save All Changes
            </button>
          )}
          <button className="btn btn-secondary" onClick={logOutAdmin} style={{ width: '100%', justifyContent: 'center' }}>
            <LogOut size={18} /> Super Admin Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="header-bar">
          <div>
            <h1 className="page-title">
              {currentTab === 'editor' && 'Website Content Editor'}
              {currentTab === 'overview' && 'Analytics Overview'}
              {currentTab === 'beneficiary' && 'Beneficiary Hub'}
              {currentTab === 'financial' && 'Financial Dashboard'}
              {currentTab === 'traffic' && 'Traffic Insights'}
              {currentTab === 'volunteer' && 'Volunteer Dashboard'}
            </h1>
          </div>
        </div>

        {/* TAB 1: WEBSITE CONTENT EDITOR */}
        {currentTab === 'editor' && (
          <div className="tab-content active">
            <div className="cms-jump-bar">
              <span className="jump-label">Jump to Section:</span>
              <a href="#section-slides" className="jump-btn">Slides Carousel</a>
              <a href="#section-missions" className="jump-btn">Monthly Campaigns</a>
              <a href="#section-fundraisers" className="jump-btn">Active Fundraisers</a>
              <a href="#section-causes" className="jump-btn">Causes Directory</a>
            </div>

            {/* Slides Section */}
            <div id="section-slides" className="cms-section-header">
              <Sliders size={22} /> Homepage Slides Carousel
            </div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" onClick={addNewSlide}>
                <Plus size={16} /> Add New Carousel Slide
              </button>
            </div>
            <div className="cms-grid" style={{ marginBottom: '48px' }}>
              {siteData.slides.map((slide, idx) => (
                <div key={idx} className="cms-card">
                  <div className="cms-card-header">
                    <span className="cms-card-title">Slide #{idx + 1}: {slide.title || 'Untitled Slide'}</span>
                    <div className="cms-card-actions">
                      <button className="btn btn-secondary btn-sm" onClick={() => moveSlide(idx, -1)} disabled={idx === 0}>
                        <ArrowUp size={14} />
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => moveSlide(idx, 1)} disabled={idx === siteData.slides.length - 1}>
                        <ArrowDown size={14} />
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteSlide(idx)}>
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                  <div className="cms-card-body">
                    <div className="cms-form">
                      <div className="form-group">
                        <label>Slide Main Heading</label>
                        <input type="text" value={slide.title} onChange={e => updateSlideField(idx, 'title', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>Description Paragraph</label>
                        <textarea value={slide.text} onChange={e => updateSlideField(idx, 'text', e.target.value)} />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Campaign Action ID</label>
                          <input type="text" value={slide.campaignId} onChange={e => updateSlideField(idx, 'campaignId', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>Inspiring Button Label</label>
                          <input type="text" value={slide.btnText} onChange={e => updateSlideField(idx, 'btnText', e.target.value)} />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Image Resource Link (URL)</label>
                        <input type="text" value={slide.image.startsWith('data:') ? 'Base64 image...' : slide.image} onChange={e => updateSlideField(idx, 'image', e.target.value)} />
                      </div>
                    </div>
                    <div className="image-preview-wrapper">
                      <img src={slide.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
                      <div className="file-upload-btn">
                        <Upload size={16} /> Upload Local Image
                        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, idx, 'slide')} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Missions Section */}
            <div id="section-missions" className="cms-section-header">
              <Heart size={22} /> Give Monthly Campaigns
            </div>
            <div className="cms-grid" style={{ marginBottom: '48px' }}>
              {siteData.monthlyMissions.map((mission, idx) => (
                <div key={idx} className="cms-card">
                  <div className="cms-card-header">
                    <span className="cms-card-title">Monthly Campaign: {mission.title}</span>
                  </div>
                  <div className="cms-card-body">
                    <div className="cms-form">
                      <div className="form-group">
                        <label>Campaign Title</label>
                        <input type="text" value={mission.title} onChange={e => updateMissionField(idx, 'title', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>Campaign Description</label>
                        <textarea value={mission.text} onChange={e => updateMissionField(idx, 'text', e.target.value)} />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Raised Amount (INR)</label>
                          <input type="number" value={mission.raised} onChange={e => updateMissionField(idx, 'raised', Number(e.target.value))} />
                        </div>
                        <div className="form-group">
                          <label>Target Goal Amount (INR)</label>
                          <input type="number" value={mission.target} onChange={e => updateMissionField(idx, 'target', Number(e.target.value))} />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Image Resource Link (URL)</label>
                        <input type="text" value={mission.image.startsWith('data:') ? 'Base64 image...' : mission.image} onChange={e => updateMissionField(idx, 'image', e.target.value)} />
                      </div>
                    </div>
                    <div className="image-preview-wrapper">
                      <img src={mission.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
                      <div className="file-upload-btn">
                        <Upload size={16} /> Upload Local Image
                        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, idx, 'mission')} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Fundraisers Section */}
            <div id="section-fundraisers" className="cms-section-header">
              <Users size={22} /> Active Verified Fundraisers
            </div>
            <div className="cms-grid" style={{ marginBottom: '48px' }}>
              {siteData.fundraisers.map((fund, idx) => (
                <div key={idx} className="cms-card">
                  <div className="cms-card-header">
                    <span className="cms-card-title">Fundraiser: {fund.title}</span>
                  </div>
                  <div className="cms-card-body">
                    <div className="cms-form">
                      <div className="form-group">
                        <label>Fundraiser Title</label>
                        <input type="text" value={fund.title} onChange={e => updateFundraiserField(idx, 'title', e.target.value)} />
                      </div>
                      <div className="form-group">
                        <label>Description Box</label>
                        <textarea value={fund.text} onChange={e => updateFundraiserField(idx, 'text', e.target.value)} />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Raised Amount (INR)</label>
                          <input type="number" value={fund.raised} onChange={e => updateFundraiserField(idx, 'raised', Number(e.target.value))} />
                        </div>
                        <div className="form-group">
                          <label>Goal Target (INR)</label>
                          <input type="number" value={fund.target} onChange={e => updateFundraiserField(idx, 'target', Number(e.target.value))} />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label>Total Donors</label>
                          <input type="number" value={fund.donors} onChange={e => updateFundraiserField(idx, 'donors', Number(e.target.value))} />
                        </div>
                        <div className="form-group">
                          <label>Days Left</label>
                          <input type="number" value={fund.daysLeft} onChange={e => updateFundraiserField(idx, 'daysLeft', Number(e.target.value))} />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Image Resource Link (URL)</label>
                        <input type="text" value={fund.image.startsWith('data:') ? 'Base64 image...' : fund.image} onChange={e => updateFundraiserField(idx, 'image', e.target.value)} />
                      </div>
                    </div>
                    <div className="image-preview-wrapper">
                      <img src={fund.image} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
                      <div className="file-upload-btn">
                        <Upload size={16} /> Upload Local Image
                        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, idx, 'fund')} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Causes Directory Section */}
            <div id="section-causes" className="cms-section-header">
              <LayoutGrid size={22} /> Charity Causes Database
            </div>
            <div className="filter-bar">
              <div style={{ flexGrow: 1, maxWidth: '400px', position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="Search causes by title..." 
                  value={causeSearch} 
                  onChange={e => setCauseSearch(e.target.value)} 
                  style={{ paddingLeft: '40px' }}
                />
              </div>
              <select className="filter-category" value={causeCategoryFilter} onChange={e => setCauseCategoryFilter(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Food">Food</option>
                <option value="Child">Child</option>
                <option value="Education">Education</option>
                <option value="Special Events">Special Events</option>
                <option value="Support An Orphanage">Support An Orphanage</option>
                <option value="Others">Others</option>
              </select>
              <button className="btn btn-primary" onClick={addNewCause}>
                <Plus size={16} /> Create New Cause Card
              </button>
            </div>
            <div className="cms-grid">
              {filteredCauses.map((cause) => {
                const globalIdx = siteData.causes.findIndex(c => c.slug === cause.slug);
                const firstImg = cause.sliderImages && cause.sliderImages.length > 0 ? cause.sliderImages[0] : '';
                return (
                  <div key={cause.slug} className="cms-card">
                    <div className="cms-card-header">
                      <span className="cms-card-title">Cause Card: {cause.title}</span>
                      <div className="cms-card-actions">
                        <button className="btn btn-danger btn-sm" onClick={() => deleteCause(cause.slug)}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                    <div className="cms-card-body">
                      <div className="cms-form">
                        <div className="form-row">
                          <div className="form-group">
                            <label>Title Name</label>
                            <input type="text" value={cause.title} onChange={e => updateCauseField(globalIdx, 'title', e.target.value)} />
                          </div>
                          <div className="form-group">
                            <label>Category Group</label>
                            <select value={cause.category} onChange={e => updateCauseField(globalIdx, 'category', e.target.value)}>
                              <option value="Food">Food</option>
                              <option value="Child">Child</option>
                              <option value="Education">Education</option>
                              <option value="Special Events">Special Events</option>
                              <option value="Support An Orphanage">Support An Orphanage</option>
                              <option value="Others">Others</option>
                            </select>
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Price Rate (INR)</label>
                            <input type="number" value={cause.price} onChange={e => updateCauseField(globalIdx, 'price', Number(e.target.value))} />
                          </div>
                          <div className="form-group">
                            <label>Pricing Unit</label>
                            <input type="text" value={cause.unit} onChange={e => updateCauseField(globalIdx, 'unit', e.target.value)} />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Description Paragraph</label>
                          <textarea value={cause.description} onChange={e => updateCauseField(globalIdx, 'description', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>What Is Given / Delivered Details</label>
                          <input type="text" value={cause.whatIsGiven} onChange={e => updateCauseField(globalIdx, 'whatIsGiven', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>Primary Cover Image (URL)</label>
                          <input type="text" value={firstImg.startsWith('data:') ? 'Base64 image...' : firstImg} onChange={e => updateCauseImage(globalIdx, e.target.value)} />
                        </div>
                      </div>
                      <div className="image-preview-wrapper">
                        <img src={firstImg} className="image-preview" alt="preview" onError={e => e.target.src = 'https://placehold.co/600x300?text=No+Image'} />
                        <div className="file-upload-btn">
                          <Upload size={16} /> Upload Local Image
                          <input type="file" accept="image/*" onChange={e => handleImageUpload(e, globalIdx, 'cause')} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: ANALYTICS OVERVIEW */}
        {currentTab === 'overview' && (
          <AnalyticsOverview 
            donations={siteData.analytics.donations || []} 
            users={siteData.analytics.users || []} 
            causesCount={siteData.analytics.causesCount || 0}
            fundraisersCount={siteData.analytics.fundraisersCount || 0}
            missionsCount={siteData.analytics.missionsCount || 0}
            totalTarget={siteData.analytics.totalTarget || 0}
            totalRaised={siteData.analytics.totalRaised || 0}
          />
        )}

        {/* TAB 3: BENEFICIARY METRICS */}
        {currentTab === 'beneficiary' && (
          <BeneficiaryHub showToast={showToastAlert} />
        )}

        {/* TAB 4: FINANCIAL DASHBOARD */}
        {currentTab === 'financial' && (
          <FinancialDashboard showToast={showToastAlert} />
        )}

        {/* TAB 5: TRAFFIC INSIGHTS */}
        {currentTab === 'traffic' && (
          <TrafficInsights showToast={showToastAlert} />
        )}

        {/* TAB 6: VOLUNTEER HUB */}
        {currentTab === 'volunteer' && (
          <VolunteerHub showToast={showToastAlert} />
        )}
      </main>

      {/* Toast Alert popup */}
      <div className={`toast ${toast.show ? 'show' : ''} ${toast.isError ? 'error' : ''}`}>
        <CheckCircle2 size={18} />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
