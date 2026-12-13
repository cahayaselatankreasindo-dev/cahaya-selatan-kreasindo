## 2026-12-13 - Mainline B2B inquiry form and privacy-gated analytics

- Port the inquiry form and private design-download endpoints from the stale feature branch onto a branch based on the current mainline.
- Add /permintaan-penawaran/, a separate create-only POST /api/lead-intake path, Turnstile validation, bounded multipart parsing, file signature validation, optional private R2 files, and Apps Script CRM intake.
- Add UTM and ad click ID session attribution; gate GA4 loading and conversion events behind explicit analytics consent.
- Reject spreadsheet formula prefixes (=, +, -, @) in normalized lead text.
- Add tests for consent gating, bounded request parsing, formula injection, intake, and private download authorization.
- No Production secrets, R2 bucket/binding, Apps Script deployment, customer spreadsheet, or Production deployment changed. Preview integration remains blocked on the Business OS intake PR and separate staging resources.



## 2026-12-09 - Strengthen the service hub and local discovery

- Fix the service directory WhatsApp brief so its fields are separated by actual line breaks.
- Add a CollectionPage and ItemList schema describing all seven service detail pages.
- Add a concise workshop and service-area section linking to the area page and portfolio.
- Add regression coverage for all seven service links, local discovery links, structured data, and WhatsApp message formatting.

## 2026-12-09 - Improve booth inquiry conversion path

- Add a booth-specific WhatsApp brief CTA immediately after the project gallery on the booth service page.
- Prefill the inquiry with event, venue, date, booth dimensions, open sides, activity, staffing, products, electrical needs, and design-reference fields.
- Link the CTA to the booth preparation and venue guides.
- Fix double-escaped newline characters in the Contact page WhatsApp message.
- Add regression tests for the booth inquiry path and contact-message formatting.

## 2026-12-09 - Improve technical accuracy in booth and signage guides

- Rewrite the booth venue checklist to direct readers to the latest exhibitor manual instead of presenting venue requirements as universal.
- Link the booth guide to the documented Jasa Tirta II case study.
- Replace unsupported signage lifespan, component-failure, and fixed-dimension claims with practical checks for materials, electrical safety, weather protection, maintenance access, and warranty terms.
- Add regression checks for these content-quality guardrails and update dates.

## 2026-12-09 - Improve portfolio case-study and contact-page usefulness

- Add project-specific context and practical planning checklists to all five published portfolio case studies without inventing unrecorded project specifications.
- Expand the About page with the seven service categories and a clear brief-to-installation workflow.
- Expand the Contact page with a consultation preparation checklist and realistic follow-up steps.
- Add regression tests for complete case-study context and contact guidance.

## 2026-12-09 - Submit only changed URLs to IndexNow

- Read the deployed commit diff before sending an IndexNow notification.
- Skip documentation, test, workflow, script, API-only, and noindex 404 changes.
- Submit only the exact changed page, the affected dynamic route family, or the affected blog article plus its index page.
- Keep full-sitemap submission for global changes such as shared layout, business data, components, styles, and site configuration.
- Fetch two commits in GitHub Actions so the deployed commit's parent diff is available.
- Add regression tests for targeted routes, global changes, and non-indexable-only commits.

## 2026-12-09 - Record measurement blockers accurately

- Document that the fresh 50-page crawl returned HTTP 200 for every page with zero audit issues.
- Record that Lighthouse was requested but all 20 device/page measurements failed with `INSUFFICIENT_CREDITS`; no Core Web Vitals are claimed.
- Record the distinction between successful quote submissions (`generate_lead`) and WhatsApp handoffs (`klik_whatsapp`) in GA4, including the pending key-event configuration.

## 2026-12-09 - Align official social profiles across site entity signals

- Add the existing public TikTok profile to the shared site configuration.
- Use the same configured TikTok URL in the footer, LocalBusiness `sameAs` structured data, and generated `llms.txt`.
- Add regression coverage so the footer, structured data, and AI-readable site summary stay aligned.

## 2026-12-09 - Record SEO measurement baseline and local listing discrepancy

