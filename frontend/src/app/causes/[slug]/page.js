'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Heart, 
  Award, 
  Lock, 
  Camera, 
  FileText 
} from 'lucide-react';
import Button from '@/components/atoms/Button';
import CheckoutModal from '@/components/organisms/CheckoutModal';
import { causes as defaultCauses } from '@/lib/causes-data';
import { contentApi } from '@/services/contentApi';
import styles from './page.module.css';

export default function CauseDetailPage({ params }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [cause, setCause] = useState(() => defaultCauses.find((c) => c.slug === slug));

  useEffect(() => {
    let active = true;
    contentApi.fetchContent()
      .then(data => {
        if (!active) return;
        if (data.causes && data.causes.length > 0) {
          const found = data.causes.find((c) => c.slug === slug);
          if (found) setCause(found);
        }
      })
      .catch(err => console.warn('Using local static cause config:', err));
    return () => { active = false; };
  }, [slug]);

  // States
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(10); // Default to supporting 10 units
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Reset states when cause changes
  useEffect(() => {
    setActiveImage(0);
    setQuantity(10);
  }, [slug]);

  if (!cause) {
    return (
      <div className={styles.notFoundWrapper}>
        <h1 className={styles.notFoundTitle}>Cause Not Found</h1>
        <p className={styles.notFoundText}>
          The charity cause you are looking for does not exist or has been updated.
        </p>
        <Link href="/causes">
          <Button variant="primary">View All Causes</Button>
        </Link>
      </div>
    );
  }

  // Slider handlers
  const handlePrevImage = () => {
    setActiveImage((prev) => (prev === 0 ? cause.sliderImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImage((prev) => (prev === cause.sliderImages.length - 1 ? 0 : prev + 1));
  };

  // Quantity handlers
  const handleQuantityChange = (val) => {
    const parsed = parseInt(val);
    if (!isNaN(parsed) && parsed > 0) {
      setQuantity(parsed);
    }
  };

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const totalAmount = quantity * cause.price;

  // Preset quantities helper
  const presets = [5, 10, 25, 50, 100];

  return (
    <div className={styles.pageWrapper}>
      {/* Navigation Breadcrumbs */}
      <div className="container" style={{ paddingTop: '32px', paddingBottom: '16px' }}>
        <Link href="/">
          <Button variant="secondary" className={styles.backBtn}>
            <ArrowLeft size={16} /> Back to Home
          </Button>
        </Link>
      </div>

      <div className="container">
        <div className={styles.detailCard}>
          
          {/* LEFT SIDE: Image Slider */}
          <div className={styles.leftCol}>
            <div className={styles.sliderWrapper}>
              <img 
                src={cause.sliderImages[activeImage]} 
                alt={`${cause.title} slide ${activeImage + 1}`} 
                className={styles.sliderImage}
              />
              
              {/* Slider Arrows */}
              <button 
                className={`${styles.sliderArrow} ${styles.arrowLeft}`} 
                onClick={handlePrevImage}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                className={`${styles.sliderArrow} ${styles.arrowRight}`} 
                onClick={handleNextImage}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>

              {/* Slider Dots */}
              <div className={styles.sliderDots}>
                {cause.sliderImages.map((_, idx) => (
                  <button
                    key={idx}
                    className={`${styles.sliderDot} ${idx === activeImage ? styles.sliderDotActive : ''}`}
                    onClick={() => setActiveImage(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Donation calculator, trust badges, information */}
          <div className={styles.rightCol}>
            
            {/* Cause Title & Category Header */}
            <div className={styles.headerInfo}>
              <span className="badge badge-primary" style={{ marginBottom: '8px' }}>{cause.category}</span>
              <h1 className={styles.title}>{cause.title}</h1>
              <div className={styles.unitCost}>
                ₹{cause.price} <span className={styles.unitText}>/ {cause.unit}</span>
              </div>
            </div>

            {/* Donation Multiplier Widget */}
            <div className={styles.donationWidget}>
              <h3 className={styles.widgetTitle}>Choose Support Quantity</h3>
              <div className={styles.quantityContainer}>
                <button className={styles.qtyBtn} onClick={decrementQty} aria-label="Decrease quantity">-</button>
                <input 
                  type="number" 
                  className={styles.qtyInput}
                  value={quantity}
                  onChange={(e) => handleQuantityChange(e.target.value)}
                  min="1"
                />
                <button className={styles.qtyBtn} onClick={incrementQty} aria-label="Increase quantity">+</button>
                <span className={styles.qtyUnitLabel}>{cause.unit}s</span>
              </div>

              {/* Preset Multipliers */}
              <div className={styles.presetGrid}>
                {presets.map((preset) => (
                  <button
                    key={preset}
                    className={`${styles.presetBtn} ${quantity === preset ? styles.presetBtnActive : ''}`}
                    onClick={() => setQuantity(preset)}
                  >
                    {preset} {cause.unit}s
                  </button>
                ))}
              </div>

              {/* Dynamic Calculated Total */}
              <div className={styles.calculatedTotal}>
                Total Donation: <strong className={styles.totalValue}>₹{totalAmount.toLocaleString('en-IN')}</strong>
              </div>

              <Button 
                variant="primary" 
                size="lg" 
                fullWidth 
                onClick={() => setIsModalOpen(true)}
                className={styles.donateBtn}
              >
                Donate Now
              </Button>
            </div>

            {/* Trust Badges Grid */}
            <div className={styles.trustGrid}>
              <div className={styles.trustItem}>
                <Award size={20} className={styles.trustIcon} />
                <div>
                  <h4 className={styles.trustTitle}>80G Certified</h4>
                  <p className={styles.trustDesc}>Tax exemption eligible</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Lock size={20} className={styles.trustIcon} />
                <div>
                  <h4 className={styles.trustTitle}>Secure Donation</h4>
                  <p className={styles.trustDesc}>Encrypted & safe</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <Camera size={20} className={styles.trustIcon} />
                <div>
                  <h4 className={styles.trustTitle}>100% Transparent</h4>
                  <p className={styles.trustDesc}>Photo proof shared</p>
                </div>
              </div>
              <div className={styles.trustItem}>
                <FileText size={20} className={styles.trustIcon} />
                <div>
                  <h4 className={styles.trustTitle}>CSR Eligible</h4>
                  <p className={styles.trustDesc}>CSR-Form-1 Compliant</p>
                </div>
              </div>
            </div>

            {/* What is given details */}
            <div className={styles.detailsBox}>
              <h3 className={styles.detailsTitle}>What is given?</h3>
              <p className={styles.detailsText}>{cause.whatIsGiven}</p>
            </div>

            {/* Product detail images collage */}
            <div className={styles.imagesCollage}>
              <h3 className={styles.collageTitle}>Impact Gallery</h3>
              <div className={styles.collageGrid}>
                {cause.gridImages.map((imgUrl, index) => (
                  <div key={index} className={styles.collageImageWrapper}>
                    <img 
                      src={imgUrl} 
                      alt={`${cause.title} closeup detail ${index + 1}`} 
                      className={styles.collageImage} 
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Razorpay Donation Modal */}
      <CheckoutModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        campaignTitle={`${cause.title} (${quantity} ${cause.unit}s)`}
        campaignId={`cause_${cause.slug}`}
        defaultAmount={totalAmount}
      />
    </div>
  );
}
