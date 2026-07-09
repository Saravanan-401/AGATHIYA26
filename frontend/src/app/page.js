'use client';
 
import React, { useState, useEffect } from 'react';
import { Heart, Users, Calendar, HelpCircle, ChevronDown, ChevronUp, Quote, HeartHandshake, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/button';
import Card from '@/components/ui/card';
import CheckoutModal from '@/components/checkout/checkout-modal';
import { blogs } from '@/lib/blogs';
import styles from './page.module.css';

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

  const handleVolSubmit = async (e) => {
    e.preventDefault();
    if (!volForm.name || !volForm.email || !volForm.phone) {
      setVolError('Please fill in all required fields.');
      return;
    }
    try {
      setVolSubmitting(true);
      setVolError(null);
      const res = await fetch('http://localhost:5000/api/volunteer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(volForm)
      });
      const data = await res.json();
      if (res.ok && data.success) {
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

  // Dynamic state loaded from the Admin Content API (with static defaults as fallbacks)
  const [slides, setSlides] = useState([
    {
      title: 'Feed a Hungry Child Today',
      text: 'Over 1.4 million children in India sleep hungry every night. Your small support can provide them with nutritious mid-day meals at school.',
      image: '/FD1.jpg',
      campaignId: 'food_children_01',
      btnText: 'Share a Meal'
    },
    {
      title: 'Support Slum Community Kitchens',
      text: 'Help us run community kitchens that serve hot, wholesome meals to homeless families and daily wage earners.',
      image: '/FD2.jpg',
      campaignId: 'food_kitchen_02',
      btnText: 'Feed the Hungry'
    },
    {
      title: 'Provide Dry Grocery Kits to Elderly Widows',
      text: 'Support abandoned senior citizens by funding monthly ration kits containing rice, wheat, oil, and lentils.',
      image: '/FD3.jpg',
      campaignId: 'food_elders_03',
      btnText: 'Sponsor a Ration Kit'
    }
  ]);

  const [monthlyMissions, setMonthlyMissions] = useState([
    {
      title: 'School Mid-Day Meals',
      text: 'Fund freshly cooked lunches for children in rural primary schools to increase enrollment and health.',
      raised: 780000,
      target: 1000000,
      campaignId: 'monthly_school_lunch',
      image: '/FD1.jpg'
    },
    {
      title: 'Slum Feeding Missions',
      text: 'Sponsor warm dinner boxes distributed by volunteers in high-density urban slums.',
      raised: 420000,
      target: 500000,
      campaignId: 'monthly_slum_feed',
      image: '/FD2.jpg'
    },
    {
      title: 'Malnutrition Recovery Care',
      text: 'Provide high-protein formulas and therapeutic nutritional kits to babies suffering from severe wasting.',
      raised: 920000,
      target: 1200000,
      campaignId: 'monthly_malnutrition',
      image: '/FD3.jpg'
    }
  ]);

  const [fundraisers, setFundraisers] = useState([
    {
      title: 'Feed 500 Homeless Families in Delhi Slums for 6 Months',
      text: 'Our team is launching a daily food van to serve hot meals. We need dry ingredients and cooking fuels to run this program.',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=600&auto=format&fit=crop',
      raised: 680000,
      target: 1500000,
      donors: 324,
      daysLeft: 12,
      campaignId: 'fund_delhi_slum_feed',
    },
    {
      title: 'Emergency Food Relief for Flood-Hit Families in Assam',
      text: 'Recent heavy floods have stranded thousands. Help us deliver ready-to-eat food packets containing biscuits, dates, and clean water.',
      image: 'https://images.unsplash.com/photo-1489659639091-8b687bc4386e?q=80&w=600&auto=format&fit=crop',
      raised: 450000,
      target: 800000,
      donors: 198,
      daysLeft: 8,
      campaignId: 'fund_assam_relief',
    },
    {
      title: 'Support Old Age Shelter Community Grain Stockpile',
      text: 'We are raising funds to secure a 1-year grain supply (rice, wheat, pulses) for 120 elderly residents in our care home.',
      image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=600&auto=format&fit=crop',
      raised: 350000,
      target: 1000000,
      donors: 145,
      daysLeft: 25,
      campaignId: 'fund_elderly_grains',
    }
  ]);

  // Load content overrides from backend API
  useEffect(() => {
    let active = true;
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        if (!active) return;
        if (data.slides && data.slides.length > 0) setSlides(data.slides);
        if (data.monthlyMissions && data.monthlyMissions.length > 0) setMonthlyMissions(data.monthlyMissions);
        if (data.fundraisers && data.fundraisers.length > 0) setFundraisers(data.fundraisers);
      })
      .catch(err => console.warn('Using local fallback config:', err));
    return () => { active = false; };
  }, []);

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

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div>
      {/* 1. Hero Banner Carousel */}
      <section className={styles.hero}>
        {slides.map((slide, index) => (
          <div
            key={slide.campaignId}
            className={`${styles.heroSlide} ${index === activeSlide ? styles.heroSlideActive : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className={styles.heroOverlay} />
            <div className="container">
              <div className={styles.heroContent}>
                <span className="badge badge-primary" style={{ marginBottom: '16px' }}>Active Mission</span>
                <h1 className={styles.heroTitle}>{slide.title}</h1>
                <p className={styles.heroText}>{slide.text}</p>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => triggerDonation(slide.title, slide.campaignId)}
                >
                  {slide.btnText} <Heart size={16} fill="currentColor" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        <div className={styles.heroControls}>
          {slides.map((_, index) => (
            <button
              key={index}
              className={`${styles.heroDot} ${index === activeSlide ? styles.heroDotActive : ''}`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Recent Donors Feed / Ticker */}
      <section className={styles.tickerSection}>
        <div className={styles.tickerWrapper}>
          {Array(2).fill([
            { name: 'Saravanan P', amount: '₹1,500' },
            { name: 'Aditi Sharma', amount: '₹500' },
            { name: 'Vikram Seth', amount: '₹5,000' },
            { name: 'Priya Patel', amount: '₹2,000' },
            { name: 'Karthik Raja', amount: '₹1,000' },
            { name: 'Ananya Roy', amount: '₹10,000' }
          ]).flat().map((donor, idx) => (
            <span key={idx} className={styles.tickerItem}>
              <Heart size={14} fill="var(--accent)" className={styles.tickerHeart} />
              <strong>{donor.name}</strong> contributed {donor.amount} to daily missions
            </span>
          ))}
        </div>
      </section>

      {/* 3. Give Monthly Missions Section */}
      <section id="give-monthly" className="section" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <h2 className="section-title">Give Monthly Missions</h2>
          <p className="section-subtitle">
            Join 50,000+ donors who contribute a small amount monthly to make systemic changes in child education, health, and elder care.
          </p>

          <div className={styles.grid}>
            {monthlyMissions.map((mission) => {
              const percent = Math.min(Math.round((mission.raised / mission.target) * 100), 100);
              // Radius is 24, circumference is 150.8
              const strokeOffset = 150.8 - (percent / 100) * 150.8;

              return (
                <Card
                  key={mission.campaignId}
                  imageSrc={mission.image}
                  imageAlt={mission.title}
                  badgeText="Monthly Mission"
                  badgeVariant="secondary"
                  title={mission.title}
                  footer={
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => triggerDonation(mission.title, mission.campaignId)}
                    >
                      Subscribe Monthly
                    </Button>
                  }
                >
                  <p style={{ fontSize: '0.9rem', color: 'var(--dark-light)', minHeight: '80px', marginBottom: '16px' }}>
                    {mission.text}
                  </p>

                  <div className={styles.monthlyMeta}>
                    <div className={styles.monthlyMetaStats}>
                      <span className={styles.metaLabel}>Campaign Goal</span>
                      <span className={styles.metaValue}>₹{mission.target.toLocaleString('en-IN')}</span>
                      <span className={styles.metaSub}>Raised: ₹{mission.raised.toLocaleString('en-IN')}</span>
                    </div>

                    <div className={styles.progressCircleSmall}>
                      <svg width="70" height="70" className={styles.svgCircleSmall}>
                        <circle cx="35" cy="35" r="24" className={styles.circleBgSmall} />
                        <circle
                          cx="35"
                          cy="35"
                          r="24"
                          className={styles.circleValueSmall}
                          style={{ strokeDashoffset: strokeOffset }}
                        />
                      </svg>
                      <div className={styles.progressTextSmall}>{percent}%</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Support a Fundraiser Case Section */}
      <section id="fundraisers" className="section">
        <div className="container">
          <h2 className="section-title">Support Active Fundraisers</h2>
          <p className="section-subtitle">
            These are urgent, verified campaigns from individuals and local NGOs requiring life-saving support immediately.
          </p>

          <div className={styles.grid}>
            {fundraisers.map((caseItem) => {
              const percent = Math.min(Math.round((caseItem.raised / caseItem.target) * 100), 100);

              return (
                <Card
                  key={caseItem.campaignId}
                  imageSrc={caseItem.image}
                  imageAlt={caseItem.title}
                  badgeText="Urgent Aid"
                  badgeVariant="success"
                  title={caseItem.title}
                  footer={
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => triggerDonation(caseItem.title, caseItem.campaignId)}
                    >
                      Donate Now
                    </Button>
                  }
                >
                  <p style={{ fontSize: '0.9rem', color: 'var(--dark-light)', minHeight: '80px', marginBottom: '16px' }}>
                    {caseItem.text}
                  </p>

                  <div className={styles.fundraiserMeta}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Users size={14} /> {caseItem.donors} Donors
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> {caseItem.daysLeft} Days Left
                    </span>
                  </div>

                  <div className={styles.progressBarOuter}>
                    <div className={styles.progressBarInner} style={{ width: `${percent}%` }} />
                  </div>

                  <div className={styles.raisedStats}>
                    <div className={styles.statRaised}>
                      Raised ₹{caseItem.raised.toLocaleString('en-IN')}
                    </div>
                    <div className={styles.statTarget}>
                      Goal: ₹{caseItem.target.toLocaleString('en-IN')}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Trusted NGO Partners Carousel / Row */}
      <section className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <h2 className="section-title" style={{ fontSize: '1.6rem', marginBottom: '32px' }}>
            Our Trusted NGO Partners
          </h2>
          <div className={styles.partnersSection}>
            <div className={styles.partnersWrapper}>
              {Array(3).fill([
                'GiveIndia',
                'Goonj',
                'Akshaya Patra',
                'HelpAge India',
                'Cry Org'
              ]).flat().map((partner, idx) => (
                <div key={idx} className={styles.partnerLogo}>{partner}</div>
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
          
          <div className={styles.grid} style={{ marginTop: '40px' }}>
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
          <div className={styles.blogLayout}>
            {/* Left side: Heading */}
            <div className={styles.blogLeft}>
              <h2 className={styles.blogHeadingTitle}>Blog</h2>
              <p className={styles.blogHeadingSub}>
                Packed with information, initiatives and impact of the social sector
              </p>
              <Link href="/blog">
                <Button variant="outline" className={styles.blogLearnMoreBtn}>
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Right side: Cards */}
            <div className={styles.blogRight}>
              <div className={styles.blogCardsGrid}>
                {blogs.slice(activeBlogSlide * 2, activeBlogSlide * 2 + 2).map((post) => (
                  <Link href={`/blog/${post.slug}`} key={post.slug} className={styles.blogCardLink}>
                    <div className={styles.blogCard}>
                      <div className={styles.blogCardImageWrapper}>
                        <img src={post.image} alt={post.title} className={styles.blogCardImg} />
                      </div>
                      <div className={styles.blogCardBody}>
                        <h3 className={styles.blogCardTitle}>{post.title}</h3>
                        <span className={styles.blogCardDate}>{post.date}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              
              {/* Pagination Dots */}
              <div className={styles.blogDots}>
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    className={`${styles.blogDot} ${idx === activeBlogSlide ? styles.blogDotActive : ''}`}
                    onClick={() => setActiveBlogSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.5 Volunteer Showcase & Registration Section */}
      <section id="volunteer-section" className="section" style={{ backgroundColor: 'var(--gray-50)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <div className={styles.volunteerSplit}>
            {/* Left Column: Volunteer Cards */}
            <div className={styles.volunteerLeft}>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '16px', marginLeft: 0 }}>Meet Our Active Volunteers</h2>
              <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0, marginBottom: '32px' }}>
                Our dedicated volunteers provide shelter care, rescue logistics, and outreach support.
              </p>
              
              <div className={styles.volCardsList}>
                {[
                  {
                    name: 'Ramesh Kumar',
                    role: 'Animal Rescue Coordinator',
                    joined: 'Joined May 2025',
                    quote: 'Helping abandoned animals brings deep fulfillment to my weekends.',
                    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
                  },
                  {
                    name: 'Priya Sharma',
                    role: 'Outreach & Partnerships',
                    joined: 'Joined Aug 2025',
                    quote: 'Raising awareness for animal welfare has connected me with a compassionate team.',
                    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
                  }
                ].map((vol, idx) => (
                  <div key={idx} className={styles.homeVolCard}>
                    <img 
                      src={vol.img} 
                      alt={vol.name} 
                      className={styles.homeVolAvatar}
                      onError={(e) => {
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(vol.name)}&background=16a34a&color=fff`;
                      }}
                    />
                    <div>
                      <h4 className={styles.homeVolName}>{vol.name}</h4>
                      <div className={styles.homeVolRole}>{vol.role}</div>
                      <div className={styles.homeVolJoined}>{vol.joined}</div>
                      <p className={styles.homeVolQuote}>"{vol.quote}"</p>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '20px' }}>
                <Link href="/volunteer/dashboard" className={styles.volunteerLinkText}>
                  View Live Volunteer Dashboard & Stats →
                </Link>
              </div>
            </div>

            {/* Right Column: Registration Form */}
            <div className={styles.volunteerRight}>
              <div className={styles.volunteerFormCard}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                  <HeartHandshake size={28} style={{ color: 'var(--primary)' }} />
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Join Us as a Volunteer</h3>
                </div>
                
                {volSuccess ? (
                  <div style={{ textAlign: 'center', padding: '24px 0' }}>
                    <CheckCircle2 size={48} style={{ color: 'var(--primary)', marginBottom: '16px' }} />
                    <h4 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '8px' }}>Application Sent!</h4>
                    <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem' }}>Thank you for applying. Your application has been logged directly in the database.</p>
                    <Button variant="primary" style={{ marginTop: '16px' }} onClick={() => setVolSuccess(false)}>Apply for Another Role</Button>
                  </div>
                ) : (
                  <form onSubmit={handleVolSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {volError && (
                      <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fee2e2', color: '#ef4444', padding: '10px 14px', borderRadius: '6px', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <AlertCircle size={16} />
                        <span>{volError}</span>
                      </div>
                    )}
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gray-700)' }}>Full Name *</label>
                      <input 
                        type="text" 
                        placeholder="Enter your name..." 
                        value={volForm.name} 
                        onChange={e => setVolForm({ ...volForm, name: e.target.value })}
                        required
                        style={{ padding: '10px 14px', border: '1px solid var(--gray-300)', borderRadius: '6px', fontSize: '0.9rem', width: '100%' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gray-700)' }}>Mail ID (Email) *</label>
                      <input 
                        type="email" 
                        placeholder="you@example.com" 
                        value={volForm.email} 
                        onChange={e => setVolForm({ ...volForm, email: e.target.value })}
                        required
                        style={{ padding: '10px 14px', border: '1px solid var(--gray-300)', borderRadius: '6px', fontSize: '0.9rem', width: '100%' }}
                      />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gray-700)' }}>Contact Number *</label>
                      <input 
                        type="tel" 
                        placeholder="Enter your number..." 
                        value={volForm.phone} 
                        onChange={e => setVolForm({ ...volForm, phone: e.target.value })}
                        required
                        style={{ padding: '10px 14px', border: '1px solid var(--gray-300)', borderRadius: '6px', fontSize: '0.9rem', width: '100%' }}
                      />
                    </div>

                    <Button type="submit" variant="primary" disabled={volSubmitting} style={{ padding: '12px', marginTop: '10px', fontSize: '0.95rem' }}>
                      {volSubmitting ? 'Submitting request...' : 'Send Volunteer Request'}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Accordion Section */}
      <section id="faq" className="section" style={{ backgroundColor: 'var(--white)', borderTop: '1px solid var(--gray-200)' }}>
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about payments, signatures, and tax benefits.</p>

          <div className={styles.faqContainer}>
            {[
              {
                q: 'Is my donation tax-deductible?',
                a: 'Yes, most donations are eligible for a 50% tax exemption under Section 80G of the Income Tax Act. A receipt with an 80G validation hash will be sent directly to your registered email address.'
              },
              {
                q: 'How does Razorpay checkout function on this site?',
                a: 'When you click "Donate Now", we send your details to our server api to initiate a secure transaction ID with Razorpay. The Checkout SDK then opens their overlay widget where you can pay via UPI, Card, NetBanking, or Wallet.'
              },
              {
                q: 'How is payment signature verified?',
                a: 'To prevent tampering, Razorpay returns a unique payment hash signature. Our server uses your private key to run an HMAC SHA256 hashing check on that transaction, ensuring it is authentic before marking it successful.'
              },
              {
                q: 'Are there any platform fees?',
                a: 'We charge a 0% platform fee. 100% of your donation (excluding minor standard PG gateway charges) goes directly towards the targeted cause.'
              }
            ].map((faq, index) => (
              <div key={index} className={styles.faqItem}>
                <button className={styles.faqHeader} onClick={() => toggleFaq(index)}>
                  <span>{faq.q}</span>
                  {openFaq === index ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </button>
                {openFaq === index && (
                  <div className={styles.faqContent}>
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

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
