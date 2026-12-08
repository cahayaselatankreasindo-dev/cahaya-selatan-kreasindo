# SEO-STRATEGY.md - Cahaya Selatan Kreasindo

> CURRENT IMPLEMENTATION = fakta dari kode. Tanpa data volume/ranking (tidak ada di repo).

## Current SEO Status (CONFIRMED)

Baseline sitemap terakhir yang tercatat memuat 47 URL setelah artikel mini-counter diterbitkan, tetapi sebelum lima halaman studi kasus berbasis data ditambahkan. Crawl penuh sebelumnya memeriksa 46 URL: seluruhnya HTTP 200, setiap halaman memiliki title, description, dan H1, tanpa duplikasi metadata serta tanpa halaman di bawah 180 kata. Artikel mini-counter diuji terpisah dan mengembalikan HTTP 200. Lima halaman studi kasus baru membawa jumlah yang diharapkan menjadi 52 URL publik; hitung ulang sitemap produksi setelah deployment terbaru untuk memastikan jumlah aktual.

## Existing SEO Implementation (CONFIRMED)

- Canonical per halaman; OG `1200x630` + Twitter `summary_large_image` (`public/og-image.webp`).
- `LocalBusiness` JSON-LD: nama, tagline, telepon, email, alamat Serpong lengkap,
  area 6 kota, jam Mo-Sa. `BreadcrumbList` di halaman ber-crumb. `FAQPage` di tiap `[slug]`.
- `@astrojs/sitemap` ? `/sitemap-index.xml`; `/robots.txt` allow-all + pointer sitemap.
- `/llms.txt` berisi ringkasan situs + layanan + produk + area + portfolio (untuk AI/crawler).
- `lang="id"`, alt deskriptif, satu H1 per halaman, URL keyword (`/layanan/rak-display-gondola`).

## Keyword Mapping (Target Page)

| Keyword | Intent | Target Page |
|---|---|---|
| jasa booth pameran jakarta | commercial | `/layanan/booth-pameran/` |
| vendor booth pameran jcc jexpo ice bsd | commercial | `/layanan/booth-pameran/` + `/blog/vendor-booth-pameran-jcc-jexpo/` |
| rak display custom tangerang | commercial | `/layanan/rak-display-gondola/` |
| harga rak display | commercial | `/blog/harga-rak-display-custom-di-indonesia/` |
| gondola supermarket custom | commercial | `/layanan/rak-display-gondola/` |
| jasa neon box jakarta | commercial | `/layanan/neon-box-signage/` |
| jasa neon box signage jakarta | commercial | `/layanan/neon-box-signage/` + `/blog/jasa-neon-box-signage-jakarta/` |
| visual merchandising jakarta | commercial | `/layanan/visual-merchandising/` |
| posm display minimarket | commercial | `/layanan/posm-display/` |
| product glorifier custom | commercial | `/layanan/glorifier-product-display/` |
| cetak banner besar jakarta | commercial | `/layanan/neon-box-signage/` |
| workshop display serpong | local | `/tentang/`, `/area-layanan/` |

## Off-Site SEO Checklist (OWNER ACTION)

- [ ] Google Business Profile: klaim & verifikasi `Cahaya Selatan Kreasindo` di alamat workshop.
- [ ] Google Search Console: submit sitemap `https://cahayaselatankreasindo.my.id/sitemap-index.xml`.
- [ ] Daftarkan CSK di 3 directory vendor pameran/event (PEI, APEX, Komunitas EO).
- [ ] Minta 3 review dari klien (Jasa Tirta II, Perfetto, SOSRAIT) dan tampilkan di website.
- [ ] Tautan dari 2 blog/agency partner yang sudah bekerja sama.

## Outstanding SEO Work (CONFIRMED - 2026-12-09)

- Sumber route terbaru menghasilkan 52 URL publik yang diharapkan: baseline 47 URL sebelum lima halaman studi kasus berbasis data ditambahkan. Full crawl 46 URL sebelum perluasan studi kasus menemukan HTTP 200, title/description/H1 tersedia, metadata unik, dan tidak ada halaman di bawah 180 kata. Artikel mini-counter terbaru diuji langsung dengan HTTP 200; hitung ulang sitemap produksi tetap diperlukan setelah deployment.
- Audit metadata menemukan 4 title di atas 65 karakter dan 24 description di atas 165 karakter. PR metadata 2026-12-09 memadatkan homepage, halaman hub, area, kontak, portofolio, katalog, tiga judul artikel, dan 17 halaman produk.
- Riset keyword formal dengan volume, tingkat persaingan, dan pemetaan intent masih perlu dilakukan.
- Validasi Rich Results, status indeksasi Google Search Console, dan Core Web Vitals masih perlu diperiksa dari sumber masing-masing. Crawl HTTP 200 tidak membuktikan halaman sudah terindeks atau memperoleh ranking.

