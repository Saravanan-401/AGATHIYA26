import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.logoCol}>
            <Link href="/" className={styles.logo}>
              Agathiya <span className={styles.logoDot}>Foundation</span>
            </Link>
            <p className={styles.tagline}>
              We are a protective shelter for stray, sick, and abandoned cows in India. Promoting animal welfare and green farming.
            </p>
            <div className={styles.socials}>
              <a href="https://www.instagram.com/agathiyafoundation?igsh=MXkwemxmbXAwdmlrNQ==" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.facebook.com/share/18ihjjQi23/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className={styles.title}>Donate to</h3>
            <ul className={styles.links}>
              <li><Link href="#give-monthly" className={styles.link}>Green Grass & Fodder</Link></li>
              <li><Link href="#give-monthly" className={styles.link}>Medical Care for Cows</Link></li>
              <li><Link href="#give-monthly" className={styles.link}>Shelter Construction</Link></li>
              <li><Link href="#give-monthly" className={styles.link}>Water Troughs Setup</Link></li>
              <li><Link href="#give-monthly" className={styles.link}>Ambulance & Rescue Fund</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.title}>Our Impact</h3>
            <ul className={styles.links}>
              <li><Link href="#" className={styles.link}>Success Stories</Link></li>
              <li><Link href="#" className={styles.link}>Trusted NGO Partners</Link></li>
              <li><Link href="#" className={styles.link}>Financial Transparency</Link></li>
              <li><Link href="#" className={styles.link}>CSR Opportunities</Link></li>
              <li><Link href="#" className={styles.link}>Annual Reports</Link></li>
            </ul>
          </div>

          <div>
            <h3 className={styles.title}>Support</h3>
            <ul className={styles.links}>
              <li><Link href="#faq" className={styles.link}>Frequently Asked Questions</Link></li>
              <li><Link href="#" className={styles.link}>Contact Help Center</Link></li>
              <li><Link href="#" className={styles.link}>Refund Policy</Link></li>
              <li><Link href="#" className={styles.link}>Tax Exemption 80G Certificate</Link></li>
              <li><Link href="#" className={styles.link}>Start a Fundraiser</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            &copy; {new Date().getFullYear()} Agathiya Foundation. All rights reserved. Created with <Heart size={14} color="var(--primary)" fill="var(--primary)" style={{ display: 'inline-block', verticalAlign: 'middle' }} /> for social good.
          </div>
          <div className={styles.bottomLinks}>
            <a href="/PRIVCY.pdf" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>Privacy Policy</a>
            <a href="/TERMS.pdf" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>Terms of Service</a>
            <Link href="#" className={styles.bottomLink}>Sitemap</Link>
          </div>
          
          <p className={styles.disclaimer}>
            Disclaimer: Agathiya Foundation is a mock donation platform demonstrating payment integrations using Razorpay sandbox. Donations made here do not process real funds unless the API keys are configured for live transactions. Tax exemption certificates issued are purely illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}
