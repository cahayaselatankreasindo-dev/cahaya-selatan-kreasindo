# SEO & Google Traffic Optimization Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the CSK website visibly active on Google Search: improve SERP feature eligibility, keyword targeting, internal/external links, and content depth so it ranks and gets clicks.

**Architecture:** Optimize existing pages first (title/description/H1/FAQ/area keywords), add 3 high-intent long-tail pages that answer specific search queries, strengthen internal links, then off-site (GBP + directory backlinks). No new dependencies; Astro static build.

**Tech Stack:** Astro 7, Tailwind v4, existing `site.js` data model, `astro:content` blog, existing `Base.astro` head/JSON-LD.

**Spec:** User wants "website keliatan aktif di Google Search jadi banyak traffic".

## Global Constraints

- Do not change brand colors, logo, Montserrat typography, or existing layout patterns.
- All edits follow existing `src/site.js` data-driven patterns.
- Keep one H1 per page.
- Do not introduce new dependencies.
- All commits use conventional commit style already in repo history.
- Build must pass: `npm run build`.
- Do not push without explicit user instruction.

---

## Current State Audit

### Already good (confirmed in repo)
- 45 static pages, each with unique title/description/canonical/OG.
- LocalBusiness JSON-LD with geo, hours, NAP, areaServed.
- FAQ JSON-LD on service pages.
- Sitemap + robots.txt + llms.txt.
- 7 blog posts with `relatedService` frontmatter, rendered on service pages via `guides`.
- 7 service pages, 17 product detail pages, 1 case study, portfolio page, area page, contact, about.

### Gaps blocking "active on Google"
1. **Homepage title is weak for search.** Current: `Jasa Booth, Retail Display & POSM Custom | CSK`. It misses "Jakarta/Tangerang" local keyword and "vendor" B2B intent.
2. **Service page titles lack geo modifier.** Example: `/layanan/rak-display-gondola` title is `Jasa Pembuatan Rak Display Custom & Gondola` — no "Tangerang/Jakarta".
3. **No `AggregateRating` / review markup.** Google cannot show star ratings.
4. **No Google Business Profile verification.** Local pack will not show workshop location reliably.
5. **No backlink profile.** No directory submissions, no vendor listings, no local citations.
6. **Blog has 7 posts but not all long-tail queries are covered.** High-intent gaps: "harga rak display", "jasa neon box jakarta", "vendor booth pameran", "cara pasang signage toko".
7. **Internal link depth is okay but service pages don't link to related product detail pages in body text** (only via `relatedProducts` cards).
8. **`og-image.jpg` may still be old palette** (noted in roadmap).

---

## File Structure

| File | Responsibility |
|---|---|
| `src/site.js` | All business data; add `seo` object per service page with local keyword titles |
| `src/pages/index.astro` | Homepage hero/meta + FAQ + internal links |
| `src/pages/layanan/[slug].astro` | Service page template; pull SEO title/desc from data |
| `src/pages/layanan.astro` | Services hub; optimize meta + link to service children |
| `src/pages/portofolio.astro` | Portfolio meta + link to case studies/services |
| `src/pages/tentang.astro` | About meta + link to area/kontak |
| `src/pages/area-layanan.astro` | Area page already good; add schema `areaServed` keywords |
| `src/content/blog/*.md` | Add new long-tail posts |
| `src/layouts/Base.astro` | Add `AggregateRating` JSON-LD support |
| `docs/SEO-STRATEGY.md` | Update keyword table + off-site checklist |

---

## Task 1: Add Local + Intent-Driven SEO Titles to `site.js`

**Files:**
- Modify: `src/site.js:139-531` (serviceDetails array)

**Interfaces:**
- Produces: `s.seoTitle`, `s.seoDescription` optional fields for each service.

- [ ] **Step 1: Add `seoTitle`/`seoDescription` to `booth-pameran`**

In `serviceDetails` entry `slug: 'booth-pameran'` (around line 326), add after `metaTitle`:

```js
seoTitle: 'Jasa Pembuatan Booth Pameran & Stand Event di Jakarta | CSK',
seoDescription: 'Vendor booth pameran Jakarta untuk JCC, JIExpo, ICE BSD, dan aktivasi mall. Desain, produksi, instalasi, dan bongkar oleh tim CSK di Tangerang Selatan.',
```

- [ ] **Step 2: Do the same for `rak-display-gondola`**

Add after `metaTitle`:

```js
seoTitle: 'Jasa Pembuatan Rak Display & Gondola Custom di Tangerang | CSK',
seoDescription: 'Pembuatan rak display custom dan gondola supermarket di Tangerang Selatan. Dikerjakan tim sendiri, dikirim dan dirakit di lokasi untuk area Jabodetabek.',
```