## Service and privacy snippet follow-up (2026-12-09)

- Shortened the POSM service description, rack-display service title, and visual-merchandising service title to fit the target snippet limits while preserving core service terms.
- Added a concise privacy-policy description and aligned the product catalog title with POSM and acrylic display search intent.
- Regression tests now check all seven service titles and descriptions, all 17 product descriptions, product-specific terms, the privacy description, and the catalog title.
- Re-crawl the deployed site before claiming indexing or ranking improvement.

## 404 handling (2026-12-09)

- The custom 404 page sends `noindex, nofollow` and omits the canonical link, avoiding a canonical URL for arbitrary invalid paths.
- The page provides direct recovery paths to the homepage, service hub, portfolio, and contact page.

## Portfolio Case Studies (2026-12-09)

- `/llms.txt` now lists published guides and case-study pages in addition to services, products, and portfolio entries.

- Added dedicated project detail pages for documented work: Jasa Tirta II, Potens, Bioxsine, and Kavo House.
- Each page links to the relevant service page and uses only existing portfolio images/captions. No sales, reach, or campaign-performance outcomes are claimed without evidence.
- The main portfolio links to each case study from the matching project image. Sitemap inclusion is handled by the Astro static build.

## Recommended Site Architecture for SEO

Pertahankan yang ada (sudah hub + 6 child + panduan + portofolio + area + legal).
Jangan tambah halaman demi keyword tanpa konten berguna.

## Recommended Service Page Strategy

Satu slug = satu kata kunci utama (sudah benar di 6 slug). Setiap child wajib:
intro menjawab intent, 3 grup item, FAQ 4 (schema aktif), galeri sampel, CTA WA
berkonteks, link silang ke layanan lain. Pola ini sudah dipakai `[slug].astro` - pertahankan.

## Keyword Research Requirements (RESEARCH REQUIRED)

Belum dilakukan. Saat riset: kelompokkan per intent (booth/rak/signage/POSM/VM/peralatan-event),
petakan ke 6 slug yang ada, catat volume+kesulitan, baru putuskan halaman baru.
Jangan buat halaman baru sebelum data ada.

## Local SEO Strategy

Fondasi ada (alamat, jam, 6 kota `areaServed`, halaman `/area-layanan`, `/kontak` + peta
embed). Rekomendasi: samakan NAP dengan profil bisnis, minta review klien, pertimbangkan
`GeoCoordinates` di schema bila koordinat pasti.

## Technical SEO Checklist

- [x] Title/description unik, canonical, sitemap, robots, llms.txt
- [x] Schema LocalBusiness/Breadcrumb/Service/FAQ
- [x] Halaman 404 kustom
- [x] Audit metadata dan pemadatan snippet pada homepage, hub, katalog, blog, dan 17 halaman produk
- [ ] Validasi Rich Results setelah pembaruan metadata
- [ ] Tinjau indeksasi, kueri, dan konversi di Google Search Console
- [ ] Riset keyword formal dan pemetaan intent per layanan
- [ ] Ukur Core Web Vitals serta audit tautan internal secara berkala

## Content Strategy

Konten = `site.js` (sumber tunggal). Copy Indonesia informal-profesional, klaim konkret
(material/ukuran/jumlah), tanpa superlatif tanpa bukti. FAQ = jawaban atas pertanyaan
penawaran nyata (harga, minimum, kirim, desain, pasang).

## Internal Linking Strategy

Hub `/layanan` ? 6 child ? silang antar-child ("Layanan lainnya"); kategori portfolio
? halaman layanan; area ? kontak; CTA final ? WhatsApp berkonteks. Pola ini sudah
jalan - jangan putus saat edit.

## Keyword Cluster: Partner / Vendor (RESEARCH NOTE)

Cluster baru menargetkan **EO, agensi, dan arsitek** yang mencari vendor produksi
(fabrikasi) di Jakarta — bukan end client. Kata kunci dipetakan ke 6 halaman layanan
yang sudah ada (section "Spesifikasi & Material" + meta description), tanpa halaman baru.

