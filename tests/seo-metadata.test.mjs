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

test('each product search description includes a product-specific term', () => {
  for (const product of productDetails) {
    const tokens = product.slug.split('-').filter((token) => token.length >= 4);
    const description = product.metaDescription.toLowerCase();
    assert.ok(
      tokens.some((token) => description.includes(token)),
      'Description should identify ' + product.slug
    );
  }
});
