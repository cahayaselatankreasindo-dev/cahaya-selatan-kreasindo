import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { caseStudies, portfolio, serviceDetails } from '../src/site.js';

const portfolioImages = new Set(portfolio.map((item) => item.img));
const serviceSlugs = new Set(serviceDetails.map((item) => item.slug));
const sourceImage = (name) => new URL('../src/img/' + name + '.webp', import.meta.url);

test('case study slugs are unique and URL-safe', () => {
  const slugs = caseStudies.map((study) => study.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});

test('every case study uses existing portfolio images and service pages', () => {
  for (const study of caseStudies) {
    assert.ok(study.title && study.description && study.client && (study.location || study.eventName));
    assert.ok(Array.isArray(study.images) && study.images.length > 0);
    for (const image of study.images) {
      assert.ok(portfolioImages.has(image), 'Missing portfolio image: ' + study.slug + ' / ' + image);
      assert.ok(existsSync(sourceImage(image)), 'Missing source image: ' + image);
    }
    const serviceSlug = study.serviceHref.match(/^\/layanan\/([^/]+)\/$/)?.[1];
    assert.ok(serviceSlug && serviceSlugs.has(serviceSlug), 'Unknown service page: ' + study.slug);
    assert.ok(study.relatedGuide?.href, 'Missing related guide: ' + study.slug);
    const guideSlug = study.relatedGuide.href.split('/').filter(Boolean).at(-1);
    assert.ok(existsSync(new URL('../src/content/blog/' + guideSlug + '.md', import.meta.url)), 'Missing guide: ' + guideSlug);
  }
});

test('case study meta descriptions stay within search snippet limits', () => {
  for (const study of caseStudies) {
    const description = study.metaDescription ?? study.description;
    assert.ok(description.length >= 70 && description.length <= 160, study.slug + ' meta description length: ' + description.length);
  }
});

test('each case study has a distinct WhatsApp consultation message', () => {
  const messages = caseStudies.map((study) => study.waMessage);
  assert.equal(new Set(messages).size, messages.length);
  for (const message of messages) assert.match(message, /^Halo CSK,/);
});

test('a portfolio image belongs to no more than one case study', () => {
  const images = caseStudies.flatMap((study) => study.images);
  assert.equal(new Set(images).size, images.length);
});