| Slug | Keyword utama | Keyword pendukung |
|---|---|---|
| `booth-pameran` | vendor fabrikasi booth jakarta | vendor produksi event jakarta |
| `posm-display` | posm manufacturer indonesia | display manufacturer jakarta |
| `rak-display-gondola` | display manufacturer jakarta | rak display custom manufacturer |
| `neon-box-signage` | signage & neon box jakarta | neon box manufacturer jakarta |
| `visual-merchandising` | fit out contractor jakarta | in-store branding contractor |
| `peralatan-event` | jual peralatan event jakarta | peralatan event custom tangerang |

Catatan: cluster ini sengaja tidak mengejar volume besar di head term; ia mengisi intent
"vendor produksi" di ekor. Pertahankan 1-2 kata kunci teknis per halaman, jangan stuffing.

## Future Keyword Research Tasks (RESEARCH REQUIRED)

1. Kumpulkan seed keyword per 6 slug + `/apa-itu-posm`.
2. Ambil volume, kesulitan, intent; pilih 1 primer + 2 sekunder per halaman.
3. Tulis ke file ini (tabel), lalu selaraskan title/description/H1.

\n## LocalBusiness schema accuracy (2026-12-09)

- The site-wide LocalBusiness entity uses the verified Serpong address, coordinates, contact details, opening hours, and Jabodetabek service areas.
- WhatsApp is represented as a sales contact point, not as a social profile in `sameAs`.
- The generic `priceRange` was removed because CSK does not publish a verified fixed price band.
- Self-referential `AggregateRating` markup was removed. Google does not show review rich results for a business's own `LocalBusiness` or `Organization` pages when the business controls those reviews. Genuine customer reviews should still be collected and displayed for visitors, without using them to promise organic star snippets.

\n## Search Console and GA4 baseline (2026-12-09)

**Measurement window:** 2026-09-05 through 2026-12-05. These are baseline observations, not proof of ranking growth.

- Homepage Search Console: 199 impressions, 35 clicks, 17.59% CTR, average position 4.82.
- Brand query `cahaya selatan kreasindo`: 47 impressions, 12 clicks, 25.53% CTR, average position 2.7.
- The non-brand query `pembuatan booth pameran` appeared once at average position 2.0. The sample is too small to infer stable non-brand visibility.
- Joined Search Console/GA4 opportunity scores: homepage 93, POSM service 35, booth service 18, neon-box service 10. The homepage is the clearest optimization priority; service-page scores remain based on small impression counts.
- Organic landing-page sessions included 43 on the homepage, 4 on booth pameran, 2 on neon-box signage, and 1 each on POSM, rack display, visual merchandising, and one guide page. GA4 also recorded 2 sessions on a Cloudflare Pages preview hostname; GA4 is now restricted to the canonical production hostname.
- URL Inspection: homepage, booth service, POSM service, and portfolio hub were indexed at inspection time. `/produk/` and `/blog/` were reported as unknown to Google. The HTTP homepage correctly redirects to the HTTPS canonical URL.
- A fresh technical crawl checked 50 URLs: all 50 returned HTTP 200 and the audit reported zero technical issues. Lighthouse was requested for 10 representative URLs on desktop and mobile, but all 20 measurements returned `INSUFFICIENT_CREDITS`; no performance scores or Core Web Vitals were produced.
- IndexNow accepted all 52 production sitemap URLs with HTTP 200 after the latest production deployment. This notifies participating search engines; it does not guarantee Google indexing.

## Local Business Profile consistency (OWNER VERIFICATION REQUIRED)

A Google Maps/business lookup for the name Cahaya Selatan Kreasindo surfaced a listing at **Gg. Sukma 3 No. 37B, Serua, Ciputat** with phone **+62 851-2442-9536** and rating **3.0/5 from 15 reviews**. The official website and the matching LinkedIn profile instead publish **Jl. Doel Silem No. 45, Rawa Mekar Jaya, Serpong, Tangerang Selatan** and **0888-8533-488**. A third-party directory also lists the Doel Silem address and website phone.

Treat this as a possible outdated or duplicate Google Business Profile, not as permission to change it. Before editing the profile or creating another listing, the owner must confirm the current customer-facing workshop address, phone, business name, and whether the Serua listing is theirs. Do not create a duplicate profile.

