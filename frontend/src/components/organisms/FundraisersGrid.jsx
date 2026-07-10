import React, { useState, useEffect } from 'react';
import { Users, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '../molecules/Card';
import Button from '../atoms/Button';

export default function FundraisersGrid({ fundraisers = [], triggerDonation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, fundraisers.length - cardsToShow);

  const slideLeft = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const slideRight = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  if (fundraisers.length === 0) return null;

  const isSlider = fundraisers.length > 3;

  return (
    <section id="fundraisers" className="section">
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ flexGrow: 1, maxWidth: '800px' }}>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 8px 0' }}>Support Active Fundraisers</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
              These are urgent, verified campaigns from individuals and local NGOs requiring life-saving support immediately.
            </p>
          </div>

          {/* Navigation Controls */}
          {isSlider && (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button 
                onClick={slideLeft} 
                disabled={currentIndex === 0}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  border: '1px solid var(--gray-200)',
                  backgroundColor: 'var(--white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                  opacity: currentIndex === 0 ? 0.4 : 1,
                  transition: 'all 0.2s ease',
                  color: 'var(--dark)'
                }}
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={slideRight} 
                disabled={currentIndex >= maxIndex}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  border: '1px solid var(--gray-200)',
                  backgroundColor: 'var(--white)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: currentIndex >= maxIndex ? 'not-allowed' : 'pointer',
                  opacity: currentIndex >= maxIndex ? 0.4 : 1,
                  transition: 'all 0.2s ease',
                  color: 'var(--dark)'
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Layout Renderer */}
        {!isSlider ? (
          /* Normal Grid View */
          <div className="grid">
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

                  <div className="fundraiserMeta">
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Users size={14} /> {caseItem.donors} Donors
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> {caseItem.daysLeft} Days Left
                    </span>
                  </div>

                  <div className="progressBarOuter">
                    <div className="progressBarInner" style={{ width: `${percent}%` }} />
                  </div>

                  <div className="raisedStats">
                    <div className="statRaised">
                      Raised ₹{caseItem.raised.toLocaleString('en-IN')}
                    </div>
                    <div className="statTarget">
                      Goal: ₹{caseItem.target.toLocaleString('en-IN')}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          /* Dynamic Responsive Slider View */
          <div className="sliderViewport">
            <div className="sliderTrack" style={{ transform: `translateX(calc(-${currentIndex} * var(--slider-card-width)))` }}>
              {fundraisers.map((caseItem) => {
                const percent = Math.min(Math.round((caseItem.raised / caseItem.target) * 100), 100);
                return (
                  <div key={caseItem.campaignId} className="sliderCardItem">
                    <Card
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

                      <div className="fundraiserMeta">
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Users size={14} /> {caseItem.donors} Donors
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Calendar size={14} /> {caseItem.daysLeft} Days Left
                        </span>
                      </div>

                      <div className="progressBarOuter">
                        <div className="progressBarInner" style={{ width: `${percent}%` }} />
                      </div>

                      <div className="raisedStats">
                        <div className="statRaised">
                          Raised ₹{caseItem.raised.toLocaleString('en-IN')}
                        </div>
                        <div className="statTarget">
                          Goal: ₹{caseItem.target.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
