# CSK Website Inquiry — Preview Setup & Verification

Status: 13 Desember 2026. Kode tersedia pada branch integrasi, tetapi belum aktif di produksi. Gunakan Preview dan sistem staging terpisah.

## Alur
1. Pengunjung membuka /permintaan-penawaran/.
2. Browser mengirim brief, persetujuan privasi, token Turnstile, atribusi kampanye, dan lampiran opsional ke POST /api/lead-intake.
3. Cloudflare Pages Function memeriksa same-origin, D1 daily rate limit, batas ukuran request, Turnstile, field, formula injection, dan signature file.
4. Setelah unggah, Function membaca metadata R2 kembali dan mencocokkan ukuran, submission ID, serta content type sebelum membuat Lead.
5. Lampiran (jika R2 staging tersedia) disimpan pada bucket privat.
6. Function mengirim action public_lead_intake ke Apps Script menggunakan secret server-side.
7. Apps Script membuat Lead baru secara create-only dan idempoten, memaksa source Website/status new, serta menyimpan bukti consent.
8. CRM mengunduh file hanya setelah Apps Script memverifikasi sesi aktif, Lead ID, submission ID, dan object key; Function juga memeriksa metadata dan signature byte sebelum mengirim file.

## Konfigurasi Preview
- CSK_APPS_SCRIPT_URL: URL Web App Apps Script staging HTTPS berakhiran /exec.
- CSK_PUBLIC_INTAKE_SECRET: secret acak minimal 32 karakter, sama dengan Script Property Apps Script staging.
- CSK_TURNSTILE_SECRET_KEY: secret key Turnstile Preview.
- PUBLIC_TURNSTILE_SITE_KEY: site key Turnstile Preview.
- CSK_CRM_ALLOWED_ORIGINS: origin CRM staging yang persis, tanpa wildcard/path.
- D1 binding `DB`: database Preview yang memiliki tabel `quote_rate_limits` dari migration `0001_create_quote_tables.sql`.
- `QUOTE_RATE_LIMIT_SECRET`: secret acak minimal 32 karakter untuk HMAC IP; dipakai bersama endpoint inquiry produk tetapi namespace hash dipisahkan.
- R2 binding opsional CSK_DESIGN_FILES: bucket privat khusus staging.

Tambahkan hostname Preview ke widget Turnstile. D1 membatasi 10 submission yang sudah lolos Turnstile per IP per hari dan gagal tertutup jika DB/secret tidak tersedia. Cloudflare Rate Limiting Rule membatasi burst sebelum request mencapai Function. Tambahkan Cloudflare Rate Limiting Rule tambahan untuk `POST /api/lead-intake` dengan ambang awal 5 request per 10 menit per IP untuk menahan burst sebelum request mencapai Function. Jangan mengandalkan Turnstile atau submission ID sebagai satu-satunya anti-abuse. Tanpa binding R2, form teks tetap dapat diuji; lampiran harus ditolak secara eksplisit.

## Ketergantungan CRM
Endpoint Apps Script public_lead_intake dan authorize_design_download berada pada branch/PR terpisah di repo Business OS. PR dependensi masih Draft dan belum terintegrasi ke deployment staging. Jangan gunakan Apps Script Production atau spreadsheet pelanggan untuk pengujian.

## Checklist staging
1. Buat spreadsheet kosong dan Apps Script deployment khusus staging.
2. Gunakan PIN Owner/Team staging yang berbeda dari Production.
3. Isi hanya environment Preview dengan URL dan secret staging.
4. Uji submission tanpa lampiran, submission ID duplikat, consent ditolak, Turnstile gagal, dan formula injection.
5. Uji D1: 10 request per IP diterima, request ke-11 mendapat 429, dan DB unavailable menghasilkan 503 tanpa memanggil Apps Script.
6. Dengan bucket R2 staging privat, uji PDF/JPG/PNG valid, MIME/signature mismatch, metadata R2 tidak cocok, objek tidak ada, serta cleanup saat read-back atau Apps Script gagal.
7. Uji unduhan dengan sesi valid/invalid, Lead ID berbeda, object key bukan milik Lead, dan origin yang tidak diizinkan.
8. Pastikan satu submission membuat satu Lead dan UTM/click ID sesuai halaman masuk.
9. Pastikan GA4 tidak dimuat tanpa persetujuan dan event generate_lead tidak berisi data kontak.

## Batasan produksi
- Tidak ada secret, Turnstile, bucket/binding R2, Apps Script deployment, spreadsheet pelanggan, atau deployment Production yang diubah.
- PR website tetap Draft sampai PR dependency Business OS siap dan semua pengujian Preview lulus.
- R2 belum aktif di Production; jangan menyebut upload lampiran langsung sebagai fitur yang sudah tersedia.
- Form produk lama POST /api/lead tetap berjalan dan tidak diganti oleh endpoint inquiry baru.