Recommended owner actions after verification:
1. Claim and verify the correct Google Business Profile.
2. Align name, address, phone, website, primary category, service areas, and hours across the website, Google, LinkedIn, and business directories.
3. If the Serua listing is obsolete or duplicate, resolve it through Google's Business Profile support rather than creating a second profile.
4. Add genuine workshop, production, finished-project, and team photos; publish useful updates; respond professionally to every review.
5. Ask real customers for honest reviews without incentives or review gating.

Windsor.ai is the strongest connector candidate for this work because its directory listing includes Google Business Profile search/Maps metrics, keywords, calls, directions, reviews, and confirmed profile updates, alongside GA4 and Search Console reporting. The owner must connect and authorize the correct Google account before any profile action.


## Official social identity consistency (2026-12-09)

- The public TikTok profile already linked in the website footer is now included in the shared business profile configuration.
- The footer, LocalBusiness `sameAs` structured data, and generated `llms.txt` use the same TikTok profile URL and handle.
- This improves consistency between the business entity and its official public profiles. It does not guarantee a ranking change or a Google knowledge panel.


## Conversion measurement follow-up (2026-12-09)

- The public quote form already emits GA4 `generate_lead` only after the `/api/lead` endpoint confirms that a request was saved successfully. It does not send contact details to GA4.
- GA4 currently lists `klik_whatsapp`, `qualify_lead`, `close_convert_lead`, and `purchase` as key events. The `generate_lead` event is not yet marked as a key event.
- In the connected organic-search report for 2026-09-05 to 2026-12-05, GA4 recorded 5 key events, all attributed to `klik_whatsapp`. This measures WhatsApp handoffs, not confirmed quote submissions.
- Owner action: mark `generate_lead` as a key event in GA4 Admin, then verify a successful quote submission in DebugView and confirm the event appears in key-event reports. Do not relabel a click as a lead.


## Portfolio and contact content depth (2026-12-09)

- Each published case study now explains what the gallery documents and clearly distinguishes known project facts from specifications that are not published.
- Each case study provides a practical brief checklist for a similar project. These are planning considerations, not claims about the original project's exact materials, dimensions, or construction.
- The About page now links the full service catalog and explains the production workflow from brief through delivery/installation.
- The Contact page now helps prospective customers prepare useful information and explains the consultation sequence without promising unverified response times or delivery dates.


## Technical accuracy in service guides (2026-12-09)

- Venue-specific booth requirements are framed as items to verify against the current exhibitor manual for each event, not as universal rules for JCC, JIExpo, or ICE BSD.
- The booth guide links to the documented Jasa Tirta II project as a relevant portfolio reference.
- Signage guidance avoids fixed service-life, component-failure, and dimensional claims that vary by product and installation. It directs customers to confirm specifications, electrical safety, environmental protection, maintenance access, and warranty terms.


## Booth inquiry conversion improvement (2026-12-09)

GA4 page reporting for 2026-09-05 to 2026-12-05 recorded 81 views and 67 active users on `/layanan/booth-pameran/`, with no key events attributed to that page. The page now includes a contextual WhatsApp brief CTA after its project gallery. The message asks for event, venue, date, dimensions, open sides, activity, staffing, products, electrical needs, and references. This is a testable conversion improvement, not a claim that the CTA will increase leads. Review page-level `klik_whatsapp` events after the next 28-day measurement window.


## Google indexing follow-up (2026-12-09)

A Google Search Console URL inspection checked the service hub and all seven service detail URLs. The service hub and four service detail pages (Glorifier & Product Display, Rak Display & Gondola, Visual Merchandising, and Peralatan Event) returned "URL is unknown to Google". Three service pages (POSM, Booth Pameran, and Neon Box) returned "Submitted and indexed". A 50-page technical crawl found the service hub and all seven service detail pages return HTTP 200, are indexable, appear in the generated sitemap, and contain between 643 and 1,324 words. This points to an indexing/discovery lag rather than a current HTTP, noindex, or sitemap exclusion problem; the inspection result does not establish the cause.

The service hub now exposes a CollectionPage/ItemList description of all seven services and adds a contextual link to the local service-area page and portfolio. The service directory's WhatsApp brief was also corrected to use real line breaks. Continue monitoring URL inspection and Search Console impressions. IndexNow can notify Bing and other participating engines, but it does not submit URLs to Google.
