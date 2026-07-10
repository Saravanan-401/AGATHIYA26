'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, User, Heart, ShieldCheck } from 'lucide-react';
import Button from '@/components/atoms/Button';
import CheckoutModal from '@/components/organisms/CheckoutModal';
import { blogs } from '@/lib/blogs';
import styles from './page.module.css';

export default function BlogPostPage({ params }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [post, setPost] = useState(() => blogs.find((b) => b.slug === slug));
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => {
        if (active && data.blogPosts && data.blogPosts.length > 0) {
          const found = data.blogPosts.find((b) => b.slug === slug);
          if (found) setPost(found);
        }
      })
      .catch(err => console.warn('Using static blog fallback details:', err));
    return () => { active = false; };
  }, [slug]);

  if (!post) {
    return (
      <div className={styles.notFoundWrapper}>
        <h1 className={styles.notFoundTitle}>Article Not Found</h1>
        <p className={styles.notFoundText}>
          The blog article you are looking for does not exist or has been moved.
        </p>
        <Link href="/blog">
          <Button variant="primary">Back to Blogs</Button>
        </Link>
      </div>
    );
  }

  const handleDonateClick = () => {
    setIsModalOpen(true);
  };

  return (
    <div className={styles.articleWrapper}>
      {/* Navigation & Header */}
      <div className="container" style={{ paddingTop: '40px', paddingBottom: '20px' }}>
        <Link href="/blog">
          <Button variant="secondary" className={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Blogs
          </Button>
        </Link>
      </div>

      {/* Feature Cover Image */}
      <div className={styles.coverImageContainer}>
        <img src={post.image} alt={post.title} className={styles.coverImage} />
      </div>

      {/* Article Content Container */}
      <article className={styles.articleContainer}>
        <div className={styles.metaInfo}>
          <span className={styles.metaItem}>
            <User size={16} /> By {post.author}
          </span>
          <span className={styles.metaDivider}>•</span>
          <span className={styles.metaItem}>
            <Calendar size={16} /> {post.date}
          </span>
        </div>

        <h1 className={styles.title}>{post.title}</h1>

        <div className={styles.richText} dangerouslySetInnerHTML={{ __html: post.content }} />

        {/* Donation CTA Box */}
        <div className={styles.ctaBox}>
          <div className={styles.ctaLeft}>
            <Heart size={36} fill="var(--primary)" color="var(--primary)" className={styles.ctaHeart} />
            <div>
              <h3 className={styles.ctaTitle}>Support the Cause</h3>
              <p className={styles.ctaDescription}>
                Your generous contribution supports the initiative: <strong>{post.campaignTitle}</strong>.
              </p>
            </div>
          </div>
          <div className={styles.ctaRight}>
            <Button variant="primary" size="lg" onClick={handleDonateClick} className={styles.donateBtn}>
              Donate Now <Heart size={16} fill="currentColor" style={{ marginLeft: '6px' }} />
            </Button>
            <div className={styles.securityMeta}>
              <ShieldCheck size={14} color="var(--secondary)" /> Secured via SSL & Razorpay
            </div>
          </div>
        </div>
      </article>

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        campaignTitle={post.campaignTitle}
        campaignId={post.campaignId}
      />
    </div>
  );
}
