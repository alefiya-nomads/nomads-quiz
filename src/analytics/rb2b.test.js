/**
 * RB2B loader — run with:  node --test src/analytics/rb2b.test.js
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initRB2B } from './rb2b.js';

test('adds the RB2B script once, with the Framer key and a valid URL', () => {
  const added = [];
  const first = { parentNode: { insertBefore: (el) => added.push(el) } };
  globalThis.window = {};
  globalThis.document = {
    createElement: () => ({}),
    getElementsByTagName: () => [first],
    head: { appendChild: (el) => added.push(el) },
  };
  initRB2B();
  initRB2B(); // second call is a no-op
  assert.equal(added.length, 1);
  assert.equal(added[0].src, 'https://ddwl4m2hdecbv.cloudfront.net/b/Q6J2RHJ7KK6D/Q6J2RHJ7KK6D.js.gz');
  assert.equal(added[0].async, true);
  assert.deepEqual(globalThis.window.reb2b, { loaded: true });
});

test('does nothing if RB2B is already on the page', () => {
  const added = [];
  globalThis.window = { reb2b: { loaded: true } };
  globalThis.document = { createElement: () => ({}), getElementsByTagName: () => [], head: { appendChild: (el) => added.push(el) } };
  initRB2B();
  assert.equal(added.length, 0);
});

test('works on a page with no other scripts', () => {
  const added = [];
  globalThis.window = {};
  globalThis.document = { createElement: () => ({}), getElementsByTagName: () => [], head: { appendChild: (el) => added.push(el) } };
  initRB2B();
  assert.equal(added.length, 1);
});
