import {
  getAllowedCorsHeaders,
  isValidAppsScriptUrl,
  jsonResponse,
  postToAppsScript,
  safeFileName,
} from '../_shared.js';

const LEAD_ID_PATTERN = /^WEB-[A-Z0-9]{10,30}$/;
const FILE_KEY_PATTERN = /^incoming\\/[A-Za-z0-9_-]{16,100}\\/[0-9a-f-]{36}\\.(pdf|jpg|png)$/i;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const CONTENT_TYPES = { pdf: 'application/pdf', jpg: 'image/jpeg', png: 'image/png' };

function hasExpectedSignature(bytes, extension) {
  if (extension === 'pdf') return String.fromCharCode(...bytes.slice(0, 5)) === '%PDF-';
  if (extension === 'jpg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (extension === 'png') return bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a;
  return false;
}

function corsError(payload, status, cors) {
  return jsonResponse(payload, status, cors || {});
}

export async function onRequestOptions({ request, env }) {
  const cors = getAllowedCorsHeaders(request, env);
  if (!cors) return new Response(null, { status: 403 });
  return new Response(null, { status: 204, headers: cors });
}

export async function onRequestPost({ request, env }) {
  const cors = getAllowedCorsHeaders(request, env);
  if (!cors) return corsError({ ok: false, code: 'ORIGIN_NOT_ALLOWED' }, 403);

  if (!isValidAppsScriptUrl(env.CSK_APPS_SCRIPT_URL) || !env.CSK_DESIGN_FILES) {
    return corsError({ ok: false, code: 'DOWNLOAD_NOT_CONFIGURED' }, 503, cors);
  }

  const contentLengthHeader = request.headers.get('Content-Length');
  const contentLength = contentLengthHeader === null ? null : Number(contentLengthHeader);
  if (contentLength !== null && (!Number.isSafeInteger(contentLength) || contentLength < 0 || contentLength > 16 * 1024)) {
    return corsError({ ok: false, code: 'REQUEST_TOO_LARGE' }, 413, cors);
  }

  let payload;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > 16 * 1024) {
      return corsError({ ok: false, code: 'REQUEST_TOO_LARGE' }, 413, cors);
    }
    payload = JSON.parse(raw);
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) throw new Error('INVALID_REQUEST');
  } catch {
    return corsError({ ok: false, code: 'INVALID_REQUEST' }, 400, cors);
  }

  const sessionId = String(payload.sessionId || '');
  const leadId = String(payload.leadId || '');
  const key = String(payload.key || '');
  if (sessionId.length < 20 || sessionId.length > 200 ||
      !LEAD_ID_PATTERN.test(leadId) || !FILE_KEY_PATTERN.test(key)) {
    return corsError({ ok: false, code: 'INVALID_FILE_REFERENCE' }, 400, cors);
  }

  try {
    // Apps Script validates the active Business OS session and confirms that
    // this exact R2 key belongs to the requested Lead before R2 is read.
    const authorization = await postToAppsScript(env.CSK_APPS_SCRIPT_URL, {
      action: 'authorize_design_download',
      sessionId,
      leadId,
      key,
    });
    if (!authorization.authorized) {
      return corsError({ ok: false, code: 'DOWNLOAD_NOT_AUTHORIZED' }, 403, cors);
    }

    const object = await env.CSK_DESIGN_FILES.get(key);
    if (!object) return corsError({ ok: false, code: 'FILE_NOT_FOUND' }, 404, cors);

    const submissionId = key.split('/')[1];
    const [, extension] = key.match(FILE_KEY_PATTERN) || [];
    const contentType = CONTENT_TYPES[extension];
    const declaredSize = Number(object.size);
    if (object.customMetadata?.submissionId !== submissionId ||
        object.httpMetadata?.contentType !== contentType ||
        !Number.isSafeInteger(declaredSize) || declaredSize < 1 || declaredSize > MAX_FILE_BYTES) {
      return corsError({ ok: false, code: 'FILE_METADATA_INVALID' }, 404, cors);
    }

    const bytes = new Uint8Array(await object.arrayBuffer());
    if (bytes.byteLength !== declaredSize || !hasExpectedSignature(bytes, extension)) {
      return corsError({ ok: false, code: 'FILE_CONTENT_INVALID' }, 404, cors);
    }

    const filename = safeFileName(object.customMetadata?.originalName || 'referensi');
    const headers = {
      ...cors,
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="referensi"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Cache-Control': 'private, no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
    };
    return new Response(bytes, { status: 200, headers });
  } catch {
    return corsError({ ok: false, code: 'DOWNLOAD_NOT_AUTHORIZED' }, 403, cors);
  }
}