- [ ] **Step 3: Do the same for `neon-box-signage`**

```js
seoTitle: 'Jasa Neon Box, Huruf Timbul & Signage di Jakarta | CSK',
seoDescription: 'Produksi neon box, huruf timbul LED, dan papan nama di Jakarta & Tangerang. Material, kelistrikan, dan instalasi oleh tim CSK.',
```

- [ ] **Step 4: Do the same for `posm-display`, `glorifier-product-display`, `visual-merchandising`, `peralatan-event`**

- `posm-display`: `seoTitle: 'Jasa POSM & Display Promosi Custom untuk Brand | CSK'`
- `glorifier-product-display`: `seoTitle: 'Jasa Product Glorifier & Display Produk Custom | CSK'`
- `visual-merchandising`: `seoTitle: 'Jasa Visual Merchandising & In-Store Branding di Jakarta | CSK'`
- `peralatan-event`: `seoTitle: 'Jual Peralatan Event & Stand Booth Custom | CSK'`

For each, keep existing `description` as fallback; add `seoDescription` with geo keyword where relevant.

- [ ] **Step 5: Update `serviceSchema` in `[slug].astro` to use new fields**

In `src/pages/layanan/[slug].astro:65`, change `title={s.metaTitle}` to `title={s.seoTitle ?? s.metaTitle}` and `description={s.description}` to `description={s.seoDescription ?? s.description}`.

- [ ] **Step 6: Run build**

`npm run build` — must pass.

- [ ] **Step 7: Commit**

```bash
git add src/site.js src/pages/layanan/[slug].astro
git commit -m "seo: add local geo titles to service pages"
```

---

## Task 2: Optimize Homepage Meta & Add Keyword-Rich FAQ

**Files:**
- Modify: `src/pages/index.astro:28-29` (Base props)
- Modify: `src/pages/index.astro:236-353` (FAQ section)

- [ ] **Step 1: Update homepage title/description**

Replace:
```astro
title="Jasa Booth, Retail Display & POSM Custom"
description="Jasa pembuatan booth pameran, retail display, POSM, glorifier, neon box, dan signage custom. CSK melayani desain, produksi, hingga pemasangan untuk brand dan bisnis di Jabodetabek."
```
With:
```astro
title="Jasa Produksi Booth, Rak Display & Signage Custom di Jabodetabek | CSK"
description="Cahaya Selatan Kreasindo melayani pembuatan booth pameran, rak display custom, neon box, signage, dan POSM di Jakarta & Tangerang Selatan. Desain, produksi, dan instalasi oleh tim sendiri."
```

- [ ] **Step 2: Add 2 high-intent FAQ items to homepage FAQ**

After the existing 10 `<details>` blocks (around line 350), add:

```astro
<details class="group bg-transparent">
  <summary class="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-semibold leading-relaxed text-csk-black transition-colors hover:text-csk-amber sm:text-base">
    <span>Apakah CSK menerima proyek untuk event organizer dan agensi?</span>
    <span class="ml-6 text-xl text-csk-gray transition-transform group-open:rotate-45" aria-hidden="true">+</span>
  </summary>
  <div class="pb-6 pt-0">
    <p class="text-sm leading-relaxed text-csk-gray">
      Ya. CSK bekerja sama dengan EO, agensi, dan tim marketing untuk kebutuhan booth, signage, dan display event. Estimasi dan jadwal produksi dapat disesuaikan dengan timeline event.
    </p>
  </div>
</details>

<details class="group bg-transparent">
  <summary class="flex cursor-pointer list-none items-center justify-between py-5 text-sm font-semibold leading-relaxed text-csk-black transition-colors hover:text-csk-amber sm:text-base">
    <span>Berapa minimal pemesanan rak display atau POSM?</span>
    <span class="ml-6 text-xl text-csk-gray transition-transform group-open:rotate-45" aria-hidden="true">+</span>
  </summary>
  <div class="pb-6 pt-0">
    <p class="text-sm leading-relaxed text-csk-gray">
      Tidak ada minimum baku. Pesanan satu unit untuk satu outlet dapat kami kerjakan; untuk kebutuhan banyak outlet, harga per unit biasanya lebih efisien.
    </p>
  </div>
</details>
```

- [ ] **Step 3: Run build**

`npm run build`

- [ ] **Step 4: Commit**

```bash
git add src/pages/index.astro
git commit -m "seo: optimize homepage meta and add intent-driven FAQs"
```

---

## Task 3: Strengthen Internal Links Between Pages

**Files:**
- Modify: `src/pages/layanan/[slug].astro:355-365` (Layanan lainnya section)
- Modify: `src/pages/portofolio.astro` (add service links in category sections)
- Modify: `src/pages/tentang.astro` (add link to area-layanan & kontak)
- Modify: `src/pages/area-layanan.astro` (add link to kontak & layanan)

