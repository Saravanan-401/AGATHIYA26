import React from 'react';
import Link from 'next/link';
import { HeartHandshake, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../atoms/Button';

export default function VolunteerShowcase({ 
  volForm, 
  setVolForm, 
  volSubmitting, 
  volSuccess, 
  setVolSuccess,
  volError, 
  handleVolSubmit 
}) {
  return (
    <section id="volunteer-section" className="section" style={{ backgroundColor: 'var(--gray-50)', borderTop: '1px solid var(--gray-200)' }}>
      <div className="container">
        <div className="volunteerSplit">
          {/* Left Column: Volunteer Cards */}
          <div className="volunteerLeft">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '16px', marginLeft: 0 }}>Meet Our Active Volunteers</h2>
            <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0, marginBottom: '32px' }}>
              Our dedicated volunteers provide shelter care, rescue logistics, and outreach support.
            </p>
            
            <div className="volCardsList">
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
                <div key={idx} className="homeVolCard">
                  <img 
                    src={vol.img} 
                    alt={vol.name} 
                    className="homeVolAvatar"
                    onError={(e) => {
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(vol.name)}&background=16a34a&color=fff`;
                    }}
                  />
                  <div>
                    <h4 className="homeVolName">{vol.name}</h4>
                    <div className="homeVolRole">{vol.role}</div>
                    <div className="homeVolJoined">{vol.joined}</div>
                    <p className="homeVolQuote">"{vol.quote}"</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '20px' }}>
              <Link href="/volunteer/dashboard" className="volunteerLinkText">
                View Live Volunteer Dashboard & Stats →
              </Link>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="volunteerRight">
            <div className="volunteerFormCard">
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

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--gray-700)' }}>Skills / Interest Area *</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
                      {[
                        'Animal Care & Feed Management',
                        'Event Coordination & Volunteering',
                        'Content Writing & Social Media',
                        'Food Distribution Logistics',
                        'Fundraising & Public Outreach',
                        'IT support & Tech Assistance'
                      ].map(skill => (
                        <label key={skill} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--dark-light)' }}>
                          <input 
                            type="checkbox" 
                            checked={volForm.skills?.includes(skill) || false}
                            onChange={() => {
                              const updated = volForm.skills?.includes(skill)
                                ? volForm.skills.filter(s => s !== skill)
                                : [...(volForm.skills || []), skill];
                              setVolForm({ ...volForm, skills: updated });
                            }}
                            style={{ cursor: 'pointer' }}
                          />
                          <span>{skill}</span>
                        </label>
                      ))}
                    </div>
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
  );
}
