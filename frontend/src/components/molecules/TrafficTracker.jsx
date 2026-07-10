'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function TrafficTracker() {
  const searchParams = useSearchParams();

  useEffect(() => {
    // Prevent double tracking in the same session
    if (sessionStorage.getItem('agathiya_session_tracked') === 'true') {
      return;
    }

    // Determine traffic source from UTM parameter or referrer
    let source = 'direct';
    const utmSource = searchParams.get('utm_source');

    if (utmSource) {
      source = utmSource;
    } else if (document.referrer) {
      const ref = document.referrer.toLowerCase();
      if (ref.includes('google.com') && !ref.includes('googleads')) {
        source = 'organic';
      } else if (ref.includes('googleads') || ref.includes('doubleclick')) {
        source = 'google ads';
      } else if (ref.includes('facebook.com') || ref.includes('fb.com')) {
        source = 'facebook';
      } else if (ref.includes('instagram.com')) {
        source = 'instagram';
      } else if (ref.includes('whatsapp.com')) {
        source = 'whatsapp';
      } else if (ref.includes('linkedin.com')) {
        source = 'linkedin';
      } else if (ref.includes('t.co') || ref.includes('twitter.com') || ref.includes('x.com')) {
        source = 'twitter';
      } else {
        source = new URL(document.referrer).hostname || 'direct';
      }
    }

    // Determine if new user based on local storage
    const isNew = localStorage.getItem('agathiya_visited') !== 'true';

    // Send tracking ping to Express backend
    fetch('http://localhost:5000/api/traffic/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: source,
        isNew: isNew
      })
    })
    .then(res => res.json())
    .then(() => {
      sessionStorage.setItem('agathiya_session_tracked', 'true');
      localStorage.setItem('agathiya_visited', 'true');
    })
    .catch(err => console.warn('Traffic tracking failed:', err));
  }, [searchParams]);

  return null;
}
