# DEVELOPMENT-ROADMAP.md - Cahaya Selatan Kreasindo

> Status per 2026-12-09, berdasarkan inspeksi repository, GitHub Actions, dan deployment Cloudflare Pages. Data ranking/traffic tidak diasumsikan tanpa sumber Search Console.

## PHASE 1 - FOUNDATION [COMPLETED]

- [COMPLETED] Repo Astro 7 + Tailwind v4 + sitemap (package.json, astro.config.mjs)
- [COMPLETED] Node 22 pin, gitignore (node_modules/dist/.astro/.wrangler)
- [COMPLETED] Satu layout Base + SEO head + JSON-LD dasar
- [COMPLETED] Konten terpusat `src/site.js`
- [COMPLETED] Font self-hosted + preload

## PHASE 2 - CORE WEBSITE [COMPLETED]

- [COMPLETED] Homepage: hero 3-panel, layanan 6 kartu bergambar, portfolio 4 kategori (12 item), FAQ 6, CTA final
- [COMPLETED] Header sticky + menu mobile; target sentuh 44 px, Footer kontak/workshop/legal
- [COMPLETED] Lightbox native di 3 permukaan galeri
- [COMPLETED] Palet `csk-*` + Montserrat-first di seluruh UI (grep 0 `brand-` di luar definisi token)

## PHASE 3 - SERVICE PAGES [COMPLETED]

- [COMPLETED] `/layanan` hub: 7 kartu + katalog POSM, glorifier, digital printing, retail graphics, rak, booth, signage, dan peralatan event + CTA
- [COMPLETED] `/layanan/:slug` -7 via `getStaticPaths`: intro, scope, grup item, galeri sampel, FAQ+schema, layanan lain
- [COMPLETED] `/apa-itu-posm` edukasi + FAQ + CTA

## PHASE 4 - PORTFOLIO [COMPLETED dengan catatan]

- [COMPLETED] Dedicated detail pages for four documented projects: Jasa Tirta II, Potens, Bioxsine, and Kavo House.
- [COMPLETED] Portfolio image links connect each documented project to its detail page; existing Slow Move Bazaar case study remains intact.
- [IN PROGRESS] Synchronize the homepage featured portfolio and full portfolio sources.

- [COMPLETED] Homepage 12 item / 4 kategori + lightbox
- [COMPLETED] Halaman `/portofolio`: chip anchor + grup per kategori + lightbox
- [IN PROGRESS] Sinkronisasi dua sumber (`featuredPortfolio` vs `portfolio[]`) - judul/kategori bisa divergen

## PHASE 5 - LEAD GENERATION [IN PROGRESS]

- [COMPLETED] CTA WhatsApp berkonteks (`waLink(msg)`) per halaman/layanan/FAQ
- [COMPLETED] Form penawaran pada 17 halaman detail produk meneruskan data ke Apps Script/Google Sheets, lalu menyiapkan pesan WhatsApp; file referensi tetap dilampirkan manual di WhatsApp
- [COMPLETED] Referensi foto/PDF dapat dibagikan via Web Share API pada browser yang mendukung; fallback lampiran manual di WhatsApp
- [NOT STARTED] Upload langsung ke penyimpanan website (R2 belum aktif pada akun Cloudflare); tidak ada file yang disimpan di server
- [COMPLETED] D1 production + preview, tabel lead/status history/rate limit, Pages binding `DB`\n- [COMPLETED] Endpoint aktif `POST /api/lead` memvalidasi input, memakai D1 untuk pembatasan 10 pengiriman per IP per hari, lalu meneruskan prospek ke Apps Script/Google Sheets
- [IN PROGRESS] Dashboard `/admin/` membaca D1, sedangkan form publik aktif menulis ke Google Sheets; tentukan dan implementasikan sinkronisasi atau satu sumber data sebelum dashboard dianggap menerima prospek live\n- [BLOCKED] Proteksi dashboard melalui Cloudflare Access; perlu hostname, AUD, dan email admin yang disetujui\n- [BLOCKED] Upload lampiran langsung ke R2; akun meminta aktivasi R2 melalui Dashboard

