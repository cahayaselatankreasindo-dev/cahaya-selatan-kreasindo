import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, areas, products, portfolio, serviceDetails, caseStudies } from '../site.js';

const pages = [
  ['/', 'Beranda', 'Ringkasan layanan POSM dan POP display, product glorifier, rak display, booth, signage, digital printing, dan large-format graphics.'],
  ['/tentang/', 'Tentang Kami', 'Profil workshop di Serpong, Tangerang Selatan. Satu tim dari desain sampai instalasi.'],
  ['/layanan/', 'Layanan', 'POSM dan POP display, product glorifier, acrylic display, rak gondola, booth, event & venue branding, neon box, signage, digital printing, large-format graphics, visual merchandising, dan peralatan event.'],
  ['/blog/', 'Panduan Produksi', 'Artikel praktis tentang booth pameran, POSM, retail display, rak gondola, dan signage.'],
  ['/portofolio/', 'Portofolio', 'Dokumentasi pekerjaan booth pameran, POSM, retail display, akrilik, signage, dan produksi custom.'],
  ['/area-layanan/', 'Area Layanan', 'Cakupan Tangerang Selatan, Tangerang, Jakarta, Depok, Bogor, Bekasi.'],
  ['/kontak/', 'Kontak', `WhatsApp ${site.waDisplay}, email ${site.email}, alamat workshop, dan jam operasional.`],
  ['/apa-itu-posm/', 'Apa itu POSM', 'Panduan POSM: floor display, counter display, product glorifier, illuminated display, materi rak, retail graphics, dan pilihan material.'],
  ['/kebijakan-privasi/', 'Kebijakan Privasi', 'Data yang kami terima lewat WhatsApp dan email, tujuan penggunaan, penyimpanan, dan hak Anda.'],
  ['/syarat-ketentuan/', 'Syarat & Ketentuan', 'Penawaran, pembayaran, revisi desain, jadwal, pengiriman, instalasi, garansi, dan pembatalan.'],
];

export const GET: APIRoute = async ({ site: base }) => {
  const url = (path: string) => new URL(path, base).href;
  const articles = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const body = `# ${site.name}

> ${site.tagline}. Workshop di ${site.city}, ${site.region}, melayani Jabodetabek. Mengerjakan sendiri dari desain, produksi, sampai pemasangan di lokasi.

Kontak: WhatsApp ${site.waDisplay} | ${site.email} | TikTok @${site.tiktok} | Instagram & Threads @${site.ig}
Alamat: ${site.address}
Jam operasional: ${site.hours.map((h) => `${h.days} ${h.time}`).join(' | ')}

## Halaman

${pages.map(([path, title, desc]) => `- [${title}](${url(path)}): ${desc}`).join('\n')}

## Layanan

${serviceDetails.map((s) => `- [${s.title}](${url(`/layanan/${s.slug}/`)}): ${s.description}`).join('\n')}

## Panduan

${articles.map((entry) => `- [${entry.data.title}](${url(`/blog/${entry.id}/`)}): ${entry.data.description}`).join('\n')}

## Studi kasus

${caseStudies.map((study) => `- [${study.title}](${url(`/portofolio/${study.slug}/`)}): ${study.description}`).join('\n')}

## Produk

${products.map((p) => `- ${p.group}: ${p.items.join(', ')}`).join('\n')}

## Area layanan

${areas.map((a) => `- ${a.name}: ${a.detail}`).join('\n')}

## Portofolio

${portfolio.map((p) => `- ${p.title} (${p.cat})`).join('\n')}

## Optional

- [Sitemap](${url('/sitemap-index.xml')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
