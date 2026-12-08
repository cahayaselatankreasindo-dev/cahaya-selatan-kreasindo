import test from 'node:test';
import assert from 'node:assert/strict';
import { productDetails } from '../src/site.js';

test('all product pages have concise, unique search descriptions', () => {
  assert.equal(productDetails.length, 17);
  const descriptions = productDetails.map((product) => product.metaDescription);
  assert.ok(descriptions.every((value) => typeof value === 'string' && value.length >= 70 && value.length <= 160));
  assert.equal(new Set(descriptions).size, descriptions.length);
});

test('product search descriptions are specific to their product', () => {
  for (const product of productDetails) {
    assert.ok(product.metaDescription.toLowerCase().includes(product.title.split(/[ &]/)[0].toLowerCase()), 'Description should identify ' + product.slug);
  }
});
