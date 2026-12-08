const ALLOWED_ORIGINS = new Set([
  'https://cahayaselatankreasindo.my.id',
  'https://cahaya-selatan-kreasindo.pages.dev',
  'https://feature-website-lead-intake-myyw.cahaya-selatan-kreasindo.pages.dev',
]);
const MAX_BODY_BYTES = 10_000;
const DAILY_LIMIT = 10;

const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  },
});

const clean = (value, max = 500) =>
  String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);

async function hashIp(ip, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export async function onRequestPost({ request, env }) {
  const requestOrigin = new URL(request.url).origin;
  const origin = request.headers.get('Origin');

  if (!origin || origin !== requestOrigin || !ALLOWED_ORIGINS.has(requestOrigin)) {
    return json({ status: 'error', message: 'Origin tidak diizinkan.' }, 403);
  }

  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    return json({ status: 'error', message: 'Format permintaan tidak didukung.' }, 415);
  }

  if (!env.DB || !env.QUOTE_RATE_LIMIT_SECRET || !env.INTAKE_SECRET || !env.APPS_SCRIPT_INTAKE_URL) {
    return json({ status: 'error', message: 'Sistem penawaran belum siap.' }, 503);
  }

  let input;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return json({ status: 'error', message: 'Data permintaan terlalu besar.' }, 413);
    }
    input = JSON.parse(raw);
  } catch {
    return json({ status: 'error', message: 'Data formulir tidak valid.' }, 400);
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return json({ status: 'error', message: 'Data formulir tidak valid.' }, 400);
  }

  if (clean(input.website, 200)) return json({ status: 'success' });

  if (input.consent !== true) {
    return json({ status: 'error', message: 'Persetujuan penggunaan data diperlukan.' }, 400);
  }

  const nama = clean(input.nama, 120);
  const wa = clean(input.wa, 24).replace(/[\s()-]/g, '');
  const layanan = clean(input.layanan, 160);
  const pesan = typeof input.pesan === 'string'
    ? input.pesan.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, 2000)
    : '';
  const halaman = clean(input.halaman, 200);

  if (!nama || !/^\+?\d{8,16}$/.test(wa) || !layanan || !pesan) {
    return json({ status: 'error', message: 'Nama, WhatsApp, layanan, dan rincian kebutuhan wajib diisi dengan benar.' }, 400);
  }

  if (!halaman.startsWith('/') || halaman.startsWith('//')) {
    return json({ status: 'error', message: 'Halaman sumber tidak valid.' }, 400);
  }

  let sourcePath;
  try {
    const source = new URL(halaman, requestOrigin);
    if (source.origin !== requestOrigin || source.pathname !== halaman) {
      return json({ status: 'error', message: 'Halaman sumber tidak valid.' }, 400);
    }
    sourcePath = source.pathname;
  } catch {
    return json({ status: 'error', message: 'Halaman sumber tidak valid.' }, 400);
  }

  let intakeUrl;
  try {
    intakeUrl = new URL(env.APPS_SCRIPT_INTAKE_URL);
    if (
      intakeUrl.protocol !== 'https:' ||
      intakeUrl.hostname !== 'script.google.com' ||
      !/^\/macros\/s\/[^/]+\/exec\/?$/.test(intakeUrl.pathname)
    ) {
      return json({ status: 'error', message: 'Tujuan intake belum dikonfigurasi dengan benar.' }, 503);
    }
  } catch {
    return json({ status: 'error', message: 'Tujuan intake belum dikonfigurasi dengan benar.' }, 503);
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (!ip) {
    return json({ status: 'error', message: 'Permintaan tidak dapat diverifikasi.' }, 503);
  }

  try {
    const ipHash = await hashIp(ip, env.QUOTE_RATE_LIMIT_SECRET);
    const day = new Date().toISOString().slice(0, 10);
    const rate = await env.DB.prepare(
      'INSERT INTO quote_rate_limits (ip_hash, window_day, request_count) VALUES (?, ?, 1) ON CONFLICT(ip_hash, window_day) DO UPDATE SET request_count = request_count + 1 RETURNING request_count'
    ).bind(ipHash, day).first();

    if (Number(rate?.request_count || 0) > DAILY_LIMIT) {
      return json({ status: 'error', message: 'Batas pengiriman harian tercapai. Silakan hubungi CSK melalui WhatsApp.' }, 429);
    }
  } catch {
    console.error('Lead intake rate-limit check failed.');
    return json({ status: 'error', message: 'Sistem pencatatan sedang sibuk. Silakan lanjutkan melalui WhatsApp.' }, 503);
  }

  const payload = {
    action: 'createLead',
    secret: env.INTAKE_SECRET,
    clientIp: ip,
    nama,
    wa,
    layanan,
    pesan,
    halaman: sourcePath,
    consent: true,
  };

  try {
    const response = await fetch(intakeUrl.href, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
      signal: AbortSignal.timeout(12_000),
    });
    const data = await response.json();

    if (!response.ok || !data || typeof data !== 'object' || data.status !== 'success') {
      console.error('Lead intake upstream rejected a request.');
      return json({ status: 'error', message: 'Permintaan belum dapat dicatat otomatis.' }, 502);
    }

    const id = clean(data.id, 80);
    return json({ status: 'success', ...(id ? { id } : {}) });
  } catch {
    console.error('Lead intake upstream request failed.');
    return json({ status: 'error', message: 'Layanan pencatatan sedang tidak tersedia.' }, 502);
  }
}
