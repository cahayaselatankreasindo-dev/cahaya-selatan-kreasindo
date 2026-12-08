import test from 'node:test';
import assert from 'node:assert/strict';
import { productDetails } from '../src/site.js';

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
