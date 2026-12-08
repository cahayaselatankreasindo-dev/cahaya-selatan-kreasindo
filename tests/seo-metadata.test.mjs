import test from 'node:test';
import assert from 'node:assert/strict';
import { productDetails } from '../src/site.js';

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
  }
});
