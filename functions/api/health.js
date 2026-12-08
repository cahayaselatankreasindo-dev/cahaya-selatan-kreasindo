const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
});

function isLeadIntakeConfigured(env) {
  if (!env.INTAKE_SECRET || !env.QUOTE_RATE_LIMIT_SECRET || !env.APPS_SCRIPT_INTAKE_URL) return false;
  try {
    const url = new URL(env.APPS_SCRIPT_INTAKE_URL);
    return url.protocol === 'https:' &&
      url.hostname === 'script.google.com' &&
      /^\/macros\/s\/[^/]+\/exec\/?$/.test(url.pathname);
  } catch {
    return false;
  }
}

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ ok: false, service: 'csk-quote-api', database: 'not_configured' }, 503);
  try {
    await env.DB.prepare('SELECT 1 AS ready').first();
    return json({
      ok: true,
      service: 'csk-quote-api',
      database: 'connected',
      leadIntake: isLeadIntakeConfigured(env) ? 'configured' : 'pending_configuration',
      attachmentStorage: env.QUOTE_ATTACHMENTS ? 'configured' : 'pending_r2_activation'
    });
  } catch (error) {
    console.error('health check failed', error);
    return json({ ok: false, service: 'csk-quote-api', database: 'unavailable' }, 503);
  }
}
