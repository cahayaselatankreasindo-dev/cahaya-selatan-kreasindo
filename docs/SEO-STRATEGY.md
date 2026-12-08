# SEO-STRATEGY.md - Cahaya Selatan Kreasindo

> CURRENT IMPLEMENTATION = fakta dari kode. Tanpa data volume/ranking (tidak ada di repo).

## Current SEO Status (CONFIRMED)

Halaman: `/`, `/tentang`, `/layanan`, `/layanan/:slug` -6, `/portofolio`,
`/area-layanan`, `/kontak`, `/apa-itu-posm`, `/kebijakan-privasi`, `/syarat-ketentuan`.
Setiap halaman punya title + description sendiri.

## Existing SEO Implementation (CONFIRMED)

- Canonical per halaman; OG `1200x630` + Twitter `summary_large_image` (`public/og-image.jpg`).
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

## Missing SEO Implementation

- Tagline/JSON-LD/footer "Event Booth & Exhibition Specialist" menyempit ke booth.
- `og-image.jpg` masih palet biru lama (generator `scripts/og-image.mjs` juga).
- Tanpa `404.astro`; tanpa keyword research; tanpa analytics/Search Console di repo.

## Search-result metadata refresh (2026-12-09)

- Added a dedicated `metaDescription` field to all 17 product detail records and connected it to each product page's description tag.
- Refined snippets for the homepage, service hub, service area, contact page, POSM guide, product catalog, and Channel 512 case study.
- Shortened three long-tail blog titles without removing their primary topic terms.
- Re-run a production crawl and inspect Google Search Console after deployment. Do not treat title/description length checks as evidence of indexing or ranking.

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
- [x] Schema LocalBusiness/Breadcrumb/FAQ
- [ ] Validasi Rich Results setelah ubah schema/meta
- [ ] Perbarui `site:` bila domain berubah (feed canonical/sitemap/OG/`@id`)
- [ ] Kompres 183 file (berat ? LCP/CLS mobile)
- [ ] 404 kustom + audit link internal mati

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
