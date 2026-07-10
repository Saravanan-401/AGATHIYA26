import React, { useState } from 'react';
import Button from '@/components/atoms/Button';

export default function FundingRequestSection() {
  const [formData, setFormData] = useState({
    organization: '',
    contactPhone: '',
    email: '',
    description: ''
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });

    try {
      const response = await fetch('http://localhost:5000/api/funding-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit request');
      }

      setStatus({ loading: false, success: true, error: null });
      setFormData({ organization: '', contactPhone: '', email: '', description: '' });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.message });
    }
  };

  return (
    <section className="section" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container" style={{ padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '48px', alignItems: 'center' }}>
          
          {/* Left Column: Information */}
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '24px', fontSize: '2.8rem', lineHeight: '1.2' }}>
              Partner With <span style={{ color: 'var(--primary)' }}>Agathiya</span> <span style={{ color: 'var(--secondary)' }}>Foundation</span>
            </h2>
            <p style={{ color: 'var(--gray-700)', marginBottom: '20px', fontSize: '1.1rem', lineHeight: '1.6' }}>
              We work alongside grassroots organizations, farms, and local community groups to provide sustainable, direct support where it is needed most. Our mission spans animal welfare, eldercare, disaster response, and educational support.
            </p>
            <p style={{ color: 'var(--gray-700)', marginBottom: '20px', fontSize: '1.1rem', lineHeight: '1.6' }}>
              <strong>Why use this form?</strong> By submitting a request, you help us understand your specific needs, the scale of your project, and how our foundation can best deploy funds and resources to support your mission.
            </p>
            <ul style={{ color: 'var(--gray-700)', fontSize: '1.05rem', lineHeight: '1.8', listStyleType: 'disc', paddingLeft: '24px' }}>
              <li>Funding for community kitchens & meal programs</li>
              <li>Resource support for animal shelters & gaushalas</li>
              <li>Emergency relief stockpiles and distribution</li>
              <li>Operational assistance for educational setups</li>
            </ul>
          </div>

          {/* Right Column: Form */}
          <div style={{ backgroundColor: 'var(--white)', padding: '32px', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', border: '1px solid var(--gray-200)' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', color: 'var(--dark)' }}>
              Submit Your Request
            </h3>
            <p style={{ color: 'var(--gray-500)', marginBottom: '24px', fontSize: '0.95rem' }}>
              Fill out the details below and our team will get back to you shortly.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '0.9rem', color: 'var(--dark-light)' }}>Organization Name</label>
                <input
                  type="text"
                  name="organization"
                  required
                  value={formData.organization}
                  onChange={handleChange}
                  style={{
                    width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--gray-300)',
                    outline: 'none', transition: 'border-color 0.2s', backgroundColor: 'var(--gray-50)'
                  }}
                  placeholder="e.g. Green Valley Farm"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '0.9rem', color: 'var(--dark-light)' }}>Contact Number</label>
                  <input
                    type="tel"
                    name="contactPhone"
                    required
                    value={formData.contactPhone}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--gray-300)',
                      outline: 'none', backgroundColor: 'var(--gray-50)'
                    }}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '0.9rem', color: 'var(--dark-light)' }}>Email ID</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--gray-300)',
                      outline: 'none', backgroundColor: 'var(--gray-50)'
                    }}
                    placeholder="contact@organization.com"
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', fontSize: '0.9rem', color: 'var(--dark-light)' }}>Description of Request</label>
                <textarea
                  name="description"
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  style={{
                    width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--gray-300)',
                    outline: 'none', resize: 'vertical', backgroundColor: 'var(--gray-50)'
                  }}
                  placeholder="Please describe your needs, the project, and how we can assist..."
                />
              </div>

              {status.error && (
                <div style={{ color: 'var(--red-600)', backgroundColor: 'var(--red-100)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  {status.error}
                </div>
              )}

              {status.success && (
                <div style={{ color: 'var(--green-600)', backgroundColor: 'var(--green-100)', padding: '12px', borderRadius: '8px', fontSize: '0.9rem' }}>
                  Your request has been submitted successfully! We will get back to you soon.
                </div>
              )}

              <Button type="submit" variant="primary" disabled={status.loading} style={{ width: '100%', padding: '14px', marginTop: '8px' }}>
                {status.loading ? 'Submitting...' : 'Submit Request'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
