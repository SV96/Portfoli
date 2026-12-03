import { useEffect } from 'react';

const TRACKER_URL = import.meta.env.VITE_TRACKER_URL;

// Sends one visit per browser session to the Cloudflare Worker, which records the IP.
// Uses a text/plain body so the browser makes a "simple" request with no CORS preflight.
export default function useVisitorTracking() {
  useEffect(() => {
    if (!TRACKER_URL || sessionStorage.getItem('visit-logged')) return;
    fetch(`${TRACKER_URL}/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify({ path: location.pathname, referrer: document.referrer }),
    })
      .then((res) => {
        if (res.ok) sessionStorage.setItem('visit-logged', '1');
      })
      .catch(() => {});
  }, []);
}
