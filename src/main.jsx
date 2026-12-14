import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { initClarity, clarityConsent } from './analytics/clarity.js';
import { initGA } from './analytics/ga.js';
import { initLinkedIn } from './analytics/linkedin.js';
import { initRB2B } from './analytics/rb2b.js';
import { persistUtm } from './analytics/utmSource.js';
import { startConsent, getConsentSnapshot } from './consent/consent.js';
import CookieBanner from './consent/CookieBanner.jsx';
import './styles/global.css';
import './styles/button.css';

// Trackers load through the cookie banner: straight away for visitors outside
// the EU/EEA/UK/Switzerland (as before), only after "Accept" inside it.
// Each tracker starts on its own, so one failing never stops the others.
const run = (fn) => {
  try {
    fn();
  } catch {
    /* a tracker failed to start: the page and the other trackers carry on */
  }
};
startConsent({
  load() {
    run(initClarity); // Microsoft Clarity — heatmaps + recordings
    if (getConsentSnapshot().consentRegion) run(() => clarityConsent(true));
    run(initGA); // GA4 — behavioural events
    run(initLinkedIn); // LinkedIn Insight Tag
    run(initRB2B); // RB2B visitor identification
    run(persistUtm); // keep this visit's UTM source for the dashboard + Kit
  },
  revoke() {
    run(() => clarityConsent(false));
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <CookieBanner />
  </React.StrictMode>
);
