import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { caseStudies, portfolio, serviceDetails } from '../src/site.js';

const portfolioImages = new Set(portfolio.map((item) => item.img));
const serviceSlugs = new Set(serviceDetails.map((service) => service.slug));
const sourceImage = (name) => new URL('../src/img/' + name + '.webp', import.meta.url);

test('case study slugs are unique and URL-safe', () => {
  const slugs = caseStudies.map((study) => study.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test('each case study cover image exists in the portfolio', () => {
  for (const study of caseStudies) {
    assert.ok(portfolioImages.has(study.coverImage), 'Missing cover in portfolio: ' + study.slug);
    assert.ok(study.images.includes(study.coverImage), 'Cover not included in gallery: ' + study.slug);
  }
});

test('each case study gallery uses existing portfolio entries and source images', () => {
  for (const study of caseStudies) {
    assert.ok(study.images.length > 0, 'Empty gallery: ' + study.slug);
    for (const image of study.images) {
      assert.ok(portfolioImages.has(image), 'Unknown portfolio image ' + image + ' in ' + study.slug);
      assert.ok(existsSync(sourceImage(image)), 'Missing source image src/img/' + image + '.webp');
    }
  }
});

test('each case study has valid service and related-guide routes', () => {
  for (const study of caseStudies) {
    const serviceSlug = study.serviceHref.split('/').filter(Boolean).at(-1);
    assert.ok(serviceSlugs.has(serviceSlug), 'Unknown service route: ' + study.serviceHref);
    assert.ok(study.relatedGuide && study.relatedGuide.href.startsWith('/blog/'), 'Missing related guide: ' + study.slug);
    const guideSlug = study.relatedGuide.href.split('/').filter(Boolean).at(-1);
    assert.ok(existsSync(new URL('../src/content/blog/' + guideSlug + '.md', import.meta.url)), 'Missing related guide file: ' + guideSlug);
  }
});
