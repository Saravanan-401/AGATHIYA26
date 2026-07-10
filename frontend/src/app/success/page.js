'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, Heart, ArrowRight } from 'lucide-react';
import Button from '@/components/atoms/Button';

function SuccessContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('payment_id') || 'Mock_Payment_ID_123';
  const orderId = searchParams.get('order_id') || 'Mock_Order_ID_456';

  return (
    <div style={{
      maxWidth: '500px',
      width: '100%',
      backgroundColor: 'var(--white)',
      padding: '40px',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-lg)',
      textAlign: 'center',
      borderTop: '5px solid var(--secondary)',
      animation: 'fadeIn 0.5s ease'
    }}>
      <CheckCircle size={64} color="var(--secondary)" style={{ marginBottom: '24px' }} />
      
      <h1 style={{ fontSize: '1.8rem', color: 'var(--dark)', marginBottom: '16px' }}>
        Donation Successful!
      </h1>
      
      <p style={{ color: 'var(--dark-light)', fontSize: '1rem', marginBottom: '24px', lineHeight: '1.5' }}>
        Thank you for your kindness. Your support will go a long way in making a positive difference. We have verified your signature securely.
      </p>

      <div style={{
        backgroundColor: 'var(--light)',
        padding: '16px',
        borderRadius: '8px',
        textAlign: 'left',
        marginBottom: '32px',
        fontSize: '0.9rem'
      }}>
        <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
          <strong style={{ color: 'var(--dark)' }}>Order ID:</strong>
          <span style={{ fontFamily: 'monospace', color: 'var(--dark-light)' }}>{orderId}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <strong style={{ color: 'var(--dark)' }}>Payment ID:</strong>
          <span style={{ fontFamily: 'monospace', color: 'var(--dark-light)' }}>{paymentId}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Link href="/">
          <Button variant="primary" fullWidth>
            Go Back Home <ArrowRight size={16} />
          </Button>
        </Link>
        
        <p style={{ fontSize: '0.85rem', color: 'var(--gray-400)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', marginTop: '12px' }}>
          Made with <Heart size={12} fill="var(--primary)" color="var(--primary)" /> for social good
        </p>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      backgroundColor: 'var(--light)',
      padding: '24px'
    }}>
      <Suspense fallback={
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--dark-light)' }}>
          Loading receipt details...
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
