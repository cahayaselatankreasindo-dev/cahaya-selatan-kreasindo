// Cloudflare Pages Function: /api/lead
// Perantara antara form website dan Apps Script Intake. Secret hanya ada di env server.
// Bindings yang dibutuhkan (Pages → Settings → Environment variables, tipe Secret):
//   INTAKE_SECRET, APPS_SCRIPT_INTAKE_URL

const ALLOWED_ORIGINS = [
  'https://cahayaselatankreasindo.my.id',
  'https://feature-website-lead-intake-myyw.cahaya-selatan-kreasindo.pages.dev',
];

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) {
    return json({ status: 'error', message: 'Origin tidak diizinkan' }, 403);
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ status: 'error', message: 'Payload tidak valid' }, 400);
  }

  // Honeypot: bot biasanya mengisi field tersembunyi ini. Pura-pura sukses.
  if (input.website) return json({ status: 'success' });

  const payload = {
    action: 'createLead',
    secret: env.INTAKE_SECRET,
    clientIp: request.headers.get('CF-Connecting-IP') || '',
    nama: input.nama,
    wa: input.wa,
    layanan: input.layanan,
    pesan: input.pesan,
    halaman: input.halaman,
    consent: input.consent === true,
  };

  const res = await fetch(env.APPS_SCRIPT_INTAKE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
  });

  const data = await res.json().catch(() => ({ status: 'error', message: 'Respons tidak valid' }));
  return json(data, data.status === 'success' ? 200 : 400);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
