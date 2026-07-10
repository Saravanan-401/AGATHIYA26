import React from 'react';
import { Users, Calendar } from 'lucide-react';
import Card from '../molecules/Card';
import Button from '../atoms/Button';

export default function FundraisersGrid({ fundraisers, triggerDonation }) {
  return (
    <section id="fundraisers" className="section">
      <div className="container">
        <h2 className="section-title">Support Active Fundraisers</h2>
        <p className="section-subtitle">
          These are urgent, verified campaigns from individuals and local NGOs requiring life-saving support immediately.
        </p>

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
      </div>
    </section>
  );
}
