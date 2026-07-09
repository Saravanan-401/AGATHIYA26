'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Heart, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/button';
import { causes as defaultCauses } from '@/lib/causes-data';
import styles from './page.module.css';

export default function CausesIndexPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [causes, setCauses] = useState(defaultCauses);

  useEffect(() => {
    let active = true;
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        if (!active) return;
        if (data.causes && data.causes.length > 0) {
          setCauses(data.causes);
        }
      })
      .catch(err => console.warn('Using local static causes config:', err));
    return () => { active = false; };
  }, []);

  const categories = ['All', 'Food', 'Child', 'Education', 'Special Events', 'Others', 'Support An Orphanage'];

  // Filter logic
  const filteredCauses = causes.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={styles.pageWrapper}>
      {/* Header Banner */}
      <header className={styles.header}>
        <div className="container">
          <Link href="/">
            <Button variant="secondary" className={styles.backBtn}>
              <ArrowLeft size={16} /> Back to Home
            </Button>
          </Link>
          <div className={styles.headerContent}>
            <span className="badge badge-primary" style={{ marginBottom: '16px' }}>Our Programs</span>
            <h1 className={styles.title}>All Charity Causes</h1>
            <p className={styles.subtitle}>
              Sponsor meals, kits, education, and special events to bring sustainable change in India.
            </p>
          </div>
        </div>
      </header>

      {/* Main Grid Directory & Filters */}
      <section className="section" style={{ backgroundColor: 'var(--light)' }}>
        <div className="container">
          
          {/* Filter Bar */}
          <div className={styles.filterBar}>
            <div className={styles.searchWrapper}>
              <Search size={20} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search causes (e.g. Biryani, Slippers, Tree)..."
                className={styles.searchInput}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Category Tabs */}
            <div className={styles.categoryTabs}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.tabBtn} ${selectedCategory === cat ? styles.tabBtnActive : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Causes List Grid */}
          {filteredCauses.length === 0 ? (
            <div className={styles.emptyState}>
              <h3>No causes found</h3>
              <p>Try searching for another keyword or selecting a different category.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {filteredCauses.map((item) => (
                <Link href={`/causes/${item.slug}`} key={item.slug} className={styles.cardLink}>
                  <article className={styles.card}>
                    <div className={styles.imageWrapper}>
                      <img src={item.sliderImages[0]} alt={item.title} className={styles.cardImg} />
                      <span className={styles.categoryBadge}>{item.category}</span>
                    </div>
                    <div className={styles.cardBody}>
                      <h2 className={styles.cardTitle}>{item.title}</h2>
                      <p className={styles.description}>{item.description}</p>
                      
                      <div className={styles.footerRow}>
                        <div className={styles.priceTag}>
                          ₹{item.price} <span className={styles.unitText}>/ {item.unit}</span>
                        </div>
                        <span className={styles.actionLink}>
                          View Details <ChevronRight size={16} />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