- Added the connected Search Console and GA4 baseline for 2026-09-05 to 2026-12-05.
- Recorded the latest 50-URL technical crawl result and 52-URL IndexNow acceptance.
- Documented product/blog hub indexing gaps and the need for a future Lighthouse/Core Web Vitals run.
- Flagged a possible Google Business Profile NAP mismatch for owner verification; no public listing was changed.

## 2026-12-09 - Exclude Cloudflare preview traffic from GA4

- Load GA4 only when the browser hostname is the canonical production domain.
- Prevent Cloudflare Pages preview deployments and local hosts from polluting production analytics.
- Keep the existing WhatsApp and service-link event tracking on production.
- Add a regression test for the production-host guard.

## 2026-12-09 - Improve LocalBusiness structured data accuracy

- Add the CSK short name, sales contact point, Google Maps address lookup, and service expertise to the LocalBusiness entity.
- Keep social profile URLs in `sameAs`; represent WhatsApp as a contact method instead.
- Remove the unverified generic price range.
- Remove conditional self-review AggregateRating markup from the business entity to avoid implying Google review-star eligibility for a business's own website.
- Add regression coverage for the business entity fields and prohibited markup.

## 2026-12-09 - Trigger IndexNow from Cloudflare deployment completion

- Switched the notifier trigger to the Cloudflare Pages `check_run` completion event, which reports the actual production build/deploy result in this repository.
- Restricted execution to successful Cloudflare Pages checks for the `main` branch so preview deployments do not submit URLs.

## 2026-12-09 - Notify IndexNow after production deploy

- Added a deployment-status workflow that submits the published sitemap URLs only after Cloudflare reports a successful production deployment.
- Added a dependency-free Node.js notifier that verifies the public key file, reads the production sitemap index, restricts submissions to the CSK host, and sends the URL list to IndexNow.
- Added a CI syntax check for the notifier; no API token or private key is required because IndexNow verification keys are public.

## 2026-12-09 - Tighten case-study search metadata

- Added a dedicated 129-character meta description for the Beco mini-counter case study while preserving its fuller on-page description.
- Extended regression tests to keep all five case-study meta descriptions within 70–160 characters.

## 2026-12-09 - Complete service and privacy search snippets

- Shortened POSM, rack-display, and visual-merchandising service metadata while preserving primary service and location terms.
- Added a concise privacy-policy meta description and refined the product catalog title.
- Expanded regression checks to cover all seven service snippets, all 17 product descriptions, product-specific terms, privacy metadata, and catalog title length.

## 2026-12-09 - SEO metadata refresh from production crawl

- Shortened the homepage title and meta descriptions on the POSM guide, service hub, service-area page, contact page, existing portfolio case study, and product catalog.
- Added dedicated 70–160 character meta descriptions to all 17 product pages while preserving full on-page descriptions and Service schema text.
- Shortened three long-tail blog titles covering rack display pricing, Jakarta signage, and booth vendors for JCC/JIExpo/ICE BSD.
- Added a Node regression test for product metadata length, title length, and uniqueness; CI runs all test files before the Astro build.
- Updated the SEO strategy and roadmap with the last verified 47-URL baseline, five subsequent case-study routes, and the need to confirm the current 52-URL sitemap after deployment.
## 2026-12-09 - Harden D1 endpoint, admin updates, and HTTP security

- Enforced an explicit same-origin allowlist for the legacy D1 quote endpoint and rejected requests without a Cloudflare client IP.
- Made D1 rate-limit checks fail closed when the database is unavailable; invalid/missing client identity can no longer bypass the daily limit.
- Added same-origin and JSON content-type checks to admin status updates, with a 4 KB payload cap.
- Bounded Cloudflare Access JWKS retrieval to five seconds to prevent stalled admin requests.
- Added Cloudflare Pages security headers and long-lived caching for fingerprinted build assets.
- Added an explicit dashboard notice that public form leads are stored in Google Sheets and are not synchronized to the separate D1 dashboard.
- Added automated regression tests for the D1 quote endpoint and admin update request protections.

## 2026-12-09 - Harden website lead intake and correct data-flow documentation