## PHASE 6 - SEO [IN PROGRESS]

- [COMPLETED] The custom 404 route is noindex, omits canonical, and links to the homepage, services, portfolio, and contact page.

- [COMPLETED] Title/description/canonical/OG/Twitter per halaman, sitemap, robots, llms.txt, LocalBusiness+Breadcrumb+FAQ schema
- [COMPLETED] Full crawl 46 URL sebelum perluasan portofolio: seluruhnya HTTP 200, title/description unik, H1 tersedia, dan tidak ada halaman di bawah 180 kata; artikel mini-counter diverifikasi langsung HTTP 200. Lima halaman studi kasus ditambahkan sesudah baseline tersebut; sitemap terbaru perlu dihitung ulang setelah deployment.
- [COMPLETED] Penambahan 5 halaman studi kasus melalui `caseStudies`; total route publik yang diharapkan menjadi 52 termasuk halaman Channel 512 yang sudah ada
- [IN PROGRESS] Metadata refresh memadatkan 4 title panjang dan 24 description panjang; re-crawl final setelah deployment untuk verifikasi
- [COMPLETED] Refined POSM, rack-display, and visual-merchandising service snippets; added privacy-policy metadata and aligned the product-catalog title.
- [COMPLETED] Expanded metadata regression coverage to all seven service pages, 17 product pages, privacy policy, and catalog.
- [IN PROGRESS] Re-crawl metadata final setelah deployment dan validasi Rich Results
- [NOT STARTED] Keyword research formal, pemetaan intent, dan evaluasi Google Search Console

## PHASE 7 - PERFORMANCE [IN PROGRESS]

- [COMPLETED] Gambar utama dan galeri berbasis `Picture.astro` menggunakan `astro:assets` dengan varian responsif 400/800/1200 px; gambar hero memakai eager loading + fetch priority tinggi, gambar bawah lipatan lazy-loaded
- [COMPLETED] Menghapus generator gambar responsif yang tidak memiliki consumer dan hook build/dev terkait
- [BLOCKED: CREDITS] Technical crawl completed for 50 URLs with zero issues; Lighthouse was requested for 10 pages on mobile and desktop, but all 20 measurements returned `INSUFFICIENT_CREDITS`. Core Web Vitals remain unverified.

## PHASE 8 - ANALYTICS [IN PROGRESS]

- [COMPLETED] GA4 dipasang hanya pada hostname produksi kanonis; Cloudflare Pages preview dan host lokal dikecualikan. Event klik WhatsApp dan klik layanan dari artikel tetap aktif.
- [IN PROGRESS] Validate events in GA4 DebugView and check for duplicate conversions.
- [OWNER ACTION] Mark the already-implemented `generate_lead` event as a GA4 key event. Current key-event reporting counts `klik_whatsapp` (5 organic key events in 2026-09-05 to 2026-12-05), while `generate_lead` is not yet in the active key-event list.
- [NOT STARTED] Monitoring error frontend

## PHASE 9 - SECURITY AND RELIABILITY [IN PROGRESS]

- [COMPLETED] Public lead intake validates origin, consent, payload size, and required contact fields; applies a daily per-IP limit.
- [COMPLETED] Legacy D1 quote endpoint rejects missing/untrusted origins and fails closed when client IP or rate-limit storage is unavailable.
- [COMPLETED] Admin status changes require same-origin JSON requests and have a bounded request body.
- [COMPLETED] Cloudflare Access JWKS retrieval has a five-second timeout.
- [COMPLETED] Static website responses receive baseline security headers; fingerprinted assets receive immutable caching.
- [IN PROGRESS] Verify security headers and API behavior against the deployed production host after deployment.
- [BLOCKED] Configure Cloudflare Access application and allow policy before using the D1 admin dashboard for operational lead management.

## CURRENT PRIORITY

