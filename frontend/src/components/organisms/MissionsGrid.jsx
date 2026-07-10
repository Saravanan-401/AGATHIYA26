import React from 'react';

export default function MissionsGrid({ monthlyMissions, triggerDonation }) {
  return (
    <section id="give-monthly" className="section" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container">
        <h2 className="section-title">Give Monthly Missions</h2>
        <p className="section-subtitle">
          Join 50,000+ donors who contribute a small amount monthly to make systemic changes in child education, health, and elder care.
        </p>

        <div className="grid">
          {monthlyMissions.map((mission) => {
            const percent = Math.min(Math.round((mission.raised / mission.target) * 100), 100);

            return (
              <div key={mission.campaignId} className="missionCard">
                {/* 1. Image with clip path & overlay */}
                <div className="missionCardImageWrapper">
                  <img src={mission.image} alt={mission.title} className="missionCardImage" />
                  <div className="missionCardImageOverlay">
                    <p className="missionCardImageBadge">Monthly Support</p>
                  </div>
                </div>

                {/* 2. Middle floated row with Active state and Plus button */}
                <div className="missionCardDividerRow">
                  <p className="missionCardStatus">
                    <span className="missionCardStatusDot"></span>Active
                  </p>
                  <button 
                    onClick={() => triggerDonation(mission.title, mission.campaignId)}
                    className="missionCardDonateBtn"
                    title="Subscribe Monthly"
                  >
                    <svg viewBox="0 0 20 20" className="animate-fade-in" style={{ width: '20px', height: '20px' }}>
                      <path fill="#FFFFFF" d="M16,10c0,0.553-0.048,1-0.601,1H11v4.399C11,15.951,10.553,16,10,16c-0.553,0-1-0.049-1-0.601V11H4.601
                                              C4.049,11,4,10.553,4,10c0-0.553,0.049-1,0.601-1H9V4.601C9,4.048,9.447,4,10,4c0.553,0,1,0.048,1,0.601V9h4.399
                                              C15.952,9,16,9.447,16,10z" />
                    </svg>
                  </button>
                </div>

                {/* 3. Card Body Content */}
                <div className="missionCardBody">
                  <h3 className="missionCardTitle">{mission.title}</h3>
                  <p className="missionCardText">{mission.text}</p>

                  {/* 4. Bottom Stats Flex List */}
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
      </div>
    </section>
  );
}
