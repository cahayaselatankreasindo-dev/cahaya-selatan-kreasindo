import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productDetails, serviceDetails } from '../src/site.js';

test('all product pages have concise, unique search descriptions', () => {
  assert.equal(productDetails.length, 17);
  const descriptions = productDetails.map((product) => product.metaDescription);
  assert.ok(descriptions.every((value) => typeof value === 'string' && value.length >= 70 && value.length <= 160));
  assert.equal(new Set(descriptions).size, descriptions.length);
});

test('each product search description includes a product-specific term', () => {
  for (const product of productDetails) {
    const tokens = product.slug.split('-').filter((token) => token.length >= 4);
    const description = product.metaDescription.toLowerCase();
    assert.ok(tokens.some((token) => description.includes(token)), 'Description should identify ' + product.slug);
    assert.ok((product.title + ' Custom | CSK').length <= 65, 'Product title is too long: ' + product.slug);
  }
});

test('service SEO titles and descriptions stay within snippet limits', () => {
  for (const service of serviceDetails) {
    const title = service.seoTitle ?? service.metaTitle;
    const description = service.seoDescription ?? service.description;
    assert.ok(title.length <= 60, service.slug + ' title is too long: ' + title.length);
    assert.ok(description.length >= 70 && description.length <= 160, service.slug + ' description length: ' + description.length);
  }
});

test('privacy and product catalog snippets stay concise', () => {
  const privacy = readFileSync(new URL('../src/pages/kebijakan-privasi.astro', import.meta.url), 'utf8');
  const privacyDescription = privacy.match(/const privacyDescription = '([^']+)'/)?.[1];
  assert.ok(privacyDescription && privacyDescription.length >= 70 && privacyDescription.length <= 160);

  const catalog = readFileSync(new URL('../src/pages/produk/index.astro', import.meta.url), 'utf8');
  const title = catalog.match(/<Base title="([^"]+)"/)?.[1];
  assert.ok(title && title.length + ' | CSK'.length <= 60);
});
