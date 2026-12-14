/**
 * Cookie banner — EU / EEA / UK / Switzerland visitors get Accept / Decline;
 * everyone else gets a simple notice with one "OK" (user, Dec 14; logic in
 * consent.js). Brand look: Montserrat body, Roboto Mono
 * label on a light cream card, and the results page's own buttons (booking pink for Accept, the
 * workshop ice blue for Decline — same size, so saying no is as easy as yes).
 *
 * Copy: placeholder written by us (Dec 2) — to be approved by Yemi/Alefiya.
 * No privacy-policy link yet: there's no policy page to link to.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  getConsentSnapshot,
  subscribeConsent,
  setConsent,
  openConsentSettings,
  acknowledgeNotice,
} from './consent.js';
import './cookie-banner.css';

let cached = getConsentSnapshot();
function snapshot() {
  const next = getConsentSnapshot();
  if (
    next.state !== cached.state ||
    next.needsBanner !== cached.needsBanner ||
    next.consentRegion !== cached.consentRegion ||
    next.needsNotice !== cached.needsNotice
  ) {
    cached = next;
  }
  return cached;
}

export default function CookieBanner() {
  const { needsBanner, consentRegion, state, needsNotice } = useSyncExternalStore(
    subscribeConsent,
    snapshot,
    snapshot
  );
  const open = needsBanner || needsNotice;
  const panelRef = useRef(null);
  const [space, setSpace] = useState(0);

  // While the banner is open, an invisible spacer after the page gives the
  // same room as the banner, so the page's last answer / Continue button can
  // still be scrolled above it (the banner never blocks the quiz). Gone once
  // a choice is made.
  useEffect(() => {
    if (!open || !panelRef.current) return undefined;
    const el = panelRef.current;
    const fit = () => setSpace(el.offsetHeight + 24);
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [open]);

  if (needsBanner) {
    return (
      <>
      <div className="ckb-space" aria-hidden="true" style={{ height: space }} />
      <section className="ckb" role="region" aria-label="Cookie choices">
        <div className="ckb__inner" ref={panelRef}>
          <div className="ckb__text">
            <p className="ckb__label">Cookies</p>
            <p className="ckb__body">
              We&rsquo;d like to use cookies for analytics, session recordings, LinkedIn ads and
              visitor identification. They stay off unless you accept. Change this any time in
              &ldquo;Cookie settings&rdquo;.
            </p>
          </div>
          <div className="ckb__btns">
            <button type="button" className="ckb__btn ckb__btn--accept" onClick={() => setConsent('granted')}>
              Accept
            </button>
            <button type="button" className="ckb__btn ckb__btn--decline" onClick={() => setConsent('denied')}>
              Decline
            </button>
          </div>
        </div>
      </section>
      </>
    );
  }

  // Everyone outside the EU/EEA/UK/CH: a simple notice, one "OK".
  if (needsNotice) {
    return (
      <>
      <div className="ckb-space" aria-hidden="true" style={{ height: space }} />
      <section className="ckb ckb--notice" role="region" aria-label="Cookie notice">
        <div className="ckb__inner" ref={panelRef}>
          <div className="ckb__text">
            <p className="ckb__label">Cookies</p>
            <p className="ckb__body">
              We use cookies for analytics, session recordings, LinkedIn ads and visitor
              identification.
            </p>
          </div>
          <div className="ckb__btns">
            <button type="button" className="ckb__btn ckb__btn--accept" onClick={acknowledgeNotice}>
              OK
            </button>
          </div>
        </div>
      </section>
      </>
    );
  }

  // After a choice: a small way back in, only for visitors who were asked.
  if (consentRegion && state !== 'pending') {
    return (
      <div className="ckb-foot">
        <button type="button" className="ckb-settings" onClick={openConsentSettings}>
          Cookie settings
        </button>
      </div>
    );
  }
  return null;
}