- [COMPLETED] Re-crawl 50 production URLs after the latest SEO changes: all 50 returned HTTP 200 and the audit reported zero technical issues. Lighthouse was requested for 10 pages on mobile and desktop, but all 20 measurements returned `INSUFFICIENT_CREDITS`; Core Web Vitals remain unverified.
- [COMPLETED] IndexNow notifier runs only after a successful Cloudflare Pages production check. It maps the deployed commit's changed files to affected sitemap URLs, skips docs/tests/API-only commits, and submits the full sitemap only for site-wide changes.
- [COMPLETED] LocalBusiness JSON-LD uses a verified contact point, keeps social URLs in `sameAs`, and omits unsupported `priceRange` and self-review `AggregateRating` markup.
- [COMPLETED] GA4 initializes only on the canonical production hostname, excluding Cloudflare Pages preview hosts and local hosts.
- [OWNER ACTION] Verify the Google Business Profile identity and resolve the NAP discrepancy before changing the public listing.
- [NEXT] Request Google indexing for the product catalog and blog hub, then monitor Search Console recrawls.
- [NEXT] Run mobile Lighthouse/Core Web Vitals when audit credits are available; validate GA4 production events in DebugView.
- [NEXT] Complete keyword-volume and difficulty research when the connected SEO data provider has sufficient plan/credits.
- [NEXT] Decide how the D1 admin dashboard and Google Sheets public lead source should be synchronized.

## NEXT 5 RECOMMENDED ACTIONS

1. Re-crawl 51 URL setelah metadata refresh dan periksa title, description, canonical, serta status HTTP.
2. Jalankan Lighthouse/PageSpeed untuk mobile dan desktop; simpan skor LCP, INP, CLS, dan temuan aksesibilitas.
3. Uji viewport 360 px dan 390 px pada perangkat/browser nyata; catat overflow, overlap, dan target sentuh.
4. Validasi event `klik_whatsapp` dan `klik_layanan` di GA4 DebugView.
5. Putuskan sinkronisasi D1 dashboard dengan Google Sheets dan sinkronkan sumber portofolio.


## Backend implementation checkpoint (2026-11-23)

- D1 resources created in APAC and bound to the Pages project for production and preview.
- Database schema created: quote requests, status history, and daily rate-limit records.
- Rate-limit secret stored as Pages secret in both environments.
- Active public intake `POST /api/lead` proxies to Apps Script/Google Sheets; D1 `quote_rate_limits` provides daily IP-hash rate limiting. The separate `POST /api/quotes` endpoint and admin dashboard use D1 but are not connected to the current public form.
- Admin data access remains fail-closed until Access application and Allow policy are configured.
- R2 file storage remains blocked until account-level R2 activation.


## SEO and conversion optimization (2026-11-24)

- [COMPLETED] Add category-specific WhatsApp consultation paths on portfolio and product catalog pages.
- [COMPLETED] Add related portfolio references from product detail pages where matching project documentation exists.
- [COMPLETED] Track successful quote submissions as GA4 `generate_lead` and quote-form WhatsApp handoff as `klik_whatsapp`, without sending contact PII.
- [COMPLETED] Refine homepage, catalog, and product detail metadata.
- [COMPLETED] Exclude the internal admin route from the public sitemap.
- [WAITING FOR OWNER] Replace product concept placeholders with original high-resolution CSK product photographs supplied by the owner.


## 2026-12-13 - Inquiry integration checkpoint

- [IN PROGRESS] Mainline inquiry form and POST /api/lead-intake implemented on a feature branch; existing product form POST /api/lead remains unchanged.
- [IN PROGRESS] GA4 loading and conversion events gated by explicit analytics consent; UTM/click ID attribution stored in session storage.
- [BLOCKED] End-to-end Preview verification depends on Business OS intake/download actions, Apps Script staging deployment, Turnstile Preview keys, and optional private R2 staging binding.
- [NOT STARTED] No Production variables, secrets, Apps Script deployment, customer spreadsheet, R2 binding, or deployment has been changed.