- Added server-side origin, content-type, payload-size, consent, contact, phone, service, and source-path validation to `POST /api/lead`.
- Added a 10-submission daily per-IP limit using the existing D1 `quote_rate_limits` table and HMAC IP hashes.
- Restricted the upstream proxy to the expected HTTPS Google Apps Script Web App URL and normalized upstream errors.
- Added Node regression tests for origin checks, payload validation, honeypot handling, rate limiting, and Apps Script failures.
- Corrected the privacy policy and project documentation: the active public form writes to Apps Script/Google Sheets; the D1 admin dashboard is a separate, currently unsynchronized path.
- Removed WhatsApp message query strings from custom GA4 events to avoid sending contact details and project briefs as analytics parameters.
- Set the quote form to POST rather than native GET, added a no-JavaScript fallback contact link, and corrected the phone input pattern.
- Preserved line breaks in the intake message and bounded the upstream request to 12 seconds.

## 2026-11-24 - Correct service card imagery

- Memisahkan foto kartu layanan POSM dan Glorifier agar tidak lagi memakai foto display BT21 yang sama.
- Kartu POSM memakai dokumentasi POSM Hanasui; kartu Glorifier & Product Display memakai dokumentasi display akrilik Systane.
- Memperbarui foto hero dan metadata gambar pada halaman detail kedua layanan agar konsisten.
- Menghapus foto BT21 dari galeri referensi halaman Glorifier; galeri tetap menjelaskan bahwa foto proyek terkait bukan studi kasus glorifier khusus.

## 2026-11-24 - SEO metadata and sitemap cleanup

- Memperjelas title dan meta description homepage agar menyebut layanan utama CSK dengan bahasa pencarian yang lebih natural.
- Memperjelas title dan deskripsi katalog produk untuk POSM, product glorifier, dan acrylic display custom.
- Memperkuat metadata unik halaman detail produk menggunakan deskripsi produk dan konteks layanan Jabodetabek.
- Mengecualikan halaman internal `/admin/` dari sitemap publik. Halaman admin tetap memakai noindex.
- Foto produk tidak diubah; pembaruan visual menunggu dokumentasi asli resolusi tinggi dari pemilik CSK.

## 2026-11-23 - Lead intake backend dan dashboard internal

- Membuat D1 production dan preview pada lokasi utama APAC, masing-masing diikat ke Pages sebagai binding `DB`.
- Membuat tabel `quote_requests`, `quote_status_history`, dan `quote_rate_limits`.
- Form penawaran kini meminta nama dan nomor WhatsApp, email opsional, spesifikasi produk, serta persetujuan kebijakan privasi.
- Form mengirim data ke `POST /api/quotes`, menyimpan lead ke D1, lalu menyusun pesan WhatsApp dengan ID permintaan.
- Menambahkan pembatasan pengiriman harian berdasarkan HMAC IP, honeypot, validasi origin, validasi input, dan validasi metadata file.
- Menambahkan dashboard noindex `/admin/` dan API `/admin/api/quotes` untuk daftar serta perubahan status lead. Seluruh permukaan admin berada di path `/admin*` agar dapat dilindungi satu aplikasi Cloudflare Access. API admin memverifikasi Cloudflare Access JWT dan fail-closed sampai konfigurasi Access selesai.\n- Menambahkan `/api/health` untuk memeriksa binding D1 tanpa mengekspos data pelanggan.
- Memperbarui kebijakan privasi untuk menjelaskan data formulir, D1 APAC, anti-spam, dan lampiran yang saat ini masih harus dikirim manual melalui WhatsApp.
- R2 belum aktif; file referensi belum disimpan ke server. Aktivasi R2 tetap memerlukan tindakan dari Dashboard Cloudflare.

## 2026-11-23 - Visual detail POSM dan product glorifier

- Menambahkan galeri subkategori POSM memakai foto portofolio CSK: floor display, acrylic display, promotional display, light box, gondola branding, standee, mini display, dan retail activation.
- Menambahkan empat ilustrasi SVG konsep untuk tabletop LED glorifier, acrylic dome showcase, product pedestal/riser, dan multi-tier backlit display.
- Menandai ilustrasi sebagai konsep dan membedakan foto proyek aktual dari referensi display terkait agar tidak menimbulkan klaim portofolio yang keliru.
- Menampilkan galeri hanya pada halaman layanan yang memiliki visuals.

