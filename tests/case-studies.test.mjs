import test from 'node:test';
import assert from 'node:assert/strict';
import { caseStudies, portfolio, serviceDetails } from '../src/site.js';

const portfolioImages = new Set(portfolio.map((item) => item.img));
const serviceSlugs = new Set(serviceDetails.map((item) => item.slug));

test('case study slugs are unique and URL-safe', () => {
  const slugs = caseStudies.map((study) => study.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test('every case study uses existing portfolio images and service pages', () => {
  for (const study of caseStudies) {
    assert.ok(study.title && study.description && study.client && study.location);
    assert.ok(Array.isArray(study.images) && study.images.length > 0);
    for (const image of study.images) assert.ok(portfolioImages.has(image), 'Missing portfolio image: ' + study.slug + ' / ' + image);
    const serviceSlug = study.serviceHref.match(/^\/layanan\/([^/]+)\/$/)?.[1];
    assert.ok(serviceSlug && serviceSlugs.has(serviceSlug), 'Unknown service page: ' + study.slug);
  }
});

test('each case study has a distinct WhatsApp consultation message', () => {
  const messages = caseStudies.map((study) => study.waMessage);
  assert.equal(new Set(messages).size, messages.length);
  for (const message of messages) assert.match(message, /^Halo CSK,/);
});
