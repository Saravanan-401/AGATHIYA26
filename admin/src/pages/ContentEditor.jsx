import React, { useState } from 'react';
import Button from '../components/atoms/Button';
import SlideCard from '../components/molecules/SlideCard';
import MissionCard from '../components/molecules/MissionCard';
import FundraiserCard from '../components/molecules/FundraiserCard';
import CauseCard from '../components/molecules/CauseCard';
import BlogCard from '../components/molecules/BlogCard';
import FaqCard from '../components/molecules/FaqCard';
import PartnerCard from '../components/molecules/PartnerCard';
import { Plus, LayoutGrid, Sliders, Heart, Users, BookOpen, HelpCircle, Building } from 'lucide-react';

export default function ContentEditor({
  siteData,
  updateSlideField,
  updateMissionField,
  updateFundraiserField,
  updateCauseField,
  updateBlogField,
  addNewSlide,
  moveSlide,
  deleteSlide,
  addNewCause,
  deleteCause,
  addNewBlog,
  deleteBlog,
  addNewMission,
  deleteMission,
  addNewFundraiser,
  deleteFundraiser,
  updateFaqField,
  addNewFaq,
  deleteFaq,
  updatePartnerField,
  addNewPartner,
  deletePartner,
  onUpdateCauseImageAt,
  onAddCauseImage,
  onRemoveCauseImage,
  onCauseImageUploadAt,
  onNewImageUpload,
  handleImageUpload
}) {
  const [subTab, setSubTab] = useState('slides');
  const [causeSearch, setCauseSearch] = useState('');
  const [causeCategoryFilter, setCauseCategoryFilter] = useState('All');
  const [blogSearch, setBlogSearch] = useState('');

  // Filter Causes
  const filteredCauses = (siteData.causes || []).filter((cause) => {
    const matchesSearch = cause.title.toLowerCase().includes(causeSearch.toLowerCase());
    const matchesCategory = causeCategoryFilter === 'All' || cause.category === causeCategoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filter Blogs
  const filteredBlogs = (siteData.blogPosts || []).filter((post) => {
    return post.title.toLowerCase().includes(blogSearch.toLowerCase()) || 
           post.author.toLowerCase().includes(blogSearch.toLowerCase());
  });

  // Campaigns list for blog dropdown associations
  const allCampaigns = [
    ...(siteData.monthlyMissions || []).map(m => ({ campaignId: m.campaignId, title: `Mission: ${m.title}` })),
    ...(siteData.fundraisers || []).map(f => ({ campaignId: f.campaignId, title: `Fundraiser: ${f.title}` })),
    ...(siteData.slides || []).map(s => ({ campaignId: s.campaignId, title: `Slide: ${s.title}` }))
  ];

  const getSubTabStyle = (id) => ({
    padding: '12px 24px',
    borderRadius: '10px',
    border: 'none',
    fontWeight: 800,
    cursor: 'pointer',
    backgroundColor: subTab === id ? 'var(--primary)' : '#F1F5F9',
    color: subTab === id ? 'var(--white)' : 'var(--dark-light)',
    transition: 'all 0.2s ease',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: subTab === id ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
  });

  return (
    <div className="tab-content active">
      {/* Dynamic Sub-tab Selector Menu */}
      <div 
        className="cms-sub-tabs" 
        style={{ 
          display: 'flex', 
          gap: '12px', 
          marginBottom: '32px', 
          borderBottom: '1px solid var(--gray-200)', 
          paddingBottom: '16px',
          flexWrap: 'wrap'
        }}
      >
        <button style={getSubTabStyle('slides')} onClick={() => setSubTab('slides')}>
          <Sliders size={16} /> Carousel Slides
        </button>
        <button style={getSubTabStyle('missions')} onClick={() => setSubTab('missions')}>
          <Heart size={16} /> Monthly Campaigns
        </button>
        <button style={getSubTabStyle('fundraisers')} onClick={() => setSubTab('fundraisers')}>
          <Users size={16} /> Active Fundraisers
        </button>
        <button style={getSubTabStyle('causes')} onClick={() => setSubTab('causes')}>
          <LayoutGrid size={16} /> Causes Directory
        </button>
        <button style={getSubTabStyle('blogs')} onClick={() => setSubTab('blogs')}>
          <BookOpen size={16} /> Blog Posts
        </button>
        <button style={getSubTabStyle('faqs')} onClick={() => setSubTab('faqs')}>
          <HelpCircle size={16} /> FAQ Manager
        </button>
        <button style={getSubTabStyle('partners')} onClick={() => setSubTab('partners')}>
          <Building size={16} /> NGO Partners
        </button>
      </div>

      {/* 1. Carousel Slides Section */}
      {subTab === 'slides' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Homepage Carousel Slides</h3>
            <Button variant="primary" onClick={addNewSlide}>
              <Plus size={16} /> Add New Carousel Slide
            </Button>
          </div>
          <div className="cms-grid">
            {(siteData.slides || []).map((slide, idx) => (
              <SlideCard
                key={idx}
                slide={slide}
                idx={idx}
                totalSlides={(siteData.slides || []).length}
                onUpdateField={updateSlideField}
                onMove={moveSlide}
                onDelete={deleteSlide}
                onImageUpload={handleImageUpload}
              />
            ))}
          </div>
        </div>
      )}

      {/* 2. Monthly Campaigns Section */}
      {subTab === 'missions' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Give Monthly Campaigns</h3>
            <Button variant="primary" onClick={addNewMission}>
              <Plus size={16} /> Add New Monthly Campaign
            </Button>
          </div>
          <div className="cms-grid">
            {(siteData.monthlyMissions || []).map((mission, idx) => (
              <MissionCard
                key={idx}
                mission={mission}
                idx={idx}
                onUpdateField={updateMissionField}
                onDelete={deleteMission}
                onImageUpload={handleImageUpload}
              />
            ))}
          </div>
        </div>
      )}

      {/* 3. Active Fundraisers Section */}
      {subTab === 'fundraisers' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Active Verified Fundraisers</h3>
            <Button variant="primary" onClick={addNewFundraiser}>
              <Plus size={16} /> Add New Active Fundraiser
            </Button>
          </div>
          <div className="cms-grid">
            {(siteData.fundraisers || []).map((fund, idx) => (
              <FundraiserCard
                key={idx}
                fund={fund}
                idx={idx}
                onUpdateField={updateFundraiserField}
                onDelete={deleteFundraiser}
                onImageUpload={handleImageUpload}
              />
            ))}
          </div>
        </div>
      )}

      {/* 4. Charity Causes Section */}
      {subTab === 'causes' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Charity Causes Database</h3>
            <Button variant="primary" onClick={addNewCause}>
              <Plus size={16} /> Create New Cause Card
            </Button>
          </div>
          <div className="filter-bar" style={{ marginBottom: '20px' }}>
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
          </div>
          <div className="cms-grid">
            {filteredCauses.map((cause) => {
              const globalIdx = siteData.causes.findIndex(c => c.slug === cause.slug);
              return (
                <CauseCard
                  key={cause.slug}
                  cause={cause}
                  globalIdx={globalIdx}
                  onUpdateField={updateCauseField}
                  onDelete={deleteCause}
                  onUpdateImageAt={onUpdateCauseImageAt}
                  onAddImage={onAddCauseImage}
                  onRemoveImage={onRemoveCauseImage}
                  onImageUploadAt={onCauseImageUploadAt}
                  onNewImageUpload={onNewImageUpload}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Blog Posts Section */}
      {subTab === 'blogs' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Social Sector Blog Posts</h3>
            <Button variant="primary" onClick={addNewBlog}>
              <Plus size={16} /> Add New Blog Post
            </Button>
          </div>
          <div className="filter-bar" style={{ marginBottom: '20px' }}>
            <div style={{ flexGrow: 1, maxWidth: '400px', position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Search blogs by title or author..." 
                value={blogSearch} 
                onChange={e => setBlogSearch(e.target.value)} 
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>
          <div className="cms-grid">
            {filteredBlogs.map((post) => {
              const globalIdx = siteData.blogPosts.findIndex(b => b.slug === post.slug);
              return (
                <BlogCard
                  key={post.slug}
                  post={post}
                  globalIdx={globalIdx}
                  onUpdateField={updateBlogField}
                  onDelete={deleteBlog}
                  onImageUpload={handleImageUpload}
                  campaigns={allCampaigns}
                />
              );
            })}
          </div>
        </div>
      )}

      {/* 6. Frequently Asked Questions Section */}
      {subTab === 'faqs' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>Frequently Asked Questions (FAQ)</h3>
            <Button variant="primary" onClick={addNewFaq}>
              <Plus size={16} /> Add New FAQ Item
            </Button>
          </div>
          <div className="cms-grid">
            {(siteData.faqs || []).map((faq, idx) => (
              <FaqCard
                key={idx}
                faq={faq}
                idx={idx}
                onUpdateField={updateFaqField}
                onDelete={deleteFaq}
              />
            ))}
          </div>
        </div>
      )}

      {/* 7. NGO Partners Section */}
      {subTab === 'partners' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--dark)', margin: 0 }}>NGO Partners Logos Directory</h3>
            <Button variant="primary" onClick={addNewPartner}>
              <Plus size={16} /> Add New NGO Partner
            </Button>
          </div>
          <div className="cms-grid">
            {(siteData.partners || []).map((partner, idx) => (
              <PartnerCard
                key={idx}
                partner={partner}
                idx={idx}
                onUpdateField={updatePartnerField}
                onDelete={deletePartner}
                onImageUpload={handleImageUpload}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