## 2026-11-22 - Katalog produk dilengkapi referensi visual

- Menambahkan foto referensi pada seluruh 10 kelompok katalog di halaman layanan.
- Foto berasal dari dokumentasi portofolio dan aset CSK yang sudah ada, bukan mengambil foto proyek Quickprint atau kompetitor.
- Setiap foto diberi alt text dan catatan konteks; foto display berlampu dan standee diberi keterangan agar tidak diklaim sebagai proyek glorifier atau dokumentasi proses mesin cetak.
- Setiap kartu kategori ditautkan ke halaman layanan yang relevan.

## 2026-11-22 - Digital printing & large-format graphics ditambahkan ke katalog

- Menambahkan kategori digital printing dan large-format graphics: stiker/vinyl, banner, poster, backlit film, window graphics, wall wrap, floor decal, panel branding, dan cutting sticker.
- Memperluas halaman Neon Box & Signage dengan kelompok produk cetak skala besar, cakupan pekerjaan, serta FAQ untuk permintaan cetak tanpa pemasangan.
- Detail media, finishing, jumlah, artwork, dan instalasi tetap ditentukan melalui brief proyek.

## 2026-11-22 - Katalog POSM diperluas dan halaman Glorifier ditambahkan

- Memperluas katalog produk dengan product glorifier, illuminated/backlit display, tabletop display, pedestal/plinth, product riser, acrylic showcase, mannequin/product stage, sidekick/clip-strip, dump bin, pallet display, materi rak, retail graphics, dan campaign kits.
- Menambah halaman layanan khusus `/layanan/glorifier-product-display/` dan menampilkannya pada homepage serta hub layanan melalui data `serviceDetails`.
- Memperluas halaman POSM dan panduan `/apa-itu-posm/` dengan fungsi serta contoh format display yang lebih lengkap.
- Galeri halaman Glorifier menggunakan dokumentasi display akrilik, light box, dan floor display yang memang tersedia. Tidak ada foto yang diberi label sebagai proyek glorifier khusus karena belum ada bukti foto glorifier tersebut di portofolio publik.
- Kapabilitas LED, material kombinasi, prototipe, packing per lokasi, distribusi, dan instalasi dinyatakan mengikuti spesifikasi serta persetujuan lingkup proyek.

## 2026-11-22 - Channel 512 project gallery added

- Added all six original Slow Move Bazaar WebP photos to the Booth & Pameran portfolio.
- Kept the main booth photo as the homepage feature; the five supporting photos are available in the full portfolio.
- Added all six photos to the Booth Pameran & Event service-page gallery.
- Preserved the original 1200 × 800 WebP files through the existing `Picture.astro` component path.


## 2026-11-22 - Mobile usability, reduced motion, dan build cleanup

- Header mobile: tombol menu dan tautan navigasi memiliki target sentuh minimal 44 px serta indikator fokus keyboard.
- Navigasi kategori portofolio memiliki target sentuh minimal 44 px dan indikator fokus.
- Tombol WhatsApp melayang mempertahankan jarak minimum dari tepi layar, memperhitungkan safe area perangkat, dan menampilkan indikator fokus keyboard.
- `global.css` menghormati `prefers-reduced-motion` dengan menonaktifkan smooth scrolling untuk pengguna yang memilih pengurangan gerakan.
- Menghapus `scripts/generate-homepage-images.mjs` dan hook `predev`/`prebuild` setelah pencarian repo memastikan manifest dan folder `/_responsive/` yang dihasilkannya tidak dipakai oleh halaman.
- Verifikasi Cloudflare Pages: build dan deploy sukses pada commit `cd2c41ce294cb9e435702a5c653641ed7b987fd1`.
- Crawl produksi: 24 URL sitemap berhasil dibuka tanpa perubahan URL/redirect; 40 tautan internal mengarah ke 24 path yang seluruhnya terdaftar di sitemap.
- Batas verifikasi: simulasi viewport perangkat dan pengukuran Lighthouse/Core Web Vitals belum dijalankan; perbaikan mobile di atas berdasarkan audit kode dan verifikasi deployment.
# CHANGELOG.md - Cahaya Selatan Kreasindo

