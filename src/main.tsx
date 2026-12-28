import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import App from './App';
import './index.css';

// Initialize Cloudflare Web Analytics in production if a token is configured
const cfBeaconToken = import.meta.env.VITE_CF_BEACON_TOKEN?.trim();
if (import.meta.env.PROD && cfBeaconToken) {
  const script = document.createElement('script');
  script.defer = true;
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.setAttribute('data-cf-beacon', JSON.stringify({ token: cfBeaconToken, spa: true }));
  document.head.appendChild(script);
}

const rootElement = document.getElementById('root')!;
const application = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (rootElement.dataset.prerendered === 'true') {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}

