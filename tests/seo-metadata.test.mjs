import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { areas, caseStudies, productDetails, serviceDetails, site } from '../src/site.js';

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
  assert.ok(title && (title + ' | CSK').length <= 60, 'Product catalog title is too long');
});

test('404 page is noindex and offers useful recovery links', () => {
  const base = readSource('src/layouts/Base.astro');
  const notFound = readSource('src/pages/404.astro');
  assert.match(base, /noindex = false/);
  assert.match(base, /name="robots" content="noindex, follow"/);
  assert.match(notFound, /noindex=\{true\}/);
  for (const path of ['/', '/layanan/', '/portofolio/', '/kontak/']) {
    assert.ok(notFound.includes('href="' + path + '"'), 'Missing 404 recovery link: ' + path);
  }
});

test('service-area copy stays within verified operating claims', () => {
  const details = areas.map((area) => area.detail).join(' ').toLowerCase();
  for (const unsupportedClaim of [
    'di hari yang sama',
    'armada sendiri',
    'di luar jam operasional mall',
    'area harian kami',
  ]) {
    assert.ok(!details.includes(unsupportedClaim), 'Unsupported service promise remains: ' + unsupportedClaim);
  }

  for (const areaName of ['Tangerang Selatan', 'Tangerang & Kabupaten Tangerang', 'Jakarta', 'Depok, Bogor & Bekasi']) {
    assert.ok(areas.some((area) => area.name === areaName), 'Missing service area: ' + areaName);
  }

  const areaPage = readSource('src/pages/area-layanan.astro');
  assert.match(areaPage, /Pengiriman dan pemasangan disepakati dalam ruang lingkup penawaran/);
  assert.match(areaPage, /Kelayakan pengiriman, kebutuhan pemasangan, dan biaya mobilisasi ditentukan/);
  assert.doesNotMatch(areaPage, /dikerjakan oleh tim CSK sesuai ruang lingkup pekerjaan/);
});

test('local business schema uses verified contact details without self-serving review markup', () => {
  const base = readSource('src/layouts/Base.astro');
  assert.match(base, /'@type': 'LocalBusiness'/);
  assert.match(base, /alternateName: 'CSK'/);
  assert.match(base, /contactType: 'sales'/);
  assert.match(base, /availableLanguage: \['Indonesian'\]/);
  assert.match(base, /hasMap:/);
  assert.match(base, /knowsAbout: \[/);
  assert.match(base, /https:\/\/www\.instagram\.com/);
  assert.match(base, /https:\/\/www\.threads\.com/);
  const sameAs = base.match(/sameAs:\s*\[([\s\S]*?)\]/)?.[1] ?? '';
  assert.ok(sameAs.includes('instagram.com'));
  assert.ok(sameAs.includes('threads.com'));
  assert.ok(sameAs.includes('tiktok.com'));
  assert.equal(site.tiktok, 'cahayaselatankreasindo');
  const footer = readSource('src/components/Footer.astro');
  assert.match(footer, /tiktok\.com\/@\$\{site\.tiktok\}/);
  const llms = readSource('src/pages/llms.txt.ts');
  assert.match(llms, /TikTok @\$\{site\.tiktok\}/);
  assert.ok(!sameAs.includes('wa.me'));
  assert.doesNotMatch(base, /aggregateRating|priceRange/);
});

test('booth service page offers an event-specific WhatsApp brief after the project gallery', () => {
  const service = readSource('src/pages/layanan/[slug].astro');
  assert.ok(service.includes('const boothBriefMessage = ['));
  assert.ok(service.includes('booth_brief_after_gallery'));
  assert.ok(service.includes("s.slug === 'booth-pameran'"));
  for (const field of ['Nama acara dan venue:', 'Tanggal acara:', 'Ukuran area booth:', 'Sisi booth yang terbuka:', 'Tujuan/aktivitas booth:']) {
    assert.ok(service.includes(field), 'Missing booth brief field: ' + field);
  }
  assert.ok(service.includes('/blog/checklist-brief-booth-pameran-custom/'));
  assert.ok(service.includes('/blog/vendor-booth-pameran-jcc-jexpo/'));
});

test('contact WhatsApp brief uses actual line breaks instead of escaped backslash text', () => {
  const contact = readSource('src/pages/kontak.astro');
  const message = contact.match(/const contactMessage = '([^']+)'/)?.[1] ?? '';
  assert.ok(message.includes('\\n'), 'Contact brief should separate fields with line breaks');
  assert.ok(!message.includes('\\\\n'), 'Contact brief must not send literal backslash-n characters');
});