## 2026-12-09 - Improve 404 recovery and indexing signals

- Marked the custom 404 page as `noindex, follow` and removed its canonical link so invalid request paths are not treated as canonical content.
- Added direct recovery links from the 404 page to the homepage, service catalog, portfolio, and contact page.
- Added a regression test for the 404 robots directive and recovery links.

## 2026-12-09 - Match the mini-counter guide image to its subject

- Replaced the unrelated Happy Cat tabletop display image with the documented Beco mini counter already used in the CSK portfolio.
- Added a public image copy so the blog hero, social metadata, and blog index use the same relevant project visual.
- Updated the alternative text to describe the actual counter shown.

## 2026-12-09 - Unify admin API compatibility routes

- Replaced duplicate `/api/admin/quotes` handlers with re-exports of the canonical `/admin/api/quotes` handlers.
- Both admin API route families now share identical Cloudflare Access authentication, same-origin status-update protection, request limits, and database behavior.
- Added regression checks to prevent the compatibility routes from drifting away from the canonical handlers.

## 2026-12-09 - Publish documented project case studies

- Extended `/llms.txt` with every published blog guide and the new case-study URLs so AI crawlers can discover deeper service and project content.

- Added four project detail pages for Jasa Tirta II, Potens, Bioxsine, and Kavo House using existing portfolio captions and images.
- Linked each matching portfolio image to its relevant case study and retained the existing Slow Move Bazaar case-study link.
- Added regression checks for unique case-study slugs, valid portfolio-image references, valid service links, and contextual WhatsApp messages.
- Kept project descriptions limited to work and documentation already represented in the public portfolio; no unsupported performance or sales outcomes were added.

> Perubahan dicatat setelah diverifikasi melalui git, Cloudflare Pages, dan pemeriksaan URL produksi.

## 2026-11-23 - Katalog detail produk dan form penawaran WhatsApp

- Menambahkan katalog produk `/produk/` dan 17 halaman detail awal untuk POSM, product glorifier, serta acrylic display.
- Setiap detail produk menjelaskan fungsi, penempatan, opsi material, opsi finishing, dan informasi yang perlu disiapkan sebelum produksi.
- Menautkan halaman layanan POSM dan Glorifier ke detail produk terkait; hub layanan memiliki pintasan ke katalog lengkap.
- Menambahkan form permintaan penawaran client-side pada tiap detail produk. Form mengumpulkan nama, brand, dimensi, jumlah, material, finishing, lokasi, target waktu, dan catatan lalu menyusun pesan WhatsApp.
- Menambahkan pilihan file referensi (foto/PDF, maksimal 10 MB). Browser yang mendukung Web Share API dapat membagikan file bersama pesan; browser lain membuka WhatsApp dan meminta file dilampirkan manual.
- Batasan: file tidak diunggah atau disimpan di server website. Cloudflare API menyatakan R2 perlu diaktifkan melalui dashboard; upload langsung ke website menunggu aktivasi R2 dan konfigurasi backend yang aman.

## 2026-11-20 - Navigasi dan URL kanonis

Tautan internal dan breadcrumb menggunakan URL akhir dengan garis miring. Footer menautkan halaman kontak workshop. Build berhasil, dan seluruh 23 URL sitemap dapat dijangkau dari beranda melalui HTML.

## 2026-09-21 - Ganti email kontak ke domain CSK

Files modified:

- `src/site.js` — field `site.email` diubah dari
  `cahayaselatankreasindo@gmail.com` → `halo@cahayaselatankreasindo.my.id`.
  Satu-satunya sumber email; semua pemakaian lain (Footer, Base JSON-LD,
  halaman kontak / syarat-ketentuan / kebijakan-privasi, endpoint
  llms.txt) membaca `site.email` sehingga ikut ter-update otomatis tanpa
  menyentuh file lain.

