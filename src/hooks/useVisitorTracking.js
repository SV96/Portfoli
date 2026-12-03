import { useEffect } from 'react';

const TRACKER_URL = import.meta.env.VITE_TRACKER_URL;

// Sends one visit per browser session to the Cloudflare Worker, which records the IP.
export default function useVisitorTracking() {
  useEffect(() => {
    if (!TRACKER_URL || sessionStorage.getItem('visit-logged')) return;
    sessionStorage.setItem('visit-logged', '1');
    fetch(`${TRACKER_URL}/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: location.pathname, referrer: document.referrer }),
      keepalive: true,
    }).catch(() => {});
  }, []);
}