- [ ] **Step 1: Add product detail links in service page body**

In `[slug].astro`, after the "Katalog Produk" section (around line 216), add a contextual paragraph linking to 2–3 related product detail pages using `relatedProducts`:

```astro
<p class="mt-6 text-sm leading-relaxed text-csk-gray">
  Butuh spesifikasi material lebih detail? Lihat <a href="/produk/" class="font-semibold text-csk-amber-text underline underline-offset-4 hover:no-underline">katalog produk CSK</a> atau tanyakan langsung via WhatsApp.
</p>
```

- [ ] **Step 2: Link portfolio categories to service pages**

In `portofolio.astro`, each category section already has `catLink[cat]`. Add a visible "Hubungi untuk proyek serupa" CTA after each category link row using `categoryMessages`.

- [ ] **Step 3: Add contextual links in `tentang.astro`**

After the "Cara Kami Bekerja" section, add:

```astro
<div class="mt-8 flex flex-wrap gap-3">
  <a href="/area-layanan/" class="inline-flex min-h-11 items-center border border-csk-gray/30 px-4 text-sm font-semibold text-csk-black hover:border-csk-amber">Area layanan →</a>
  <a href="/kontak/" class="inline-flex min-h-11 items-center border border-csk-gray/30 px-4 text-sm font-semibold text-csk-black hover:border-csk-amber">Kontak & workshop →</a>
</div>
```

- [ ] **Step 4: Add contextual links in `area-layanan.astro`**

In the "Kawasan Komersial" section, add link to `/layanan/` and `/kontak/`.

- [ ] **Step 5: Run build**

- [ ] **Step 6: Commit**

```bash
git add src/pages/
git commit -m "seo: strengthen internal links between services, portfolio, area, and about"
```

---

## Task 4: Add `AggregateRating` JSON-LD Support (Opt-In)

**Files:**
- Modify: `src/layouts/Base.astro:24-60`

**Note:** This task is opt-in; only render if data exists. If no real reviews, skip and do not fake ratings.

- [ ] **Step 1: Add optional `rating` prop to Base**

Add to `Astro.props` destructuring:

```js
const { title, description, image, breadcrumbs, ogType, publishedTime, modifiedTime, waMessage, rating } = Astro.props;
```

- [ ] **Step 2: Conditionally render AggregateRating**

After `business` JSON-LD block (line 106), add:

```astro
{rating?.count > 0 && rating?.rating > 0 && (
  <script type="application/ld+json" set:html={JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': new URL('/#business', Astro.site).href,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: rating.rating,
      reviewCount: rating.count,
      bestRating: 5,
      worstRating: 1,
    },
  })} />
)}
```

- [ ] **Step 3: Do NOT add fake data to any page.** Leave `rating` undefined unless real reviews exist.

- [ ] **Step 4: Run build**

- [ ] **Step 5: Commit**

```bash
git add src/layouts/Base.astro
git commit -m "seo: add opt-in AggregateRating JSON-LD to Base layout"
```

---

## Task 5: Create 3 Long-Tail Blog Posts

**Files:**
- Create: `src/content/blog/harga-rak-display-custom-di-indonesia.md`
- Create: `src/content/blog/jasa-neon-box-signage-jakarta.md`
- Create: `src/content/blog/vendor-booth-pameran-jcc-jexpo.md`

Each post: 800–1200 words, one H1, FAQ section with JSON-LD via existing `BlogPost.astro`, internal links to relevant service page, `relatedService` frontmatter.

- [ ] **Step 1: Write `harga-rak-display-custom-di-indonesia.md`**

Frontmatter:
```yaml
title: "Harga Rak Display Custom: Faktor yang Menentukan Biaya Produksi"
description: "Mengapa harga rak display custom berbeda-beda? Pahami faktor material, ukuran, finishing, dan jumlah unit agar estimasi lebih akurat."
pubDate: 2026-12-07
author: "Cahaya Selatan Kreasindo"
image: "/assets/display-akrilik-custom/gondola-supermarket-neon-sign-led.webp"
imageAlt: "Rak gondola supermarket custom hasil produksi CSK"
category: "Rak Display"
relatedService: "/layanan/rak-display-gondola/"
draft: false
```

Body: explain material types, minimum order, custom vs standard, and end with CTA to `/layanan/rak-display-gondola/`.

- [ ] **Step 2: Write `jasa-neon-box-signage-jakarta.md`**

