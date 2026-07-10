'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';
import Button from '@/components/atoms/Button';
import { blogs } from '@/lib/blogs';
import styles from './page.module.css';

export default function BlogIndexPage() {
  const [blogList, setBlogList] = useState(blogs);

  useEffect(() => {
    let active = true;
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        if (active && data.blogPosts && data.blogPosts.length > 0) {
          setBlogList(data.blogPosts);
        }
      })
      .catch(err => console.warn('Using static blogs fallback:', err));
    return () => { active = false; };
  }, []);

  return (
    <div className={styles.blogPageWrapper}>
      {/* Header section */}
      <header className={styles.header}>
        <div className="container">
          <Link href="/">
            <Button variant="secondary" className={styles.backBtn}>
              <ArrowLeft size={16} /> Back to Campaigns
            </Button>
          </Link>
          <div className={styles.headerContent}>
            <span className="badge badge-primary" style={{ marginBottom: '16px' }}>Social Initiatives</span>
            <h1 className={styles.title}>Social Sector Blog</h1>
            <p className={styles.subtitle}>
              Packed with information, initiatives and impact reports of the social sector.
            </p>
          </div>
        </div>
      </header>

      {/* Blog Cards Grid */}
      <section className="section" style={{ backgroundColor: 'var(--light)' }}>
        <div className="container">
          <div className={styles.grid}>
            {blogList.map((post) => (
              <Link href={`/blog/${post.slug}`} key={post.slug} className={styles.cardLink}>
                <article className={styles.card}>
                  <div className={styles.imageWrapper}>
                    <img src={post.image} alt={post.title} className={styles.img} />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.meta}>
                      <span>{post.date}</span>
                      <span className={styles.dot}>•</span>
                      <span>{post.author}</span>
                    </div>
                    <h2 className={styles.cardTitle}>{post.title}</h2>
                    <p className={styles.excerpt}>{post.excerpt}</p>
                    <span className={styles.readMore}>
                      Read Full Article <BookOpen size={14} style={{ marginLeft: '4px' }} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
