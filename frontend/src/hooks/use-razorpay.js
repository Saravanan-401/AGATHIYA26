'use client';

import { useState, useEffect } from 'react';

export default function useRazorpay() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // If Razorpay script is already present on the page, don't load it again
    if (window.Razorpay) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      setIsLoaded(true);
    };
    script.onerror = () => {
      setError(true);
      console.error('Failed to load Razorpay SDK');
    };

    document.body.appendChild(script);

    return () => {
      // We don't remove it on unmount to keep it cached for other pages
    };
  }, []);

  return { isLoaded, error };
}