Verification: `npm run build` 18 pages, 0 error; `dist/index.html` +
`dist/kontak/index.html` memuat `halo@cahayaselatankreasindo.my.id`,
string Gmail tidak muncul lagi.

## 2026-09-21 - Rapikan klaim "6+ tahun" jadi kalimat formal

Files modified:

- `src/site.js` — field `proof.stat` di 6 layanan (`posm-display`,
  `rak-display-gondola`, `booth-pameran`, `neon-box-signage`,
  `visual-merchandising`, `sewa-peralatan-event`) diubah dari
  `'6+ tahun'` → `'Lebih dari 6 tahun'`. Field `proof.text` tidak
  merujuk "6+ tahun" di semua layanan sehingga tidak perlu disentuh.

Verification: `npm run build` 18 pages, 0 error; `dist/layanan/*/index.html`
memuat "Lebih dari 6 tahun" (tidak ada lagi "6+ tahun").

## 2026-09-21 - Tambah schema Service (JSON-LD) di halaman layanan [slug]

Files modified:

- `src/pages/layanan/[slug].astro` — tambah `serviceSchema` di frontmatter
  (sebelah `faqSchema`), tipe `Service`: `name` (s.title), `description`
  (s.description), `provider` referensi ke `LocalBusiness @id`, `areaServed`
  (s.areas), `url` (permalink layanan), `image` (s.assetImage absolut), dan
  `hasOfferCatalog` yang diflat dari `s.items.groups` — tiap item jadi
  `Offer` dengan `itemOffered: Service { name: item, serviceType: group.name }`.
  Schema di-render sebagai `<script application/ld+json>` kedua, setelah
  FAQPage, sebelum `<Lightbox />`. FAQPage tidak disentuh. Tanpa
  `priceRange`/`aggregateRating` (data tidak tersedia di site.js).

Verification: `npm run build` 18 pages, 0 error; `dist/layanan/posm-display/`
memuat 2× `"OfferCatalog"`; tidak ada `priceRange`/`aggregateRating` di
service schema.

## 2026-09-21 - Google Analytics 4 dipasang di Base.astro

Files modified:

- `src/layouts/Base.astro` — tambahan `const GA_ID = 'G-YH56PC1XQZ'` di frontmatter
  + script GA4 sebelum `</head>`: 1 tag external `googletagmanager.com/gtag/js` +
  1 inline (via `set:html`) `gtag('js')` & `gtag('config')`. Dibungkus
  `import.meta.env.PROD && (...)` sehingga script hanya muncul di build produksi
  (deploy Cloudflare), tidak di dev server.

Verification: `npm run build` 18 pages, 0 error; `dist/index.html` berisi
`googletagmanager.com` + `G-YH56PC1XQZ`.

## 2026-09-21 - Tahap 3.2: Optimasi aset public/assets/ (video orphans + kompresi gambar)

Perubahan struktur:

- `public/assets/video-produksi/` (18 file, ~74.9 MB) dipindah ke `_raw-videos/` di root
  proyek. Folder ini berisi video MP4 yang TIDAK dirujuk di `src/` sama sekali — orphans
  staging yang ikut ke deploy. Folder tidak dihapus, hanya dipindah keluar dari `public/`.
- `_raw-videos/` + `_raw-assets-original/` ditambahkan ke `.gitignore` agar tidak ikut
  commit/deploy.

Kompresi:

- 76 file gambar (webp/png/jfif) > 100 KB di `public/assets/` dikompres ulang via
  `sharp` quality 80, output WebP, menimpa file yang sama (nama tidak berubah).
- 8 aset LCP homepage dikecualikan (sudah WebP kecil, optimal): rak-display-bioxine/1ebe3b6d,
  neon-box/neon-box-sakala, booth-exhibition/0452bbb6, display-akrilik-custom/
  {gondola-supermarket-neon-sign-led, akrilik-kosmetik-produk-kecantikan-golden},
  neon-box/neon-box-custom-relis-studio, branding-store/20bd3285, tenda-event/a46ab99c.
