'use client';
 
import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import Link from 'next/link';

// Central API Helpers
import { contentApi } from '@/services/contentApi';
import { volunteerApi } from '@/services/volunteerApi';

// Atoms, Molecules & Organisms
import Button from '@/components/atoms/Button';
import CheckoutModal from '@/components/organisms/CheckoutModal';
import HeroCarousel from '@/components/organisms/HeroCarousel';
import MissionsGrid from '@/components/organisms/MissionsGrid';
import FundraisersGrid from '@/components/organisms/FundraisersGrid';
import VolunteerShowcase from '@/components/organisms/VolunteerShowcase';
import FaqAccordion from '@/components/organisms/FaqAccordion';

import { blogs } from '@/lib/blogs';

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  
  // Checkout Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [checkoutCampaign, setCheckoutCampaign] = useState({ title: '', id: '' });
  const [activeBlogSlide, setActiveBlogSlide] = useState(0);

  // Volunteer Section Form State
  const [volForm, setVolForm] = useState({ name: '', email: '', phone: '', skills: [] });
  const [volSubmitting, setVolSubmitting] = useState(false);
  const [volSuccess, setVolSuccess] = useState(false);
  const [volError, setVolError] = useState(null);

  // Dynamic state loaded from content API
  const [isLoading, setIsLoading] = useState(true);
  const [currentVersion, setCurrentVersion] = useState(null);
  const [blogPostsList, setBlogPostsList] = useState(blogs);
  const [slides, setSlides] = useState([
    {
      title: 'Feed Sick & Abandoned Stray Cows',
      text: 'Provide fresh green fodder, clean water, and shelter construction support to 500+ abandoned cows daily at our cooperative gaushalas.',
      image: '/FD1.jpg',
      campaignId: 'cause_cow_feed',
      btnText: 'Sponsor Green Fodder'
    }
  ]);

  const [monthlyMissions, setMonthlyMissions] = useState([
    {
      title: 'Cow Shelter & Fodder Supplies',
      text: 'Join monthly donors who sponsor fresh green grass, medical care, and maintenance for rescue sheds.',
      raised: 15400,
      target: 50000,
      campaignId: 'mission_cow_shelter',
      image: '/FD2.jpg'
    }
  ]);

  const [fundraisers, setFundraisers] = useState([
    {
      title: 'Emergency Fodder Stockpile Drive',
      text: 'Urgent dry fodder and water supply construction needed before summer. Support 400 cattle in severe drought.',
      image: '/FD3.jpg',
      raised: 82500,
      target: 200000,
      donors: 142,
      daysLeft: 25,
      campaignId: 'fund_elderly_grains',
    }
  ]);

  // Load content overrides from backend API
  useEffect(() => {
    let active = true;

    const loadInitialData = async () => {
      try {
        // Fetch current version
        const verRes = await fetch('http://localhost:5000/api/content/version');
        const verData = await verRes.json();
        if (active) setCurrentVersion(verData.version);

        // Fetch full content
        const data = await contentApi.fetchContent();
        if (active) {
          if (data.slides && data.slides.length > 0) setSlides(data.slides);
          if (data.monthlyMissions && data.monthlyMissions.length > 0) setMonthlyMissions(data.monthlyMissions);
          if (data.fundraisers && data.fundraisers.length > 0) setFundraisers(data.fundraisers);
          if (data.blogPosts && data.blogPosts.length > 0) setBlogPostsList(data.blogPosts);
          setIsLoading(false);
        }
      } catch (err) {
        console.warn('Using local fallback config:', err);
        if (active) setIsLoading(false);
      }
    };

    loadInitialData();
    return () => { active = false; };
  }, []);

  // Content Version Polling for Instant Sync
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch('http://localhost:5000/api/content/version');
        const data = await res.json();
        // Sync state instantly if version has changed
        if (currentVersion !== null && data.version !== currentVersion) {
          console.log('Content updated on server. Syncing state...');
          const contentData = await contentApi.fetchContent();
          if (contentData.slides && contentData.slides.length > 0) setSlides(contentData.slides);
          if (contentData.monthlyMissions && contentData.monthlyMissions.length > 0) setMonthlyMissions(contentData.monthlyMissions);
          if (contentData.fundraisers && contentData.fundraisers.length > 0) setFundraisers(contentData.fundraisers);
          if (contentData.blogPosts && contentData.blogPosts.length > 0) setBlogPostsList(contentData.blogPosts);
          setCurrentVersion(data.version);
        }
      } catch (err) {
        console.warn('Content sync polling failed:', err);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [currentVersion]);

  // Auto scroll carousel slides
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const triggerDonation = (campaignTitle, campaignId) => {
    setCheckoutCampaign({ title: campaignTitle, id: campaignId });
    setIsModalOpen(true);
  };

  const handleVolSubmit = async (e) => {
    e.preventDefault();
    if (!volForm.name || !volForm.email || !volForm.phone) {
      setVolError('Please fill in all required fields.');
      return;
    }
    try {
      setVolSubmitting(true);
      setVolError(null);
      const data = await volunteerApi.registerVolunteer(volForm);
      if (data.success) {
        setVolSuccess(true);
        setVolForm({ name: '', email: '', phone: '', skills: [] });
      } else {
        throw new Error(data.error || 'Registration failed');
      }
    } catch (err) {
      setVolError(err.message || 'Could not connect to backend server.');
    } finally {
      setVolSubmitting(false);
    }
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div>
      {/* 1. Hero Banner Carousel / Skeleton Loader */}
      {isLoading ? (
        <div className="heroSkeleton" style={{
          height: '70vh',
          minHeight: '500px',
          background: 'linear-gradient(135deg, #0b0f19 0%, #111827 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          color: 'var(--white)',
          textAlign: 'center'
        }}>
          <div className="skeletonSpinner" style={{
            width: '40px',
            height: '40px',
            border: '3px solid rgba(255,255,255,0.1)',
            borderTop: '3px solid var(--accent)',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <span style={{ fontSize: '0.9rem', color: 'var(--gray-400)', letterSpacing: '0.05em' }}>Loading Campaigns...</span>
        </div>
      ) : (
        <HeroCarousel 
          slides={slides} 
          activeSlide={activeSlide} 
          setActiveSlide={setActiveSlide} 
          triggerDonation={triggerDonation} 
        />
      )}

      {/* 2. Recent Donors Feed / Ticker */}
      <section className="tickerSection">
        <div className="tickerWrapper">
          {Array(2).fill([
            { name: 'Saravanan P', amount: '₹1,500' },
            { name: 'Aditi Sharma', amount: '₹500' },
            { name: 'Vikram Seth', amount: '₹5,000' },
            { name: 'Priya Patel', amount: '₹2,000' },
            { name: 'Karthik Raja', amount: '₹1,000' },
            { name: 'Ananya Roy', amount: '₹10,000' }
          ]).flat().map((donor, idx) => (
            <span key={idx} className="tickerItem">
              <strong style={{ marginRight: '6px' }}>{donor.name}</strong> contributed {donor.amount}
            </span>
          ))}
        </div>
      </section>

      {/* 3. Give Monthly Missions Organism */}
      <MissionsGrid 
        monthlyMissions={monthlyMissions} 
        triggerDonation={triggerDonation} 
      />

      {/* 4. Support a Fundraiser Case Organism */}
      <FundraisersGrid 
        fundraisers={fundraisers} 
        triggerDonation={triggerDonation} 
      />

      {/* 5. Our Trusted NGO Partners */}
      <section className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '32px' }}>
            Our Trusted NGO Partners
          </h2>
          <div className="partnersSection">
            <div className="partnersWrapper">
              {Array(3).fill([
                'GiveIndia',
                'Goonj',
                'Akshaya Patra',
                'HelpAge India',
                'Cry Org'
              ]).flat().map((partner, idx) => (
                <div key={idx} className="partnerLogo">{partner}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What Our Donors Say</h2>
          <p className="section-subtitle">Real experiences from members who have transformed lives through our platform.</p>
          
          <div className="grid" style={{ marginTop: '40px' }}>
            <div style={{ backgroundColor: 'var(--white)', padding: '32px', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)', position: 'relative' }}>
              <Quote size={32} color="var(--primary-light)" fill="var(--primary-light)" style={{ position: 'absolute', top: '24px', left: '24px', zIndex: '1' }} />
              <p style={{ fontStyle: 'italic', position: 'relative', zIndex: '2', color: 'var(--dark-light)', marginBottom: '24px' }}>
                "Donating on this platform is incredibly simple. The Razorpay modal makes it fast to complete the transactions, and the verification confirmation gives me peace of mind."
              </p>
              <strong>- Ramesh Kumar, Bengaluru</strong>
            </div>

            <div style={{ backgroundColor: 'var(--white)', padding: '32px', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)', position: 'relative' }}>
              <Quote size={32} color="var(--primary-light)" fill="var(--primary-light)" style={{ position: 'absolute', top: '24px', left: '24px', zIndex: '1' }} />
              <p style={{ fontStyle: 'italic', position: 'relative', zIndex: '2', color: 'var(--dark-light)', marginBottom: '24px' }}>
                "I signed up for the Monthly Mission for school mid-day meals. Knowing that my contribution feeds children at school month after month feels truly rewarding."
              </p>
              <strong>- Deepa Krishnan, Chennai</strong>
            </div>

            <div style={{ backgroundColor: 'var(--white)', padding: '32px', borderRadius: 'var(--radius)', border: '1px solid var(--gray-200)', position: 'relative' }}>
              <Quote size={32} color="var(--primary-light)" fill="var(--primary-light)" style={{ position: 'absolute', top: '24px', left: '24px', zIndex: '1' }} />
              <p style={{ fontStyle: 'italic', position: 'relative', zIndex: '2', color: 'var(--dark-light)', marginBottom: '24px' }}>
                "When our local community kitchen needed urgent grain stockpiling during the heavy rains, we setup a page here. Razorpay signature checks kept our funds safe and quick to clear."
              </p>
              <strong>- Saravanan P, Coimbatore</strong>
            </div>
          </div>
        </div>
      </section>
 
      {/* Blog Section */}
      <section id="blog" className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <div className="blogLayout">
            <div className="blogLeft">
              <h2 className="blogHeadingTitle">Blog</h2>
              <p className="blogHeadingSub">
                Packed with information, initiatives and impact of the social sector
              </p>
              <Link href="/blog">
                <Button variant="outline" className="blogLearnMoreBtn">
                  Learn More
                </Button>
              </Link>
            </div>

            <div className="blogRight">
              <div className="blogCardsGrid">
                {blogPostsList.slice(activeBlogSlide * 2, activeBlogSlide * 2 + 2).map((post) => (
                  <Link href={`/blog/${post.slug}`} key={post.slug} className="blogCardLink">
                    <div className="blogCard">
                      <div className="blogCardImageWrapper">
                        <img src={post.image} alt={post.title} className="blogCardImg" />
                      </div>
                      <div className="blogCardBody">
                        <h3 className="blogCardTitle">{post.title}</h3>
                        <span className="blogCardDate">{post.date}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              <div className="blogDots">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    className={`blogDot ${idx === activeBlogSlide ? 'blogDotActive' : ''}`}
                    onClick={() => setActiveBlogSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 Volunteer Showcase & Registration Organism */}
      <VolunteerShowcase 
        volForm={volForm} 
        setVolForm={setVolForm} 
        volSubmitting={volSubmitting} 
        volSuccess={volSuccess} 
        setVolSuccess={setVolSuccess} 
        volError={volError} 
        handleVolSubmit={handleVolSubmit} 
      />

      {/* 7. FAQ Accordion Organism */}
      <FaqAccordion 
        openFaq={openFaq} 
        toggleFaq={toggleFaq} 
      />

      {/* 8. Donation Checkout Trigger Modal */}
      <CheckoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        campaignTitle={checkoutCampaign.title}
        campaignId={checkoutCampaign.id}
      />
    </div>
  );
}
