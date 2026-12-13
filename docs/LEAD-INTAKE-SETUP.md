# CSK Website Inquiry — Preview Setup & Verification

Status: 13 Desember 2026. Kode tersedia pada branch integrasi, tetapi belum aktif di produksi. Gunakan Preview dan sistem staging terpisah.

## Alur
1. Pengunjung membuka /permintaan-penawaran/.
2. Browser mengirim brief, persetujuan privasi, token Turnstile, atribusi kampanye, dan lampiran opsional ke POST /api/lead-intake.
3. Cloudflare Pages Function memeriksa same-origin, batas ukuran request, Turnstile, field, formula injection, dan signature file.
4. Lampiran (jika R2 staging tersedia) disimpan pada bucket privat.
5. Function mengirim action public_lead_intake ke Apps Script menggunakan secret server-side.
6. Apps Script membuat Lead baru secara create-only dan idempoten, memaksa source Website/status new, serta menyimpan bukti consent.
7. CRM mengunduh file hanya setelah Apps Script memverifikasi sesi aktif, Lead ID, submission ID, dan object key.

## Konfigurasi Preview
- CSK_APPS_SCRIPT_URL: URL Web App Apps Script staging HTTPS berakhiran /exec.
- CSK_PUBLIC_INTAKE_SECRET: secret acak minimal 32 karakter, sama dengan Script Property Apps Script staging.
- CSK_TURNSTILE_SECRET_KEY: secret key Turnstile Preview.
- PUBLIC_TURNSTILE_SITE_KEY: site key Turnstile Preview.
- CSK_CRM_ALLOWED_ORIGINS: origin CRM staging yang persis, tanpa wildcard/path.
- R2 binding opsional CSK_DESIGN_FILES: bucket privat khusus staging.

Tambahkan hostname Preview ke widget Turnstile dan WAF rate limit untuk POST /api/lead-intake. Tanpa binding R2, form teks tetap dapat diuji; lampiran harus ditolak secara eksplisit.

## Ketergantungan CRM
Endpoint Apps Script public_lead_intake dan authorize_design_download berada pada branch/PR terpisah di repo Business OS. PR dependensi masih Draft dan belum terintegrasi ke deployment staging. Jangan gunakan Apps Script Production atau spreadsheet pelanggan untuk pengujian.

## Checklist staging
1. Buat spreadsheet kosong dan Apps Script deployment khusus staging.
2. Gunakan PIN Owner/Team staging yang berbeda dari Production.
3. Isi hanya environment Preview dengan URL dan secret staging.
4. Uji submission tanpa lampiran, submission ID duplikat, consent ditolak, Turnstile gagal, dan formula injection.
5. Dengan bucket R2 staging privat, uji PDF/JPG/PNG valid, MIME/signature mismatch, serta cleanup saat Apps Script gagal.
6. Uji unduhan dengan sesi valid/invalid, Lead ID berbeda, object key bukan milik Lead, dan origin yang tidak diizinkan.
7. Pastikan satu submission membuat satu Lead dan UTM/click ID sesuai halaman masuk.
8. Pastikan GA4 tidak dimuat tanpa persetujuan dan event generate_lead tidak berisi data kontak.

## Batasan produksi
- Tidak ada secret, Turnstile, bucket/binding R2, Apps Script deployment, spreadsheet pelanggan, atau deployment Production yang diubah.
- PR website tetap Draft sampai PR dependency Business OS siap dan semua pengujian Preview lulus.
- R2 belum aktif di Production; jangan menyebut upload lampiran langsung sebagai fitur yang sudah tersedia.
- Form produk lama POST /api/lead tetap berjalan dan tidak diganti oleh endpoint inquiry baru.