- Backup asli (sebelum kompres) disimpan di `_raw-assets-original/` (root, gitignored).
- Target: 76 file (before 24.7 MB → after 22.2 MB, hemat ~2.5 MB pada subset gambar).
- Hasil: `public/assets/` turun dari 104.9 MB → ~30 MB (gambar tersisa + LCP; video pindah).

Verification: `npm run build` sukses, 18 pages, 0 error. `public/assets/video-produksi/`
hilang dari disk; `_raw-videos/` berisi 18 file video.

## 2026-09-21 - Tahap 2: Perbaikan menengah (font Inter, kode mati, 404, token)

Files deleted:

- `public/fonts/inter-400/500/600/700-latin(-ext).woff2` — 8 file Inter. Inter hanya
  muncul di fallback stack font (tidak dipakai langsung oleh UI), jadi aman dihapus.
- `src/data/getAssets.js` — helper fs, 0 pemakai di seluruh `src/`.
- `src/data/assets.js` — katalog `assetCategories`, 0 pemakai (sumber terkenalnya
  `test-assets.astro` sudah dihapus di Tahap 1). Folder `src/data/` ikut dihapus
  karena sudah kosong.
- `src/components/ServiceIcon.astro` — 0 pemakai di seluruh `src/`.

Files created:

- `src/pages/404.astro` — halaman 404 custom dengan layout Base. Heading "404"
  (text-csk-amber, 7xl), teks "Halaman tidak ditemukan" (text-csk-gray), tombol
  "Kembali ke Beranda" (bg-csk-amber / text-csk-black). Konsisten dengan palet CSK.

Files modified:

- `src/styles/fonts.css` — 8 blok `@font-face` Inter dihapus; sekarang hanya
  Montserrat 400/500/600/700 (latin + latin-ext, 8 file).
- `src/styles/global.css` — fallback `"Inter"` dihapus dari `--font-sans`,
  `--font-heading`, `--font-body` (Montserrat-first, sekarang tanpa Inter).

Verification: `npm run build` sukses, 18 pages (+404), 0 error.

## 2026-09-21 - Tahap 1: Quick wins (test page, satukan portfolio, tagline, logo, OG)

Files deleted:

- `src/pages/test-assets.astro` — halaman uji mentah yang ikut ke-build; tidak ada link
  dari navigasi/footer/sitemap, jadi aman dihapus.

Files modified:

- `src/site.js` — `tagline` diupdate ke "Production Partner untuk Brand dan Bisnis"
  (field description tidak disentuh). Flag `featured: true` ditambahkan ke 11 item
  `portfolio`: 4 Rak Display (gondola-potens, rak-toko-potens, floor-evo, counter-nky),
  2 Neon Box & Signage (huruf-timbul-gorisa, signage-zakku), 1 Booth & Pameran
  (mini-counter-beco), 4 Proses Produksi (workshop, finishing, quality-check, standee-potens).
- `src/pages/index.astro` — `featuredPortfolio` lokal 12 item dihapus; sekarang
  `portfolio.filter(p => p.featured)` (11 item). Kategori homepage diubah dari
  "Retail & Merchandising / Signage & Branding / Booth & Custom Build" menjadi
  kategori `site.js` yang sudah ada: Rak Display, Neon Box & Signage, Booth & Pameran,
  Proses Produksi. Gambar portfolio pakai komponen `Picture` (astro:assets, dioptimasi
  build-time) menggantikan `AssetImage` mentah.
- `src/components/Footer.astro` — copyright lama "Event Booth & Exhibition Specialist"
  diganti ke `site.tagline` dinamis (muncul di semua footer via Base.astro).
- `public/img/logo.webp` — di-regenerate dari `public/img/logo-horizontal.svg`
  (SVG asli) dengan sharp: 76 KB JFIF → 7 KB WebP valid (magic `RIFF`+`WEBP`).
- `scripts/og-image.mjs` — generator diupdate ke palet CSK: background `#0B0B0B`,
  strip bawah `#FF8A3D`, teks `#F8F7F4`/`#FF8A3D`, pakai `site.tagline` dinamis,
  logo dari SVG. Output WebP menggantikan JPEG (1200×630, 27 KB).

