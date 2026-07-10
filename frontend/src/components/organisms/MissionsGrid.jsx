import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function MissionsGrid({ monthlyMissions = [], triggerDonation }) {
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

  const maxIndex = Math.max(0, monthlyMissions.length - cardsToShow);

  const slideLeft = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const slideRight = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  // If there are no missions
  if (monthlyMissions.length === 0) return null;

  const isSlider = monthlyMissions.length > 3;

  return (
    <section id="give-monthly" className="section" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ flexGrow: 1, maxWidth: '800px' }}>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 8px 0' }}>Give Monthly Missions</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0 }}>
              Join 50,000+ donors who contribute a small amount monthly to make systemic changes in child education, health, and elder care.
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
            {monthlyMissions.map((mission) => {
              const percent = Math.min(Math.round((mission.raised / mission.target) * 100), 100);
              return (
                <div key={mission.campaignId} className="missionCard">
                  <div className="missionCardImageWrapper">
                    <img src={mission.image} alt={mission.title} className="missionCardImage" />
                    <div className="missionCardImageOverlay">
                      <p className="missionCardImageBadge">Monthly Support</p>
                    </div>
                  </div>

                  <div className="missionCardDividerRow">
                    <p className="missionCardStatus">
                      <span className="missionCardStatusDot"></span>Active
                    </p>
                    <button 
                      onClick={() => triggerDonation(mission.title, mission.campaignId)}
                      className="missionCardDonateBtn"
                      title="Subscribe Monthly"
                    >
                      <svg viewBox="0 0 20 20" style={{ width: '20px', height: '20px' }}>
                        <path fill="#FFFFFF" d="M16,10c0,0.553-0.048,1-0.601,1H11v4.399C11,15.951,10.553,16,10,16c-0.553,0-1-0.049-1-0.601V11H4.601
                                                C4.049,11,4,10.553,4,10c0-0.553,0.049-1,0.601-1H9V4.601C9,4.048,9.447,4,10,4c0.553,0,1,0.048,1,0.601V9h4.399
                                                C15.952,9,16,9.447,16,10z" />
                      </svg>
                    </button>
                  </div>

                  <div className="missionCardBody">
                    <h3 className="missionCardTitle">{mission.title}</h3>
                    <p className="missionCardText">{mission.text}</p>

                    <div className="missionCardStatsRow">
                      <div className="missionCardStatCol">
                        <p className="missionCardStatLabel">Goal</p>
                        <p className="missionCardStatVal">₹{mission.target.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="missionCardStatCol">
                        <p className="missionCardStatLabel">Raised</p>
                        <p className="missionCardStatVal">₹{mission.raised.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="missionCardStatCol">
                        <p className="missionCardStatLabel">Progress</p>
                        <p className="missionCardStatVal">{percent}%</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Dynamic Responsive Slider View */
          <div className="sliderViewport">
            <div className="sliderTrack" style={{ transform: `translateX(calc(-${currentIndex} * var(--slider-card-width)))` }}>
              {monthlyMissions.map((mission) => {
                const percent = Math.min(Math.round((mission.raised / mission.target) * 100), 100);
                return (
                  <div key={mission.campaignId} className="sliderCardItem">
                    <div className="missionCard" style={{ height: '100%' }}>
                      <div className="missionCardImageWrapper">
                        <img src={mission.image} alt={mission.title} className="missionCardImage" />
                        <div className="missionCardImageOverlay">
                          <p className="missionCardImageBadge">Monthly Support</p>
                        </div>
                      </div>

                      <div className="missionCardDividerRow">
                        <p className="missionCardStatus">
                          <span className="missionCardStatusDot"></span>Active
                        </p>
                        <button 
                          onClick={() => triggerDonation(mission.title, mission.campaignId)}
                          className="missionCardDonateBtn"
                          title="Subscribe Monthly"
                        >
                          <svg viewBox="0 0 20 20" style={{ width: '20px', height: '20px' }}>
                            <path fill="#FFFFFF" d="M16,10c0,0.553-0.048,1-0.601,1H11v4.399C11,15.951,10.553,16,10,16c-0.553,0-1-0.049-1-0.601V11H4.601
                                                    C4.049,11,4,10.553,4,10c0-0.553,0.049-1,0.601-1H9V4.601C9,4.048,9.447,4,10,4c0.553,0,1,0.048,1,0.601V9h4.399
                                                    C15.952,9,16,9.447,16,10z" />
                          </svg>
                        </button>
                      </div>

                      <div className="missionCardBody">
                        <h3 className="missionCardTitle">{mission.title}</h3>
                        <p className="missionCardText">{mission.text}</p>

                        <div className="missionCardStatsRow">
                          <div className="missionCardStatCol">
                            <p className="missionCardStatLabel">Goal</p>
                            <p className="missionCardStatVal">₹{mission.target.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="missionCardStatCol">
                            <p className="missionCardStatLabel">Raised</p>
                            <p className="missionCardStatVal">₹{mission.raised.toLocaleString('en-IN')}</p>
                          </div>
                          <div className="missionCardStatCol">
                            <p className="missionCardStatLabel">Progress</p>
                            <p className="missionCardStatVal">{percent}%</p>
                          </div>
                        </div>
                      </div>
                    </div>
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
