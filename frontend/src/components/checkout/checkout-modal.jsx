'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, Lock, ShieldCheck } from 'lucide-react';
import useRazorpay from '@/hooks/use-razorpay';
import Button from '@/components/ui/button';
import styles from './checkout-modal.module.css';

import { useAuth } from '@/context/AuthContext';

export default function CheckoutModal({ isOpen, onClose, campaignTitle, campaignId, defaultAmount }) {
  const router = useRouter();
  const { isLoaded, error: scriptError } = useRazorpay();
  const { currentUser, addDonation } = useAuth();

  const [amount, setAmount] = useState(defaultAmount ? defaultAmount.toString() : '1000');

  useEffect(() => {
    if (defaultAmount && isOpen) {
      setAmount(defaultAmount.toString());
    }
  }, [defaultAmount, isOpen]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState('');

  // Prefill details if user is logged in
  useEffect(() => {
    if (currentUser && isOpen) {
      setName(currentUser.name || '');
      setEmail(currentUser.email || '');
      setPhone(currentUser.phone || '');
    }
  }, [currentUser, isOpen]);

  const presets = ['500', '1000', '2000', '5000'];

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePay = async (e) => {
    e.preventDefault();
    setValidationError('');

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setValidationError('Please enter a valid donation amount.');
      return;
    }

    if (!name.trim()) {
      setValidationError('Please enter your name.');
      return;
    }

    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setValidationError('Please enter a valid email address.');
      return;
    }

    if (!phone.trim() || phone.length < 10) {
      setValidationError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!isLoaded) {
      setValidationError('Razorpay SDK is still loading. Please try again in a moment.');
      return;
    }

    if (scriptError) {
      setValidationError('Failed to load Razorpay SDK. Please check your internet connection and refresh.');
      return;
    }

    setLoading(true);

    try {
      // Step 1: Call API to create order ID
      const orderResponse = await fetch('/api/razorpay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: parsedAmount,
          currency: 'INR',
          campaignId: campaignId,
        }),
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.id) {
        throw new Error(orderData.error || 'Failed to create Razorpay order');
      }

      // Step 2: If mock order is returned, simulate successful transaction
      if (orderData.isMock) {
        setLoading(true);
        setTimeout(() => {
          const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 15)}`;
          const mockOrderId = orderData.id;
          
          addDonation({
            payment_id: mockPaymentId,
            order_id: mockOrderId,
            amount: Number(amount),
            campaignTitle: campaignTitle,
            campaignId: campaignId
          });
          
          router.push(`/success?payment_id=${mockPaymentId}&order_id=${mockOrderId}`);
          setLoading(false);
          onClose();
        }, 1500);
        return;
      }

      // Step 2: Open Razorpay checkout modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder_id',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Agathiya Foundation',
        description: `Support: ${campaignTitle}`,
        order_id: orderData.id,
        prefill: {
          name: name,
          email: email,
          contact: phone,
        },
        theme: {
          color: '#1E3A8A', // Deep Blue
        },
        // Callback handler
        handler: async function (response) {
          try {
            setLoading(true);
            
            // Step 3: Verify payment signature on backend
            const verifyResponse = await fetch('/api/verify', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyResponse.json();

                        if (verifyResponse.ok && verifyData.signatureIsValid) {
              // Save donation in user profile if logged in
              addDonation({
                payment_id: response.razorpay_payment_id,
                order_id: response.razorpay_order_id,
                amount: amount,
                campaignTitle: campaignTitle,
                campaignId: campaignId
              });
              // Redirect to success page
              router.push(`/success?payment_id=${response.razorpay_payment_id}&order_id=${response.razorpay_order_id}`);
            } else {
              throw new Error(verifyData.error || 'Signature verification failed');
            }
          } catch (err) {
            router.push(`/failure?message=${encodeURIComponent(err.message || 'Signature verification failed')}`);
          } finally {
            setLoading(false);
          }
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            console.log('Razorpay modal dismissed by user');
          },
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (err) {
      console.error('Checkout error:', err);
      setValidationError(err.message || 'An error occurred during checkout setup.');
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className={styles.header}>
          <h2 className={styles.title}>Make a Donation</h2>
          <p className={styles.subtitle}>Supporting: {campaignTitle}</p>
        </div>

        <div className={styles.body}>
          <form onSubmit={handlePay}>
            {/* Amount Section */}
            <div className={styles.inputGroup}>
              <h3 className={styles.sectionTitle}>Select Donation Amount</h3>
              <div className={styles.presetGrid}>
                {presets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${styles.presetBtn} ${amount === preset ? styles.presetBtnActive : ''}`}
                    onClick={() => {
                      setAmount(preset);
                      setValidationError('');
                    }}
                  >
                    ₹{parseInt(preset).toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              <div className={styles.amountWrapper}>
                <span className={styles.currencySymbol}>₹</span>
                <input
                  type="number"
                  className={styles.amountInput}
                  placeholder="Enter custom amount"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setValidationError('');
                  }}
                  min="1"
                  required
                />
              </div>
            </div>

            {/* Donor Information Section */}
            <div className={styles.inputGroup}>
              <h3 className={styles.sectionTitle}>Donor Details</h3>
              <div className={styles.formGrid}>
                <div className={styles.formField}>
                  <label className={styles.formLabel}>Full Name</label>
                  <input
                    type="text"
                    className={styles.formInput}
                    placeholder="E.g. Saravanan P"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formField}>
                  <label className={styles.formLabel}>Email Address</label>
                  <input
                    type="email"
                    className={styles.formInput}
                    placeholder="E.g. saravanan@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formField}>
                  <label className={styles.formLabel}>Mobile Number</label>
                  <input
                    type="tel"
                    className={styles.formInput}
                    placeholder="E.g. 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    maxLength="10"
                    required
                  />
                </div>
              </div>
            </div>

            {validationError && <p className={styles.errorText}>{validationError}</p>}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              style={{ marginTop: '16px' }}
            >
              <Lock size={16} /> Proceed to Pay ₹{parseFloat(amount || 0).toLocaleString('en-IN')}
            </Button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              marginTop: '16px',
              color: 'var(--gray-500)',
              fontSize: '0.8rem'
            }}>
              <ShieldCheck size={16} color="var(--secondary)" />
              <span>Payments are secured & verified via HMAC SHA256</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
