/**
 * RB2B — identifies the (US) people and companies visiting, for Alefiya.
 * Slack, Dec 2026: Yemi asked for it on the quiz landing page, the quiz and
 * the results page (already on the Framer site, same key).
 *
 * The exact snippet RB2B gives (key Q6J2RHJ7KK6D), with the straight quotes
 * a browser needs — the Slack paste had curly quotes, which won't run.
 * Loaded through the cookie banner (src/consent/consent.js): straight away
 * outside the EU/EEA/UK/Switzerland, only after "Accept" inside it.
 * The `window.reb2b` check means it can never load twice on a page.
 */
const RB2B_KEY = 'Q6J2RHJ7KK6D';

export function initRB2B() {
  if (typeof window === 'undefined' || window.reb2b) return;
  window.reb2b = { loaded: true };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://ddwl4m2hdecbv.cloudfront.net/b/' + RB2B_KEY + '/' + RB2B_KEY + '.js.gz';
  const first = document.getElementsByTagName('script')[0];
  if (first && first.parentNode) first.parentNode.insertBefore(s, first);
  else document.head.appendChild(s);
}
