import React, { useState } from 'react';
import { 
  ShieldAlert, 
  KeyRound, 
  AlertCircle, 
  CheckCircle2 
} from 'lucide-react';

import { AdminProvider, useAdmin } from './context/AdminContext';

// Components & Layout
import AdminLayout from './components/templates/AdminLayout';
import Button from './components/atoms/Button';
import Input from './components/atoms/Input';

// Subpages
import ContentEditor from './pages/ContentEditor';
import AnalyticsOverview from './pages/AnalyticsOverview';
import BeneficiaryHub from './pages/BeneficiaryHub';
import TrafficInsights from './pages/TrafficInsights';
import VolunteerHub from './pages/VolunteerHub';
import FundingRequests from './pages/FundingRequests';

function DashboardInner() {
  const {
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
  } = useAdmin();

  // Local login form states
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [loginError, setLoginError] = useState(null);

  const handleLoginKey = (e) => {
    if (e.key === 'Enter') handleAuth();
  };

  const handleAuth = async () => {
    try {
      const success = await authenticateAdmin(adminUser, adminPass);
      if (!success) {
        setLoginError('Authentication Failed');
        setAdminPass('');
      } else {
        setLoginError(null);
      }
    } catch (err) {
      setLoginError(err.message || 'Could not reach backend server.');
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

  const updateCauseImageAt = (idx, imgIdx, value) => {
    const updated = [...siteData.causes];
    const slider = [...(updated[idx].sliderImages || [])];
    const grid = [...(updated[idx].gridImages || [])];
    slider[imgIdx] = value;
    grid[imgIdx] = value;
    updated[idx].sliderImages = slider;
    updated[idx].gridImages = grid;
    setSiteData({ ...siteData, causes: updated });
  };

  const addCauseImage = (idx, value) => {
    const updated = [...siteData.causes];
    const slider = [...(updated[idx].sliderImages || []), value];
    const grid = [...(updated[idx].gridImages || []), value];
    updated[idx].sliderImages = slider;
    updated[idx].gridImages = grid;
    setSiteData({ ...siteData, causes: updated });
  };

  const removeCauseImage = (idx, imgIdx) => {
    const updated = [...siteData.causes];
    const slider = (updated[idx].sliderImages || []).filter((_, i) => i !== imgIdx);
    const grid = (updated[idx].gridImages || []).filter((_, i) => i !== imgIdx);
    if (slider.length === 0) {
      alert('A cause must have at least one image.');
      return;
    }
    updated[idx].sliderImages = slider;
    updated[idx].gridImages = grid;
    setSiteData({ ...siteData, causes: updated });
  };

  const handleCauseImageUploadAt = (e, idx, imgIdx) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      updateCauseImageAt(idx, imgIdx, event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleNewCauseImageUpload = (e, idx) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      addCauseImage(idx, event.target.result);
    };
    reader.readAsDataURL(file);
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

  // --- DYNAMIC BLOGS ACTIONS ---
  const updateBlogField = (idx, field, value) => {
    const updated = [...siteData.blogPosts];
    updated[idx][field] = value;
    setSiteData({ ...siteData, blogPosts: updated });
  };

  const addNewBlog = () => {
    const title = prompt('Enter the title for the new Blog post:');
    if (!title) return;

    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (siteData.blogPosts.some(b => b.slug === slug)) {
      alert('A blog post with a similar slug already exists. Please choose a unique title.');
      return;
    }

    const updated = [
      {
        slug: slug,
        title: title,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        author: 'Super Admin',
        image: '/FD1.jpg',
        excerpt: 'Enter a short summary excerpt of the blog post here.',
        campaignId: '',
        campaignTitle: '',
        content: '<p>Enter your rich text HTML content paragraph here...</p>'
      },
      ...(siteData.blogPosts || [])
    ];
    setSiteData({ ...siteData, blogPosts: updated });
  };

  const deleteBlog = (slug) => {
    if (confirm(`Delete blog post [slug: ${slug}]?`)) {
      const updated = siteData.blogPosts.filter(b => b.slug !== slug);
      setSiteData({ ...siteData, blogPosts: updated });
    }
  };

  // --- DYNAMIC FAQs ACTIONS ---
  const updateFaqField = (idx, field, value) => {
    const updated = [...siteData.faqs];
    updated[idx][field] = value;
    setSiteData({ ...siteData, faqs: updated });
  };

  const addNewFaq = () => {
    const question = prompt('Enter the question for the new FAQ:');
    if (!question) return;

    const updated = [
      ...siteData.faqs,
      {
        question: question,
        answer: 'Enter the answer to this FAQ question here.'
      }
    ];
    setSiteData({ ...siteData, faqs: updated });
  };

  const deleteFaq = (idx) => {
    if (confirm(`Delete FAQ item #${idx + 1}?`)) {
      const updated = siteData.faqs.filter((_, i) => i !== idx);
      setSiteData({ ...siteData, faqs: updated });
    }
  };

  // --- DYNAMIC PARTNERS ACTIONS ---
  const updatePartnerField = (idx, field, value) => {
    const updated = [...siteData.partners];
    updated[idx][field] = value;
    setSiteData({ ...siteData, partners: updated });
  };

  const addNewPartner = () => {
    const name = prompt('Enter the name of the new NGO Partner:');
    if (!name) return;

    const updated = [
      ...siteData.partners,
      {
        name: name,
        image: 'https://placehold.co/150x80?text=' + encodeURIComponent(name)
      }
    ];
    setSiteData({ ...siteData, partners: updated });
  };

  const deletePartner = (idx) => {
    if (confirm(`Delete NGO Partner "${siteData.partners[idx].name}"?`)) {
      const updated = siteData.partners.filter((_, i) => i !== idx);
      setSiteData({ ...siteData, partners: updated });
    }
  };

  // --- DYNAMIC CAMPAIGNS & FUNDRAISERS ACTIONS ---
  const addNewMission = () => {
    const title = prompt('Enter the title for the new Monthly Campaign:');
    if (!title) return;

    const campaignId = 'mission_' + title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^-|-$)/g, '');
    if (siteData.monthlyMissions.some(m => m.campaignId === campaignId)) {
      alert('A campaign with a similar ID already exists. Please choose a unique title.');
      return;
    }

    const updated = [
      ...siteData.monthlyMissions,
      {
        title: title,
        text: 'Enter a detailed description of the monthly campaign here.',
        raised: 0,
        target: 50000,
        campaignId: campaignId,
        image: '/FD2.jpg'
      }
    ];
    setSiteData({ ...siteData, monthlyMissions: updated });
  };

  const deleteMission = (campaignId) => {
    if (confirm(`Delete monthly campaign [ID: ${campaignId}]?`)) {
      const updated = siteData.monthlyMissions.filter(m => m.campaignId !== campaignId);
      setSiteData({ ...siteData, monthlyMissions: updated });
    }
  };

  const addNewFundraiser = () => {
    const title = prompt('Enter the title for the new Active Fundraiser:');
    if (!title) return;

    const campaignId = 'fund_' + title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/(^-|-$)/g, '');
    if (siteData.fundraisers.some(f => f.campaignId === campaignId)) {
      alert('A fundraiser with a similar ID already exists. Please choose a unique title.');
      return;
    }

    const updated = [
      ...siteData.fundraisers,
      {
        title: title,
        text: 'Enter a detailed description of the active fundraiser here.',
        raised: 0,
        target: 100000,
        donors: 0,
        daysLeft: 30,
        campaignId: campaignId,
        image: '/FD3.jpg'
      }
    ];
    setSiteData({ ...siteData, fundraisers: updated });
  };

  const deleteFundraiser = (campaignId) => {
    if (confirm(`Delete active fundraiser [ID: ${campaignId}]?`)) {
      const updated = siteData.fundraisers.filter(f => f.campaignId !== campaignId);
      setSiteData({ ...siteData, fundraisers: updated });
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
      else if (type === 'blog') updateBlogField(idx, 'image', base64);
      else if (type === 'cause') addCauseImage(idx, base64);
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
          
          <Input 
            label="Super Admin Username"
            type="text" 
            placeholder="Enter username..." 
            value={adminUser} 
            onChange={e => setAdminUser(e.target.value)} 
            onKeyDown={handleLoginKey}
          />
          
          <Input 
            label="Security Password"
            type="password" 
            placeholder="••••••" 
            value={adminPass} 
            onChange={e => setAdminPass(e.target.value)} 
            onKeyDown={handleLoginKey}
          />
          
          <Button variant="primary" onClick={handleAuth} style={{ width: '100%', padding: '14px', marginTop: '10px' }}>
            <KeyRound size={16} /> Authenticate Session
          </Button>
        </div>
      </div>
    );
  }

  return (
    <AdminLayout
      currentTab={currentTab}
      setCurrentTab={setCurrentTab}
      isConnected={isConnected}
      connectionText={connectionText}
      onLogout={logOutAdmin}
      onSaveAll={saveAllChanges}
      saveButtonText={saving ? 'Saving...' : 'Save All Changes'}
    >
      {/* TAB 1: WEBSITE CONTENT EDITOR */}
      {currentTab === 'editor' && (
        <ContentEditor
          siteData={siteData}
          updateSlideField={updateSlideField}
          updateMissionField={updateMissionField}
          updateFundraiserField={updateFundraiserField}
          updateCauseField={updateCauseField}
          updateBlogField={updateBlogField}
          updateFaqField={updateFaqField}
          updatePartnerField={updatePartnerField}
          addNewSlide={addNewSlide}
          moveSlide={moveSlide}
          deleteSlide={deleteSlide}
          addNewCause={addNewCause}
          deleteCause={deleteCause}
          addNewBlog={addNewBlog}
          deleteBlog={deleteBlog}
          addNewMission={addNewMission}
          deleteMission={deleteMission}
          addNewFundraiser={addNewFundraiser}
          deleteFundraiser={deleteFundraiser}
          addNewFaq={addNewFaq}
          deleteFaq={deleteFaq}
          addNewPartner={addNewPartner}
          deletePartner={deletePartner}
          onUpdateCauseImageAt={updateCauseImageAt}
          onAddCauseImage={addCauseImage}
          onRemoveCauseImage={removeCauseImage}
          onCauseImageUploadAt={handleCauseImageUploadAt}
          onNewCauseImageUpload={handleNewCauseImageUpload}
          handleImageUpload={handleImageUpload}
        />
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


      {/* TAB 5: TRAFFIC INSIGHTS */}
      {currentTab === 'traffic' && (
        <TrafficInsights showToast={showToastAlert} />
      )}

      {/* TAB 5: VOLUNTEER HUB */}
      {currentTab === 'volunteer' && (
        <VolunteerHub showToast={showToastAlert} />
      )}

      {/* TAB 6: ASSISTANCE REQUESTS */}
      {currentTab === 'funding' && (
        <FundingRequests showToast={showToastAlert} />
      )}

      {/* Toast Alert popup */}
      <div className={`toast ${toast.show ? 'show' : ''} ${toast.isError ? 'error' : ''}`}>
        <CheckCircle2 size={18} />
        <span>{toast.message}</span>
      </div>
    </AdminLayout>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <DashboardInner />
    </AdminProvider>
  );
}
