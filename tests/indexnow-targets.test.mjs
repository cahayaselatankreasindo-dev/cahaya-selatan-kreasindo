import test from 'node:test';
import assert from 'node:assert/strict';
import { hasIndexableChanges, selectIndexNowUrls } from '../scripts/indexnow-targets.mjs';

const urls = [
  'https://cahayaselatankreasindo.my.id/',
  'https://cahayaselatankreasindo.my.id/layanan/',
  'https://cahayaselatankreasindo.my.id/layanan/booth-pameran/',
  'https://cahayaselatankreasindo.my.id/produk/',
  'https://cahayaselatankreasindo.my.id/produk/floor-standing-display-fsdu/',
  'https://cahayaselatankreasindo.my.id/blog/',
  'https://cahayaselatankreasindo.my.id/blog/checklist-brief-booth-pameran-custom/',
  'https://cahayaselatankreasindo.my.id/area-layanan/',
  'https://cahayaselatankreasindo.my.id/portofolio/',
  'https://cahayaselatankreasindo.my.id/portofolio/booth-jasa-tirta-ii-kip-2025/',
];

test('documentation, tests and workflow-only changes do not trigger IndexNow', () => {
  const changed = ['docs/SEO-STRATEGY.md', 'tests/seo-metadata.test.mjs', '.github/workflows/indexnow-notify.yml'];
  assert.equal(hasIndexableChanges(changed), false);
  assert.deepEqual(selectIndexNowUrls(changed, urls), []);
});

test('a single static page change submits only its canonical URL', () => {
  assert.deepEqual(
    selectIndexNowUrls(['src/pages/area-layanan.astro'], urls),
    ['https://cahayaselatankreasindo.my.id/area-layanan/']
  );
});

test('a dynamic product template change submits only product URLs', () => {
  assert.deepEqual(
    selectIndexNowUrls(['src/pages/produk/[slug].astro'], urls),
    [
      'https://cahayaselatankreasindo.my.id/produk/',
      'https://cahayaselatankreasindo.my.id/produk/floor-standing-display-fsdu/',
    ]
  );
});

test('a blog article change submits the article and blog index only', () => {
  assert.deepEqual(
    selectIndexNowUrls(['src/content/blog/checklist-brief-booth-pameran-custom.mdx'], urls),
    [
      'https://cahayaselatankreasindo.my.id/blog/',
      'https://cahayaselatankreasindo.my.id/blog/checklist-brief-booth-pameran-custom/',
    ]
  );
});

test('shared layout and business data changes submit the full sitemap', () => {
  assert.deepEqual(selectIndexNowUrls(['src/layouts/Base.astro'], urls), [...urls].sort());
  assert.deepEqual(selectIndexNowUrls(['src/site.js'], urls), [...urls].sort());
});

test('API-only and noindex 404 changes do not submit URLs', () => {
  const changed = ['src/pages/api/lead.ts', 'src/pages/404.astro'];
  assert.equal(hasIndexableChanges(changed), false);
  assert.deepEqual(selectIndexNowUrls(changed, urls), []);
});

test('unknown application source changes fail safe by submitting the sitemap', () => {
  assert.deepEqual(selectIndexNowUrls(['src/utils/new-helper.ts'], urls), [...urls].sort());
});