Frontmatter:
```yaml
title: "Jasa Neon Box & Signage Jakarta: Pilihan Material dan Estimasi Biaya"
description: "Panduan memilih neon box, huruf timbul, dan papan nama untuk toko/brand di Jakarta. Material, kelistrikan, dan hal yang perlu ditanyakan sebelum produksi."
pubDate: 2026-12-07
author: "Cahaya Selatan Kreasindo"
image: "/assets/neon-box/neon-box-custom-relis-studio.webp"
imageAlt: "Neon box custom Relis untuk klinik di Jakarta"
category: "Signage"
relatedService: "/layanan/neon-box-signage/"
draft: false
```

- [ ] **Step 3: Write `vendor-booth-pameran-jcc-jexpo.md`**

Frontmatter:
```yaml
title: "Vendor Booth Pameran JCC, JIExpo & ICE BSD: Checklist Memilih Vendor"
description: "Apa yang perlu dicek saat memilih vendor booth pameran di JCC, JIExpo, ICE BSD? Dari gambar kerja, aturan venue, sampai jadwal loading."
pubDate: 2026-12-07
author: "Cahaya Selatan Kreasindo"
image: "/assets/booth-exhibition/0452bbb6-c756-4e37-9c10-91a6274065b0.webp"
imageAlt: "Booth pameran custom hasil produksi CSK"
category: "Booth & Pameran"
relatedService: "/layanan/booth-pameran/"
draft: false
```

- [ ] **Step 4: Run build**

- [ ] **Step 5: Commit**

```bash
git add src/content/blog/
git commit -m "content: add 3 long-tail SEO blog posts for high-intent queries"
```

---

## Task 6: Update `docs/SEO-STRATEGY.md` with Keyword Table + Off-Site Checklist

**Files:**
- Modify: `docs/SEO-STRATEGY.md`

- [ ] **Step 1: Replace "Keyword Research Requirements" section with confirmed keyword table**

Map each keyword to the page that targets it:

| Keyword | Intent | Target Page |
|---|---|---|
| jasa booth pameran jakarta | commercial | `/layanan/booth-pameran/` |
| vendor booth pameran jcc jexpo | commercial | `/layanan/booth-pameran/` + blog |
| rak display custom tangerang | commercial | `/layanan/rak-display-gondola/` |
| harga rak display | commercial | `/blog/harga-rak-display-custom-di-indonesia/` |
| jasa neon box jakarta | commercial | `/layanan/neon-box-signage/` |
| visual merchandising jakarta | commercial | `/layanan/visual-merchandising/` |
| posm display minimarket | commercial | `/layanan/posm-display/` |
| cetak banner besar jakarta | commercial | `/layanan/neon-box-signage/` |
| workshop display serpong | local | `/tentang/`, `/area-layanan/` |

- [ ] **Step 2: Add "Off-Site SEO Checklist" section**

```markdown
## Off-Site SEO Checklist (OWNER ACTION)

- [ ] Google Business Profile: klaim & verifikasi `Cahaya Selatan Kreasindo` di alamat workshop.
- [ ] Google Search Console: submit sitemap `https://cahayaselatankreasindo.my.id/sitemap-index.xml`.
- [ ] Daftarkan CSK di 3 directory vendor pameran/event (PEI, APEX, Komunitas EO).
- [ ] Minta 3 review dari klien (Jasa Tirta II, Perfetto, SOSRAIT) dan tampilkan di website.
- [ ] Tautan dari 2 blog/agency partner yang sudah bekerja sama.
```

- [ ] **Step 3: Commit**

```bash
git add docs/SEO-STRATEGY.md
git commit -m "docs: add keyword mapping and off-site SEO checklist"
```

---

## Task 7: Performance & Core Web Vitals Quick Wins

**Files:**
- Modify: `src/styles/global.css` or `astro.config.mjs` if needed
- Verify: `public/assets` compression

- [ ] **Step 1: Run Lighthouse on homepage (mobile)**

Use Chrome DevTools or PageSpeed Insights. Target: LCP < 2.5s, CLS < 0.1, INP < 200ms.

- [ ] **Step 2: Compress largest `public/assets` images**

If any asset > 300kB, re-export to WebP q80. Do not change filenames.

- [ ] **Step 3: Remove unused Inter font files if confirmed**

Check `src/styles/fonts.css`; if Inter is only fallback and not rendered, remove 8 woff2 files.

- [ ] **Step 4: Run build**

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "perf: compress large assets and audit unused fonts"
```

---

## Execution Handoff

**Plan complete and saved to `docs/superpowers/plans/2026-12-07-seo-google-traffic.md`. Two execution options:**

1. **Subagent-Driven (recommended)** - dispatch a fresh subagent per task, review between tasks.
2. **Inline Execution** - execute tasks in this session with checkpoints.

**Recommended order:** Task 1 → 2 → 5 → 3 → 4 → 6 → 7.

Which approach?
