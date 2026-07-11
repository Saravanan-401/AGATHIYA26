'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Heart, Download, User, Mail, Phone, Calendar, ArrowLeft, ShieldCheck, Award } from 'lucide-react';
import AuthModal from '@/components/organisms/AuthModal';
import styles from './page.module.css';

export default function ProfilePage() {
  const { currentUser, logout, updateProfile, loading } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  
  // Edit Profile form fields
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState({ error: '', success: '' });

  const [donations, setDonations] = useState([]);
  const [fetchingDonations, setFetchingDonations] = useState(false);

  useEffect(() => {
    if (currentUser?.email) {
      setFetchingDonations(true);
      fetch(`http://localhost:5000/api/payment/donations/me?email=${currentUser.email}`)
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setDonations(data);
          }
        })
        .catch(err => console.error('Failed to fetch donations:', err))
        .finally(() => setFetchingDonations(false));
    }
  }, [currentUser]);

  const lastDonation = donations[0] || null;

  // Handle updates
  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setFeedback({ error: '', success: '' });

    if (!name.trim()) {
      setFeedback({ error: 'Name cannot be empty.', success: '' });
      return;
    }

    const res = updateProfile(name, phone);
    if (res.success) {
      setFeedback({ error: '', success: 'Profile updated successfully!' });
      setIsEditing(false);
      setTimeout(() => setFeedback({ error: '', success: '' }), 3000);
    } else {
      setFeedback({ error: res.error || 'Failed to update profile.', success: '' });
    }
  };

  // Helper to format date
  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Dynamic receipt HTML generator and downloader
  const handleDownloadReceipt = async (donation) => {
    const receiptHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Receipt_${donation.id}</title>
        <style>
          body {
            font-family: 'Outfit', 'Helvetica Neue', Arial, sans-serif;
            background-color: #F8FAFC;
            color: #1F2937;
            padding: 40px 20px;
            margin: 0;
            display: flex;
            justify-content: center;
          }
          .certificate {
            background-color: #ffffff;
            border: 12px double #1E3A8A;
            padding: 40px;
            width: 100%;
            max-width: 650px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.05);
            position: relative;
            box-sizing: border-box;
          }
          .watermark {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) rotate(-45deg);
            font-size: 80px;
            font-weight: 900;
            color: rgba(30, 58, 138, 0.03);
            white-space: nowrap;
            pointer-events: none;
            z-index: 0;
            letter-spacing: 10px;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #E5E7EB;
            padding-bottom: 20px;
            margin-bottom: 30px;
            position: relative;
            z-index: 1;
          }
          .logo {
            font-size: 26px;
            font-weight: 800;
            color: #1E3A8A;
            margin: 0 0 6px 0;
          }
          .logo-dot {
            color: #F59E0B;
          }
          .tagline {
            font-size: 12px;
            color: #6B7280;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin: 0;
          }
          .title {
            text-align: center;
            font-size: 20px;
            font-weight: 800;
            color: #1F2937;
            margin: 0 0 20px 0;
            text-transform: uppercase;
            letter-spacing: 1px;
            position: relative;
            z-index: 1;
          }
          .intro-text {
            text-align: center;
            font-size: 15px;
            line-height: 1.6;
            margin-bottom: 30px;
            position: relative;
            z-index: 1;
          }
          .highlight {
            font-weight: 700;
            color: #1E3A8A;
          }
          .details-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
            font-size: 14px;
            position: relative;
            z-index: 1;
          }
          .details-table th, .details-table td {
            padding: 12px 14px;
            text-align: left;
            border-bottom: 1px solid #F1F5F9;
          }
          .details-table th {
            color: #4B5563;
            font-weight: 600;
            width: 35%;
            background-color: #F8FAFC;
          }
          .details-table td {
            color: #1F2937;
            font-weight: 500;
          }
          .exempt-box {
            background-color: #FEF3C7;
            border: 1px solid #F59E0B;
            padding: 12px 16px;
            border-radius: 6px;
            font-size: 13px;
            color: #B45309;
            text-align: center;
            font-weight: 600;
            margin-bottom: 35px;
            position: relative;
            z-index: 1;
          }

          .print-note {
            text-align: center;
            font-size: 11px;
            color: #9CA3AF;
            margin-top: 30px;
          }
          @media print {
            body {
              background-color: #ffffff;
              padding: 0;
            }
            .certificate {
              box-shadow: none;
              border-color: #1E3A8A;
            }
          }
        </style>
      </head>
      <body>
        <div class="certificate">
          <div class="watermark">AGATHIYA</div>
          
          <div class="header">
            <img src="${window.location.origin}/Agathiya-07.png" alt="Agathiya Foundation" style="max-height: 80px; margin-bottom: 15px;" />
            <p class="tagline">Dedicated to Social Welfare and Protection</p>
          </div>
          
          <h2 class="title">Donation Receipt</h2>
          
          <p class="intro-text">
            This is to certify and gratefully acknowledge that <span class="highlight">${currentUser.name}</span> 
            has generously contributed to the noble cause of social good supported by the Agathiya Foundation.
          </p>
          
          <table class="details-table">
            <tr>
              <th>Receipt Number</th>
              <td>${donation.id}</td>
            </tr>
            <tr>
              <th>Payment ID</th>
              <td>${donation.payment_id}</td>
            </tr>
            <tr>
              <th>Order ID</th>
              <td>${donation.order_id}</td>
            </tr>
            <tr>
              <th>Campaign Supported</th>
              <td>${donation.campaignTitle}</td>
            </tr>
            <tr>
              <th>Donation Amount</th>
              <td style="font-size: 16px; font-weight: 700; color: #16A34A;">INR ${donation.amount.toLocaleString('en-IN')}.00</td>
            </tr>
            <tr>
              <th>Date of Contribution</th>
              <td>${formatDate(donation.date)}</td>
            </tr>
          </table>
          
          <div class="exempt-box">
            Eligible for tax deduction under Section 80G of the Income Tax Act, 1961. 
            Receipt generated electronically. No signature required.
          </div>
          
          
          <p class="print-note">Press Ctrl+P / Cmd+P to print or save this receipt as a PDF.</p>
        </div>
      </body>
      </html>
    `;

    try {
      if (!window.html2pdf) {
        await new Promise((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      
      const opt = {
        margin:       [10, 10, 10, 10], // top, left, bottom, right in mm
        filename:     `Agathiya_Receipt_${donation.id}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      // html2pdf can parse full HTML strings directly
      window.html2pdf().from(receiptHtml).set(opt).save();
    } catch (err) {
      console.error('Failed to generate PDF receipt:', err);
      alert('Failed to generate PDF. Please try again later.');
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner}></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  // Handle logged-out state
  if (!currentUser) {
    return (
      <div className="container" style={{ minHeight: '60vh', padding: '80px 24px', textAlign: 'center' }}>
        <div className={styles.loginRequiredCard}>
          <User size={64} color="var(--gray-400)" style={{ marginBottom: '24px' }} />
          <h2 style={{ fontSize: '2rem', color: 'var(--brand)', marginBottom: '16px', fontWeight: 800 }}>Sign In Required</h2>
          <p style={{ color: 'var(--dark-light)', maxWidth: '500px', margin: '0 auto 32px auto', fontSize: '1.05rem' }}>
            Please log in to your account to view your donation history, download 80G tax-exemption receipts, and update your profile details.
          </p>
          <button 
            className="btn btn-primary" 
            style={{
              padding: '12px 32px',
              fontSize: '1rem',
              fontWeight: '700',
              backgroundColor: 'var(--primary)',
              color: 'var(--white)',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            onClick={() => setIsAuthModalOpen(true)}
          >
            Sign In Now
          </button>
        </div>
        <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '48px 24px', minHeight: '80vh' }}>
      <div className={styles.backButton}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>

      <h1 className={styles.pageTitle}>Donor Dashboard</h1>

      <div className={styles.layoutGrid}>
        {/* Left Column: Profile Card */}
        <div className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            
            {!isEditing ? (
              <div className={styles.profileInfo}>
                <h2 className={styles.userName}>{currentUser.name}</h2>
                <div className={styles.infoRow}>
                  <Mail size={16} color="var(--gray-500)" />
                  <span>{currentUser.email}</span>
                </div>
                {currentUser.phone && (
                  <div className={styles.infoRow}>
                    <Phone size={16} color="var(--gray-500)" />
                    <span>{currentUser.phone}</span>
                  </div>
                )}
                <div className={styles.infoRow}>
                  <Calendar size={16} color="var(--gray-500)" />
                  <span>Member since June 2026</span>
                </div>
                
                <button 
                  className={styles.editBtn} 
                  onClick={() => {
                    setName(currentUser.name);
                    setPhone(currentUser.phone || '');
                    setIsEditing(true);
                  }}
                >
                  Edit Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile} className={styles.editForm}>
                {feedback.error && <div className={styles.errorAlert}>{feedback.error}</div>}
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Full Name</label>
                  <input 
                    type="text" 
                    className={styles.input} 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                
                <div className={styles.formGroup}>
                  <label className={styles.label}>Phone Number</label>
                  <input 
                    type="tel" 
                    className={styles.input} 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className={styles.buttonGroup}>
                  <button type="submit" className={styles.saveBtn}>Save</button>
                  <button 
                    type="button" 
                    className={styles.cancelBtn}
                    onClick={() => {
                      setIsEditing(false);
                      setFeedback({ error: '', success: '' });
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
            
            {feedback.success && <div className={styles.successAlert} style={{ marginTop: '16px' }}>{feedback.success}</div>}

            <hr className={styles.divider} />

            <div className={styles.metricsSummary}>
              <div className={styles.metricItem}>
                <span className={styles.metricLabel}>Total Contributed</span>
                <span className={styles.metricValue}>
                  ₹{donations.reduce((acc, curr) => acc + curr.amount, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className={styles.metricItem}>
                <span className={styles.metricLabel}>Causes Supported</span>
                <span className={styles.metricValue}>{new Set(donations.map(d => d.campaignId)).size}</span>
              </div>
            </div>
            
            <button onClick={logout} className={styles.logoutBtn}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Right Column: Donation details & History */}
        <div className={styles.mainContent}>
          {/* Last Donation Banner */}
          <div className={styles.lastDonationCard}>
            <div className={styles.cardHeader}>
              <Award size={24} color="var(--primary)" />
              <h3 className={styles.cardTitle}>Last Contribution</h3>
            </div>
            
            {lastDonation ? (
              <div className={styles.lastDonationContent}>
                <div className={styles.lastDonationDetails}>
                  <h4 className={styles.causeTitle}>{lastDonation.campaignTitle}</h4>
                  <p className={styles.donationMeta}>
                    Contributed on {formatDate(lastDonation.date)}
                  </p>
                  
                  <div className={styles.amountBadge}>
                    ₹{lastDonation.amount.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className={styles.lastDonationActions}>
                  <button 
                    onClick={() => handleDownloadReceipt(lastDonation)} 
                    className={styles.receiptDownloadBtn}
                  >
                    <Download size={18} />
                    <span>Download Receipt</span>
                  </button>
                  <span className={styles.taxBenefitTag}>
                    <ShieldCheck size={14} style={{ marginRight: '4px' }} />
                    80G Tax Exemption Claimable
                  </span>
                </div>
              </div>
            ) : (
              <div className={styles.emptyState}>
                <Heart size={36} color="var(--gray-300)" style={{ marginBottom: '12px' }} />
                <p>You haven't made any donations yet.</p>
                <Link href="/" className={styles.browseCausesBtn}>
                  Browse Causes
                </Link>
              </div>
            )}
          </div>

          {/* Donation History */}
          <div className={styles.historyCard}>
            <h3 className={styles.historyTitle}>Donation History</h3>
            
            {donations.length > 0 ? (
              <div className={styles.tableWrapper}>
                <table className={styles.historyTable}>
                  <thead>
                    <tr>
                      <th>Cause</th>
                      <th>Date</th>
                      <th>Amount</th>
                      <th>Transaction Details</th>
                      <th>Receipt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((don) => (
                      <tr key={don.id}>
                        <td className={styles.tableCauseCell}>
                          <span className={styles.tableCauseName}>{don.campaignTitle}</span>
                        </td>
                        <td className={styles.tableDateCell}>{formatDate(don.date)}</td>
                        <td className={styles.tableAmountCell}>₹{don.amount.toLocaleString('en-IN')}</td>
                        <td className={styles.tableTxnCell}>
                          <span className={styles.txnId}>ID: {don.payment_id}</span>
                        </td>
                        <td className={styles.tableActionCell}>
                          <button 
                            onClick={() => handleDownloadReceipt(don)} 
                            className={styles.tableDownloadBtn}
                            title="Download Certificate"
                          >
                            <Download size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className={styles.emptyHistory}>
                <p>No transactions found in this account.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
