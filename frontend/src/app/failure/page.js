'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import Button from '@/components/atoms/Button';

function FailureContent() {
  const searchParams = useSearchParams();
  const errorMessage = searchParams.get('message') || 'The transaction was cancelled or declined by the bank.';

  return (
    <div style={{
      maxWidth: '500px',
      width: '100%',
      backgroundColor: 'var(--white)',
      padding: '40px',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-lg)',
      textAlign: 'center',
      borderTop: '5px solid var(--primary)',
      animation: 'fadeIn 0.5s ease'
    }}>
      <AlertCircle size={64} color="var(--primary)" style={{ marginBottom: '24px' }} />
      
      <h1 style={{ fontSize: '1.8rem', color: 'var(--dark)', marginBottom: '16px' }}>
        Donation Failed
      </h1>
      
      <p style={{ color: 'var(--dark-light)', fontSize: '1rem', marginBottom: '24px', lineHeight: '1.5' }}>
        We couldn't process your payment. 
      </p>

      <div style={{
        backgroundColor: 'var(--primary-light)',
        border: '1px solid rgba(240, 90, 101, 0.2)',
        color: 'var(--primary-hover)',
        padding: '16px',
        borderRadius: '8px',
        textAlign: 'left',
        marginBottom: '32px',
        fontSize: '0.9rem',
        lineHeight: '1.5'
      }}>
        <strong>Reason:</strong> {errorMessage}
      </div>

      <div style={{ display: 'flex', gap: '16px' }}>
        <Link href="/" style={{ flex: 1 }}>
          <Button variant="outline" fullWidth>
            <ArrowLeft size={16} /> Home
          </Button>
        </Link>
        <Link href="/" style={{ flex: 1 }}>
          <Button variant="primary" fullWidth>
            Retry Pay <RefreshCw size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function FailurePage() {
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
          Loading error details...
        </div>
      }>
        <FailureContent />
      </Suspense>
    </div>
  );
}
