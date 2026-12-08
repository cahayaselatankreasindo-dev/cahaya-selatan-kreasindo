import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productDetails, serviceDetails } from '../src/site.js';

const readSource = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('all product pages have unique, concise meta descriptions', () => {
  assert.equal(productDetails.length, 17, 'Expected the complete CSK product catalog');
  const descriptions = productDetails.map((product) => product.metaDescription);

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

test('service SEO titles and descriptions stay within snippet limits', () => {
  assert.equal(serviceDetails.length, 7, 'Expected the complete CSK service catalog');
  for (const service of serviceDetails) {
    const title = service.seoTitle ?? service.metaTitle;
    const description = service.seoDescription ?? service.description;
    assert.ok(title && title.length <= 60, service.slug + ' title is too long: ' + title?.length);
    assert.ok(
      description && description.length >= 70 && description.length <= 160,
      service.slug + ' description length: ' + description?.length
    );
  }
});

test('privacy and product catalog snippets stay concise', () => {
  const privacy = readSource('src/pages/kebijakan-privasi.astro');
  const privacyDescription = privacy.match(/const privacyDescription = '([^']+)'/)?.[1];
  assert.ok(
    privacyDescription && privacyDescription.length >= 70 && privacyDescription.length <= 160,
    'Privacy page description must stay between 70 and 160 characters'
  );

  const catalog = readSource('src/pages/produk/index.astro');
  const title = catalog.match(/<Base title="([^"]+)"/)?.[1];
  const cleanTitle = title?.replace(/\s*\|\s*CSK$/i, '');
  assert.ok(cleanTitle && (cleanTitle + ' | CSK').length <= 60, 'Product catalog title is too long');
});

test('404 page is noindex and offers useful recovery links', () => {
  const base = readSource('src/layouts/Base.astro');
  const notFound = readSource('src/pages/404.astro');
  assert.match(base, /noindex = false/);
  assert.match(base, /name="robots" content="noindex, nofollow"/);
  assert.match(notFound, /noindex=\{true\}/);
  for (const path of ['/', '/layanan/', '/portofolio/', '/kontak/']) {
    assert.ok(notFound.includes('href="' + path + '"'), 'Missing 404 recovery link: ' + path);
  }
});
