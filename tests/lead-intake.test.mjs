import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/lead.js';

const endpoint = 'https://cahayaselatankreasindo.my.id/api/lead';
const origin = 'https://cahayaselatankreasindo.my.id';
const ip = '203.0.113.10';

const validInput = {
  nama: 'Test CSK',
  wa: '628123456789',
  layanan: 'Booth Pameran',
  pesan: 'Ukuran 3 x 3 meter, lokasi Jakarta.',
  halaman: '/produk/floor-standing-display-fsdu/',
  consent: true,
  website: '',
};

function makeRequest({
  body = validInput,
  originHeader = origin,
  contentType = 'application/json',
  ipHeader = ip,
} = {}) {
  const headers = {};
  if (originHeader !== null) headers.Origin = originHeader;
  if (contentType) headers['Content-Type'] = contentType;
  if (ipHeader) headers['CF-Connecting-IP'] = ipHeader;
  const rawBody = typeof body === 'string' ? body : JSON.stringify(body);

  return new Request(endpoint, {
    method: 'POST',
    headers,
    body: rawBody,
  });
}

function makeDb({ count = 1, fail = false } = {}) {
  let boundValues;
  const db = {
    prepare(sql) {
      assert.match(sql, /INSERT INTO quote_rate_limits/);
      return {
        bind(...values) {
          boundValues = values;
          return {
            async first() {
              if (fail) throw new Error('D1 unavailable');
              return { request_count: count };
            },
          };
        },
      };
    },
  };
  return { db, get boundValues() { return boundValues; } };
}

function makeEnv(db = makeDb().db) {
  return {
    DB: db,
    QUOTE_RATE_LIMIT_SECRET: 'test-rate-limit-secret',
    INTAKE_SECRET: 'test-intake-secret',
    APPS_SCRIPT_INTAKE_URL: 'https://script.google.com/macros/s/test-deployment/exec',
  };
}

async function readJson(response) {
  return response.json();
}

test('rejects requests from another origin', async () => {
  const response = await onRequestPost({
    request: makeRequest({ originHeader: 'https://attacker.example' }),
    env: makeEnv(),
  });

  assert.equal(response.status, 403);
});

test('rejects requests without an Origin header', async () => {
  const response = await onRequestPost({
    request: makeRequest({ originHeader: null }),
    env: makeEnv(),
  });

  assert.equal(response.status, 403);
});

test('rejects unsupported content types', async () => {
  const response = await onRequestPost({
    request: makeRequest({ contentType: 'text/plain' }),
    env: makeEnv(),
  });

  assert.equal(response.status, 415);
});

test('rejects oversized request bodies before parsing', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: 'x'.repeat(10_001) }),
    env: makeEnv(),
  });

  assert.equal(response.status, 413);
});

test('returns a quiet success for a filled honeypot without calling D1 or Apps Script', async () => {
  let dbCalled = false;
  const db = {
    prepare() {
      dbCalled = true;
      throw new Error('D1 must not be called for a honeypot');
    },
  };
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, website: 'bot-filled' } }),
    env: makeEnv(db),
  });

  assert.equal(response.status, 200);
  assert.deepEqual(await readJson(response), { status: 'success' });
  assert.equal(dbCalled, false);
});

test('requires explicit privacy consent', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, consent: false } }),
    env: makeEnv(),
  });

  assert.equal(response.status, 400);
});

test('rejects invalid WhatsApp numbers', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, wa: 'not-a-phone' } }),
    env: makeEnv(),
  });

  assert.equal(response.status, 400);
});

test('rejects external or malformed source paths', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, halaman: '//attacker.example/path' } }),
    env: makeEnv(),
  });

  assert.equal(response.status, 400);
});

test('enforces the daily per-IP limit before forwarding a lead', async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error('Apps Script must not be called after the limit');
  };

  try {
    const db = makeDb({ count: 11 });
    const response = await onRequestPost({
      request: makeRequest(),
      env: makeEnv(db.db),
    });

    assert.equal(response.status, 429);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('hashes the IP for D1 and forwards a validated lead to Apps Script', async () => {
  const originalFetch = globalThis.fetch;
  let forwardedUrl;
  let forwardedPayload;
  globalThis.fetch = async (url, options) => {
    forwardedUrl = String(url);
    forwardedPayload = JSON.parse(options.body);
    return new Response(JSON.stringify({ status: 'success', id: 'WEB-TEST-123' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const db = makeDb({ count: 1 });
    const response = await onRequestPost({
      request: makeRequest(),
      env: makeEnv(db.db),
    });
    const result = await readJson(response);

    assert.equal(response.status, 200);
    assert.equal(result.status, 'success');
    assert.equal(result.id, 'WEB-TEST-123');
    assert.equal(forwardedUrl, 'https://script.google.com/macros/s/test-deployment/exec');
    assert.equal(forwardedPayload.clientIp, ip);
    assert.equal(forwardedPayload.secret, 'test-intake-secret');
    assert.equal(forwardedPayload.consent, true);
    assert.equal(forwardedPayload.halaman, validInput.halaman);
    assert.equal(forwardedPayload.pesan, validInput.pesan);
    assert.match(db.boundValues[0], /^[a-f0-9]{64}$/);
    assert.notEqual(db.boundValues[0], ip);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('fails closed when the D1 rate-limit check is unavailable', async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error('Apps Script must not be called when rate limiting fails');
  };

  try {
    const db = makeDb({ fail: true });
    const response = await onRequestPost({
      request: makeRequest(),
      env: makeEnv(db.db),
    });

    assert.equal(response.status, 503);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('does not forward requests when the Apps Script URL is not an approved HTTPS endpoint', async () => {
  const originalFetch = globalThis.fetch;
  let fetchCalled = false;
  globalThis.fetch = async () => {
    fetchCalled = true;
    throw new Error('Invalid Apps Script URL must not be fetched');
  };

  try {
    const response = await onRequestPost({
      request: makeRequest(),
      env: {
        ...makeEnv(),
        APPS_SCRIPT_INTAKE_URL: 'https://attacker.example/collect',
      },
    });

    assert.equal(response.status, 503);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('returns a gateway error when Apps Script rejects a lead', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ status: 'error' }), {
    status: 400,
    headers: { 'Content-Type': 'application/json' },
  });

  try {
    const response = await onRequestPost({
      request: makeRequest(),
      env: makeEnv(),
    });

    assert.equal(response.status, 502);
    assert.equal((await readJson(response)).status, 'error');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('preserves line breaks in project specifications and rejects non-text messages', async () => {
  const originalFetch = globalThis.fetch;
  let forwarded;
  globalThis.fetch = async (_url, options) => {
    forwarded = JSON.parse(options.body);
    assert.ok(options.signal instanceof AbortSignal);
    return new Response(JSON.stringify({ status: 'success', id: 'WEB-TEST' }));
  };
  try {
    const response = await onRequestPost({
      request: makeRequest({ body: { ...validInput, pesan: 'Produk: Booth\r\nLokasi: Jakarta\nJumlah: 2' } }),
      env: makeEnv(),
    });
    assert.equal(response.status, 200);
    assert.equal(forwarded.pesan, 'Produk: Booth\nLokasi: Jakarta\nJumlah: 2');

    const invalid = await onRequestPost({
      request: makeRequest({ body: { ...validInput, pesan: { text: 'not a string' } } }),
      env: makeEnv(),
    });
    assert.equal(invalid.status, 400);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
