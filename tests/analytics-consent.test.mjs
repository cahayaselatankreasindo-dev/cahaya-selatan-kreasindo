import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [base, footer, inquiry, quote] = await Promise.all([
  readFile(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/Footer.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/LeadInquiryForm.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/QuoteForm.astro', import.meta.url), 'utf8'),
]);

test('GA4 is gated behind explicit consent and canonical host', () => {
  assert.match(base, /csk-analytics-consent/);
  assert.match(base, /analytics_storage:'denied'/);
  assert.match(base, /analytics_storage:'granted'/);
  assert.match(base, /isCanonicalHost/);
  assert.match(base, /if \(!isCanonicalHost \|\| loaded \|\| !hasConsent\(\)\) return/);
  assert.match(base, /window\.gtag\('consent', 'update', \{ analytics_storage:'granted'/);
  assert.ok(base.includes('</head>\n  <body'), 'Base layout must close head before body');
  assert.match(base, /csk-cookie-banner/);
});

test('cookie settings are reachable from footer', () => {
  assert.match(footer, /Pengaturan Cookie/);
  assert.match(footer, /cskShowCookieSettings/);
});

test('new inquiry and existing product forms only emit conversion events after consent', () => {
  assert.match(inquiry, /cskHasAnalyticsConsent/);
  assert.match(inquiry, /generate_lead/);
  assert.match(quote, /cskHasAnalyticsConsent/);
});
