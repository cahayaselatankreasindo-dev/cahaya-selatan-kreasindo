import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productDetails, site } from '../src/site.js';

const readSource = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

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

test('updated landing pages have concise search descriptions', () => {
  const pageCases = [
    ['src/pages/index.astro', /description="([^"]+)"/],
    ['src/pages/apa-itu-posm.astro', /description="([^"]+)"/],
    ['src/pages/area-layanan.astro', /description="([^"]+)"/],
    ['src/pages/layanan.astro', /description="([^"]+)"/],
    ['src/pages/portofolio/booth-512-slow-move-bazaar.astro', /description="([^"]+)"/],
    ['src/pages/produk/index.astro', /description="([^"]+)"/],
  ];

  for (const [path, pattern] of pageCases) {
    const source = readSource(path);
    const match = source.match(pattern);
    assert.ok(match, 'Missing meta description in ' + path);
    assert.ok(
      match[1].length >= 70 && match[1].length <= 165,
      path + ' description length is ' + match[1].length
    );
  }

  const contactSource = readSource('src/pages/kontak.astro');
  const tick = String.fromCharCode(96);
  const marker = 'description={' + tick;
  const start = contactSource.indexOf(marker);
  assert.ok(start >= 0, 'Missing contact page meta description');
  const valueStart = start + marker.length;
  const valueEnd = contactSource.indexOf(tick + '}', valueStart);
  assert.ok(valueEnd > valueStart, 'Invalid contact page meta description template');
  const contactDescription = contactSource.slice(valueStart, valueEnd)
    .replace('$' + '{site.waDisplay}', site.waDisplay)
    .replace('$' + '{site.email}', site.email);
  assert.ok(
    contactDescription.length >= 70 && contactDescription.length <= 165,
    'Contact page description length is ' + contactDescription.length
  );
});

test('the three updated blog titles fit the search title limit', () => {
  const blogFiles = [
    'src/content/blog/harga-rak-display-custom-di-indonesia.md',
    'src/content/blog/jasa-neon-box-signage-jakarta.md',
    'src/content/blog/vendor-booth-pameran-jcc-jexpo.md',
  ];

  for (const path of blogFiles) {
    const source = readSource(path);
    const match = source.match(/^title:\s*"([^"]+)"/m);
    assert.ok(match, 'Missing blog title in ' + path);
    assert.ok(
      (match[1] + ' | CSK').length <= 65,
      path + ' rendered title is too long'
    );
  }
});