Verification: `npm run build` sukses, 17 pages (test-assets dihapus), 0 error.

## 2026-09-21 - Enrichment konten halaman layanan (kapabilitas & material)

Files modified:

- `src/pages/layanan/[slug].astro` — section baru "Spesifikasi & Material" di bawah grid
  item, muncul di semua 6 halaman layanan. 3 kartu: Material tersedia (akrilik, plat besi
  & metal cutting, ACP, MDF/HMR, plywood, LED & kelistrikan, large format printing),
  Metode fabrikasi (pemotongan presisi laser/CNC, pengelasan rangka, finishing cat &
  stiker, instalasi LED, sistem knock-down event), Kapasitas & lead time (workshop Serpong,
  Jabodetabek, lead time 7–14 hari kerja, kapasitas 50+ unit/bulan).
- `src/site.js` — meta description 5 layanan diperkaya kata kunci teknis: booth → "vendor
  fabrikasi booth Jakarta"; posm & rak-display → "posm manufacturer"/"display manufacturer
  Jakarta"; signage → "Signage & neon box Jakarta"; visual-merchandising → "fit out
  contractor Jakarta".
- `docs/SEO-STRATEGY.md` — cluster baru "Partner/Vendor" (target EO/agensi/arsitek, bukan
  end client) + tabel mapping 6 slug ke kata kunci vendor.

Verification: `npm run build` sukses, 18 pages, 0 error.

## 2026-09-13 - Documentation system created

Files created:

- `docs/PROJECT-BRAIN.md` (master document: identitas, stack aktual, status, risiko R1-R8)
- `docs/ARCHITECTURE.md` (arsitektur aktual: Astro 7.3.1, Tailwind v4, dua jalur gambar, satu layout)
- `docs/DEVELOPMENT-ROADMAP.md` (fase 1-8 + 5 aksi berikut)
- `docs/SEO-STRATEGY.md` (implementasi saat ini + daftar riset yang belum dilakukan)
- `docs/CHANGELOG.md` (file ini)

Files modified: (tidak ada - dokumentasi saja)

Important findings from the audit (fakta, bukan asumsi):

- Struktur lengkap: 51 file di `src/` (9 komponen, 11 route statis, 1 dynamic `[slug].astro`,
  2 endpoint teks, 1 layout, 23 webp, 2 css, 2 data js); `public/assets` = 183 file / 16 folder.
- Satu-satunya dynamic route: `layanan/[slug].astro` (6 slug, `getStaticPaths`). Tidak ada `[...slug]`.
- Dua jalur gambar resmi: `Picture` (astro:assets?`src/img/`) dan `AssetImage` (mentah?`public/assets/`).
- Dua sumber portfolio resmi: `featuredPortfolio` (index, 12 item) vs `portfolio[]` (site.js, 22 item).
- Helper `getAssets.js` (0 pemakai) dan `ServiceIcon` (0 pemakai) = kode mati; `assetCategories` dipakai test-assets.
- 0 pemakaian `brand-*` di kode UI; 6 pemakaian `ink`; token `--color-brand-*` tinggal definisi.
- `public/img/logo.webp` berisi byte JFIF (risiko favicon/JSON-LD); `test-assets.astro` ikut ke-build.
- Working copy 2 commit di depan `origin/main` (belum di-push saat audit).

## History (ringkas, dari `git log`)

- 2026-09-13: `3d04904` migrasi 8 pages `brand-*` ? `csk-*`; `3d5c1cb` Breadcrumbs ? amber.
- 2026-09-10/11: fondasi brand (Montserrat + token `csk-*`, BRAND_GUIDELINE.md, CLAUDE.md),
  redesign homepage (hero 3-panel, layanan bergambar, portfolio 4 kategori, FAQ, CTA final).
- 2026-09-09: katalog aset `public/assets` (183 file) + `AssetImage` + featured portfolio.
- 2026-09-06: hero/services gallery + konten.
- 2026-09-05: checkpoint sebelum AI agent.
- 2026-09-02: halaman layanan per-keyword + panduan POSM + rename gambar SEO + halaman legal.
