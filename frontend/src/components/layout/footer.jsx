import React from 'react';
import Link from 'next/link';
import { Share2, Globe, Mail, Send, Heart } from 'lucide-react';
import styles from './footer.module.css';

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
              <a href="#" className={styles.socialIcon} aria-label="Share"><Share2 size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Website"><Globe size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Mail"><Mail size={18} /></a>
              <a href="#" className={styles.socialIcon} aria-label="Send"><Send size={18} /></a>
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
            <Link href="#" className={styles.bottomLink}>Privacy Policy</Link>
            <Link href="#" className={styles.bottomLink}>Terms of Service</Link>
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
