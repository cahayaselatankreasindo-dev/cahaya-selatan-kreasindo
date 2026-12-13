import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/lead-intake.js';

const url = 'https://csk.test/api/lead-intake';
const appsScriptUrl = 'https://script.google.com/macros/s/deployment-id/exec';
const lead = {
  submissionId: 'csk-submission-1234567890',
  privacyConsent: true,
  name: 'PT Contoh Indonesia',
  pic: 'Budi Santoso',
  picTitle: 'Marketing Manager',
  phone: '081234567890',
  email: 'budi@example.com',
  projectType: 'Rak display custom',
  industry: 'Retail',
  website: '',
  dimensions: '120 x 60 x 180 cm',
  quantity: 12,
  location: 'Jakarta Selatan',
  deadline: '2026-12-20',
  notes: 'Kebutuhan rak display untuk outlet.',
  designLinks: [],
  utmSource: 'google',
  utmMedium: 'cpc',
  utmCampaign: 'rak-display',
  utmTerm: 'vendor rak',
  utmContent: 'ad-1',
  landingPage: '/layanan/rak-display-gondola/',
  referrerHost: 'google.com',
};

function makeRequest({ withFile = false } = {}) {
  const form = new FormData();
  form.set('lead', JSON.stringify(lead));
  form.set('cf-turnstile-response', 'turnstile-token');
  if (withFile) form.append('designFiles', new Blob(['%PDF-1.7 private test'], { type: 'application/pdf' }), 'brief.pdf');
  return new Request(url, {
    method: 'POST',
    headers: { Origin: 'https://csk.test', 'CF-Connecting-IP': '203.0.113.10' },
    body: form,
  });
}

function makeEnv({ count = 1, headOverride, dbFails = false } = {}) {
  const objects = new Map();
  const deleted = [];
  const bucket = {
    async put(key, body, options) {
      const bytes = body instanceof ArrayBuffer ? new Uint8Array(body) : new Uint8Array(body.buffer || body);
      objects.set(key, {
        size: bytes.byteLength,
        customMetadata: options.customMetadata,
        httpMetadata: options.httpMetadata,
        bytes,
      });
    },
    async head(key) {
      if (headOverride !== undefined) return headOverride;
      const value = objects.get(key);
      return value && {
        size: value.size,
        customMetadata: value.customMetadata,
        httpMetadata: value.httpMetadata,
      };
    },
    async delete(keys) {
      const list = Array.isArray(keys) ? keys : [keys];
      list.forEach((key) => { deleted.push(key); objects.delete(key); });
    },
  };
  const env = {
    CSK_APPS_SCRIPT_URL: appsScriptUrl,
    CSK_PUBLIC_INTAKE_SECRET: 's'.repeat(48),
    CSK_TURNSTILE_SECRET_KEY: 't'.repeat(32),
    QUOTE_RATE_LIMIT_SECRET: 'r'.repeat(48),
    DB: {
      prepare(sql) {
        assert.match(sql, /quote_rate_limits/);
        return {
          bind() {
            return { async first() { if (dbFails) throw new Error('D1 unavailable'); return { request_count: count }; } };
          },
        };
      },
    },
    CSK_DESIGN_FILES: bucket,
  };
  return { env, objects, deleted };
}

function stubUpstream({ appsScriptCalled } = {}) {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input) => {
    const target = String(input);
    if (target === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
      return new Response(JSON.stringify({ success: true, hostname: 'csk.test', action: 'csk_lead_intake' }), { status: 200 });
    }
    if (target === appsScriptUrl) {
      if (appsScriptCalled) appsScriptCalled.value = true;
      return new Response(JSON.stringify({ status: 'success', id: 'WEB-1234567890ABCDEF1234', duplicate: false }), { status: 200 });
    }
    throw new Error('Unexpected upstream request: ' + target);
  };
  return () => { globalThis.fetch = originalFetch; };
}

test('daily D1 limit blocks Turnstile-verified inquiry before R2 or Apps Script', async () => {
  const restore = stubUpstream();
  const { env } = makeEnv({ count: 11 });
  try {
    const response = await onRequestPost({ request: makeRequest(), env });
    assert.equal(response.status, 429);
    assert.equal((await response.json()).code, 'DAILY_LIMIT_REACHED');
  } finally { restore(); }
});

test('rate limiting fails closed when D1 is unavailable', async () => {
  const restore = stubUpstream();
  const { env } = makeEnv({ dbFails: true });
  try {
    const response = await onRequestPost({ request: makeRequest(), env });
    assert.equal(response.status, 503);
    assert.equal((await response.json()).code, 'RATE_LIMIT_UNAVAILABLE');
  } finally { restore(); }
});

test('valid inquiry verifies persisted R2 metadata before creating the CRM Lead', async () => {
  const state = { value: false };
  const restore = stubUpstream({ appsScriptCalled: state });
  const { env, objects } = makeEnv();
  try {
    const response = await onRequestPost({ request: makeRequest({ withFile: true }), env });
    assert.equal(response.status, 201);
    assert.equal(state.value, true);
    const result = await response.json();
    assert.equal(result.leadId, 'WEB-1234567890ABCDEF1234');
    assert.equal(objects.size, 1);
    const stored = [...objects.values()][0];
    assert.equal(stored.customMetadata.submissionId, lead.submissionId);
    assert.equal(stored.httpMetadata.contentType, 'application/pdf');
    assert.equal(stored.size, 21);
  } finally { restore(); }
});

test('inquiry fails and removes uploaded object when R2 read-back metadata is missing', async () => {
  const state = { value: false };
  const restore = stubUpstream({ appsScriptCalled: state });
  const { env, deleted, objects } = makeEnv({ headOverride: null });
  try {
    const response = await onRequestPost({ request: makeRequest({ withFile: true }), env });
    assert.equal(response.status, 502);
    assert.equal((await response.json()).code, 'SUBMISSION_FAILED');
    assert.equal(state.value, false);
    assert.equal(deleted.length, 1);
    assert.equal(objects.size, 0);
  } finally { restore(); }
});

test('inquiry fails and cleans up when R2 reports a different submission or content type', async () => {
  const restore = stubUpstream();
  const { env, deleted } = makeEnv({
    headOverride: {
      size: 21,
      customMetadata: { submissionId: 'other-submission' },
      httpMetadata: { contentType: 'text/html' },
    },
  });
  try {
    const response = await onRequestPost({ request: makeRequest({ withFile: true }), env });
    assert.equal(response.status, 502);
    assert.equal(deleted.length, 1);
  } finally { restore(); }
});