test('booth and signage guides avoid unsupported venue-wide and product-lifespan claims', () => {
  const booth = readSource('src/content/blog/vendor-booth-pameran-jcc-jexpo.md');
  const signage = readSource('src/content/blog/jasa-neon-box-signage-jakarta.md');
  assert.match(booth, /exhibitor manual atau panduan teknis terbaru/);
  assert.match(booth, /Persyaratan juga dapat berbeda antar acara/);
  assert.match(booth, /booth-jasa-tirta-ii-kip-2025/);
  assert.doesNotMatch(booth, /loading biasanya ketat|ICE BSD: booth besar sering memerlukan engineering report dan asuransi/);
  for (const unsupportedClaim of ['5-10 tahun', '5-8 tahun', 'setelah 1 tahun', '10-15 cm']) {
    assert.ok(!signage.includes(unsupportedClaim), 'Unqualified signage lifespan or dimension claim remains: ' + unsupportedClaim);
  }
  assert.match(signage, /ketentuan garansi/);
  assert.match(signage, /IP rating/);
  assert.match(booth, /updatedDate: 2026-12-09/);
  assert.match(signage, /updatedDate: 2026-12-09/);
});

test('all portfolio case studies include unique project context and a useful planning brief', () => {
  assert.equal(caseStudies.length, 5, 'Expected the complete CSK case-study catalog');
  for (const study of caseStudies) {
    assert.ok(study.projectContext && study.projectContext.length >= 180, study.slug + ' needs project-specific context');
    assert.ok(Array.isArray(study.planningPoints) && study.planningPoints.length >= 4, study.slug + ' needs a planning checklist');
    assert.ok(study.planningPoints.every((point) => typeof point === 'string' && point.length >= 20), study.slug + ' has an incomplete planning point');
  }
  const contexts = caseStudies.map((study) => study.projectContext);
  assert.equal(new Set(contexts).size, contexts.length, 'Case-study context must be unique');
});

test('about and contact pages explain the production process and consultation brief', () => {
  const about = readSource('src/pages/tentang.astro');
  const contact = readSource('src/pages/kontak.astro');
  assert.match(about, /Lingkup Produksi/);
  assert.match(about, /Tahapan Pekerjaan/);
  assert.match(about, /serviceDetails\.map/);
  assert.match(contact, /Persiapan Konsultasi/);
  assert.match(contact, /Peninjauan kebutuhan/);
  assert.match(contact, /Klarifikasi teknis/);
  assert.match(contact, /Pembahasan penawaran/);
});

test('GA4 only loads on the canonical production hostname', () => {
  const base = readSource('src/layouts/Base.astro');
  assert.match(base, /window\.location\.hostname === 'cahayaselatankreasindo\.my\.id'/);
  assert.match(base, /window\.gtag\('config', '\$\{GA_ID\}'\)/);
  assert.match(base, /googletagmanager\.com\/gtag\/js\?id=/);
  assert.doesNotMatch(base, /<script async src=/);
});

test('service hub has a complete crawlable directory, local coverage links, and valid inquiry line breaks', () => {
  const hub = readSource('src/pages/layanan.astro');
  assert.equal(serviceDetails.length, 7, 'Expected all seven service lines');
  assert.match(hub, /serviceDetails\.map/);
  assert.ok(hub.includes("href={'/layanan/' + s.slug + '/'}"), 'Every service card must link to its detail route');
  assert.match(hub, /@type': 'CollectionPage'/);
  assert.match(hub, /@type': 'ItemList'/);
  assert.match(hub, /itemListElement: serviceDetails\.map/);
  assert.ok(hub.includes('href="/area-layanan/"'), 'Service hub should link to the local service-area page');
  assert.ok(hub.includes('href="/portofolio/"'), 'Service hub should link to project evidence');
  assert.ok(hub.includes(".join('\\n')"), 'WhatsApp brief should use real newline separators');
  assert.ok(!hub.includes("\\\\n"), 'WhatsApp brief must not contain double-escaped newline text');
});

test('service detail copy avoids unverified delivery, staffing, and timing guarantees', () => {
  const serviceCopy = JSON.stringify(serviceDetails).toLowerCase();
  for (const unsupportedClaim of [
    'di hari yang sama',
    'armada sendiri',
    'pengiriman cepat',
    'produksi cepat',
    'instalasi cepat',
    'tim standby',
    'di luar jam operasional mall',
    'di luar jam buka',
    'malam hari',
    'lebih dari 6 tahun',
    'dikerjakan tim sendiri',
    'oleh tim sendiri',
    'tanpa biaya',
  ]) {
    assert.ok(!serviceCopy.includes(unsupportedClaim), 'Unsupported service guarantee remains: ' + unsupportedClaim);
  }
});

test('service detail template avoids unverified capacity and fixed lead-time promises', () => {
  const template = readSource('src/pages/layanan/[slug].astro').toLowerCase();
  for (const unsupportedClaim of [
    'lead time 7–14 hari kerja',
    'kapasitas 50+ unit per bulan',
    '50+ unit per bulan',
  ]) {
    assert.ok(!template.includes(unsupportedClaim), 'Unsupported production promise remains: ' + unsupportedClaim);
  }
  assert.ok(template.includes('estimasi waktu mengikuti desain, material, volume, dan antrean produksi'));
});
