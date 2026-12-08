import test from 'node:test';
import assert from 'node:assert/strict';
import { productDetails, serviceDetails } from '../src/site.js';
import { readFileSync } from 'node:fs';

test('all product pages have unique, concise meta descriptions', () => {
  const descriptions = productDetails.map((product) => product.metaDescription);
  assert.ok(descriptions.length >= 15, 'Expected the complete CSK product catalog');

  for (const product of productDetails) {
    assert.ok(
      typeof product.metaDescription === 'string',
      'Missing metaDescription: ' + product.slug
    );
    assert.ok(
      product.metaDescription.length >= 70 && product.metaDescription.length <= 160,
      product.slug + ' meta description length is ' + product.metaDescription.length
    );
    assert.ok(
      (product.title + ' Custom | CSK').length <= 65,
      product.slug + ' title is too long'
    );
  }

  assert.equal(new Set(descriptions).size, descriptions.length, 'Product meta descriptions must be unique');
});

test('each product meta description contains a product-specific search term', () => {
  for (const product of productDetails) {
    const terms = product.slug.split('-').filter((term) => term.length >= 4);
    const description = product.metaDescription.toLowerCase();
    assert.ok(
      terms.some((term) => description.includes(term)),
      'Meta description should identify the product: ' + product.slug
    );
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
