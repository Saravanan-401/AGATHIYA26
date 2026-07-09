'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Heart, Menu, X, ChevronDown, ChevronUp, User } from 'lucide-react';
import { causes } from '@/lib/causes-data';
import { useAuth } from '@/context/AuthContext';
import AuthModal from './auth-modal';
import styles from './navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileCausesOpen, setMobileCausesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  const categories = ['Food', 'Child', 'Education', 'Special Events', 'Others', 'Support An Orphanage'];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    alert(`Searching for: "${searchQuery}" (Search feature mocked)`);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.leftSection}>
          <Link href="/" className={styles.logo}>
            Agathiya <span className={styles.logoDot}>Foundation</span>
          </Link>
        </div>

        <ul className={styles.navLinks}>
          <li>
            <Link href="/" className={styles.navLink}>
              Donate
            </Link>
          </li>
          
          {/* Causes item with Mega Dropdown */}
          <li className={styles.navItemWithDropdown}>
            <span className={styles.navLinkDropdownTrigger}>
              Causes <ChevronDown size={14} style={{ marginLeft: '4px' }} />
            </span>
            <div className={styles.megaDropdown}>
              <div className={styles.megaDropdownContainer}>
                {categories.map((cat) => (
                  <div key={cat} className={styles.dropdownColumn}>
                    <h4 className={styles.columnHeader}>{cat}</h4>
                    <ul className={styles.columnList}>
                      {causes
                        .filter((c) => c.category === cat)
                        .map((item) => (
                          <li key={item.slug}>
                            <Link href={`/causes/${item.slug}`} className={styles.dropdownLink}>
                              {item.title}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>

          <li>
            <Link href="/impact" className={styles.navLink}>
              Our Impact
            </Link>
          </li>
          <li>
            <Link href="/#fundraisers" className={styles.navLink}>
              Fundraisers
            </Link>
          </li>
          <li>
            <Link href="/blog" className={styles.navLink}>
              Blog
            </Link>
          </li>
          <li>
            <Link href="/#faq" className={styles.navLink}>
              FAQs
            </Link>
          </li>
          <li>
            <Link href="/volunteer" className={styles.navLink}>
              Join Us
            </Link>
          </li>
          <li>
            <Link href="/volunteer/dashboard" className={styles.navLink}>
              Volunteer Hub
            </Link>
          </li>
        </ul>

        <div className={styles.rightSection}>
          {currentUser ? (
            <div className={styles.profileContainer}>
              <Link href="/profile" className={styles.profileBtn}>
                <User size={16} style={{ marginRight: '6px' }} />
                <span>Hi, {currentUser.name.split(' ')[0]}</span>
              </Link>
              <button onClick={logout} className={styles.logoutBtn}>
                Sign Out
              </button>
            </div>
          ) : (
            <button className={styles.loginBtn} onClick={() => setIsAuthOpen(true)}>Sign In</button>
          )}
          <Link href="/#give-monthly" className={styles.ctaBtn}>
            Donate Monthly
          </Link>
        </div>

        <button 
          className={styles.menuToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div style={{
          padding: '16px 24px', 
          backgroundColor: 'var(--white)',
          borderTop: '1px solid var(--gray-100)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxShadow: 'var(--shadow-md)',
          maxHeight: 'calc(100vh - 70px)',
          overflowY: 'auto'
        }}>
          <Link href="/" className={styles.navLink} onClick={() => setIsOpen(false)}>Donate</Link>
          
          {/* Mobile Causes Accordion */}
          <div>
            <button 
              className={styles.mobileCausesTrigger}
              onClick={() => setMobileCausesOpen(!mobileCausesOpen)}
            >
              Causes {mobileCausesOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {mobileCausesOpen && (
              <div className={styles.mobileCategoriesList}>
                {categories.map((cat) => (
                  <div key={cat} className={styles.mobileCategoryGroup}>
                    <h5 className={styles.mobileCategoryHeader}>{cat}</h5>
                    <div className={styles.mobileLinksGrid}>
                      {causes
                        .filter((c) => c.category === cat)
                        .map((item) => (
                          <Link 
                            key={item.slug} 
                            href={`/causes/${item.slug}`} 
                            className={styles.mobileDropdownLink}
                            onClick={() => {
                              setIsOpen(false);
                              setMobileCausesOpen(false);
                            }}
                          >
                            {item.title}
                          </Link>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link href="/impact" className={styles.navLink} onClick={() => setIsOpen(false)}>Our Impact</Link>
          <Link href="/#fundraisers" className={styles.navLink} onClick={() => setIsOpen(false)}>Fundraisers</Link>
          <Link href="/blog" className={styles.navLink} onClick={() => setIsOpen(false)}>Blog</Link>
          <Link href="/#faq" className={styles.navLink} onClick={() => setIsOpen(false)}>FAQs</Link>
          <Link href="/volunteer" className={styles.navLink} onClick={() => setIsOpen(false)}>Join Us</Link>
          <Link href="/volunteer/dashboard" className={styles.navLink} onClick={() => setIsOpen(false)}>Volunteer Hub</Link>
          <hr style={{ border: 'none', borderTop: '1px solid var(--gray-100)' }} />
          {currentUser ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Link 
                href="/profile" 
                className={styles.navLink} 
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                onClick={() => setIsOpen(false)}
              >
                <User size={18} /> Profile ({currentUser.name})
              </Link>
              <button 
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }} 
                className={styles.loginBtn} 
                style={{ textAlign: 'left', padding: '8px 0', color: '#EF4444' }}
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button 
              className={styles.loginBtn} 
              style={{ textAlign: 'left', padding: '8px 0' }}
              onClick={() => {
                setIsAuthOpen(true);
                setIsOpen(false);
              }}
            >
              Sign In
            </button>
          )}
          <Link href="/#give-monthly" className={styles.ctaBtn} style={{ textAlign: 'center' }} onClick={() => setIsOpen(false)}>
            Donate Monthly
          </Link>
        </div>
      )}

      {/* Auth Modal Modal */}
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </nav>
  );
}
