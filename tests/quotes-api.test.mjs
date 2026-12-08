import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/quotes.js';

const endpoint = 'https://cahayaselatankreasindo.my.id/api/quotes';
const origin = 'https://cahayaselatankreasindo.my.id';
const validInput = {
  formStartedAt: Date.now() - 2_000,
  consent: true,
  contactName: 'CSK Test',
  contactPhone: '628123456789',
  contactEmail: 'test@example.com',
  productName: 'Booth Pameran',
  productSlug: 'booth-pameran',
  serviceName: 'Booth & Pameran',
  sourceUrl: origin + '/produk/booth-pameran/',
};

function makeRequest({ body = validInput, originHeader = origin, contentType = 'application/json', ipHeader = '203.0.113.10' } = {}) {
  const headers = {};
  if (originHeader !== null) headers.Origin = originHeader;
  if (contentType) headers['Content-Type'] = contentType;
  if (ipHeader) headers['CF-Connecting-IP'] = ipHeader;
  return new Request(endpoint, {
    method: 'POST',
    headers,
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function makeDb({ rateCount = 1, failRate = false, failBatch = false } = {}) {
  const prepared = [];
  const db = {
    prepare(sql) {
      return {
        sql,
        bind(...values) {
          const statement = { sql, values };
          prepared.push(statement);
          return {
            async first() {
              if (sql.includes('quote_rate_limits')) {
                if (failRate) throw new Error('D1 rate limit unavailable');
                return { request_count: rateCount };
              }
              return null;
            },
          };
        },
      };
    },
    async batch(statements) {
      if (failBatch) throw new Error('D1 insert unavailable');
      return statements;
    },
  };
  return { db, prepared };
}

function makeEnv(db = makeDb().db) {
  return { DB: db, QUOTE_RATE_LIMIT_SECRET: 'test-secret' };
}

async function json(response) { return response.json(); }

test('rejects a missing Origin header', async () => {
  const response = await onRequestPost({ request: makeRequest({ originHeader: null }), env: makeEnv() });
  assert.equal(response.status, 403);
});

test('rejects an untrusted Origin header', async () => {
  const response = await onRequestPost({ request: makeRequest({ originHeader: 'https://attacker.example' }), env: makeEnv() });
  assert.equal(response.status, 403);
});

test('rejects unsupported content types', async () => {
  const response = await onRequestPost({ request: makeRequest({ contentType: 'text/plain' }), env: makeEnv() });
  assert.equal(response.status, 415);
});

test('rejects missing Cloudflare client identity instead of bypassing rate limits', async () => {
  const { db, prepared } = makeDb();
  const response = await onRequestPost({ request: makeRequest({ ipHeader: null }), env: makeEnv(db) });
  assert.equal(response.status, 503);
  assert.equal(prepared.length, 0);
});

test('rejects requests that arrive too quickly', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, formStartedAt: Date.now() - 200 } }),
    env: makeEnv(),
  });
  assert.equal(response.status, 400);
});

test('rejects requests with missing consent', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, consent: false } }),
    env: makeEnv(),
  });
  assert.equal(response.status, 400);
});

test('rejects non-string contact and product values', async () => {
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, contactName: { value: 'not a string' } } }),
    env: makeEnv(),
  });
  assert.equal(response.status, 400);
});

test('enforces the daily limit before writing a lead', async () => {
  const { db } = makeDb({ rateCount: 11 });
  const response = await onRequestPost({ request: makeRequest(), env: makeEnv(db) });
  assert.equal(response.status, 429);
});

test('fails closed when the rate-limit database check fails', async () => {
  const { db } = makeDb({ failRate: true });
  const response = await onRequestPost({ request: makeRequest(), env: makeEnv(db) });
  assert.equal(response.status, 503);
});

test('writes a lead and status history together after validation', async () => {
  const { db, prepared } = makeDb();
  const response = await onRequestPost({ request: makeRequest(), env: makeEnv(db) });
  const result = await json(response);

  assert.equal(response.status, 201);
  assert.equal(result.ok, true);
  assert.ok(result.id);
  assert.equal(prepared.length, 3);
  assert.match(prepared[0].sql, /INSERT INTO quote_rate_limits/);
  assert.match(prepared[1].sql, /INSERT INTO quote_requests/);
  assert.match(prepared[2].sql, /INSERT INTO quote_status_history/);
  assert.match(prepared[0].values[0], /^[a-f0-9]{64}$/);
  assert.notEqual(prepared[0].values[0], '203.0.113.10');
});

test('returns a controlled error when the lead transaction fails', async () => {
  const { db } = makeDb({ failBatch: true });
  const response = await onRequestPost({ request: makeRequest(), env: makeEnv(db) });
  assert.equal(response.status, 500);
  assert.equal((await json(response)).ok, false);
});

test('returns a quiet no-content response for a filled honeypot', async () => {
  let dbCalled = false;
  const db = { prepare() { dbCalled = true; throw new Error('D1 must not be called'); } };
  const response = await onRequestPost({
    request: makeRequest({ body: { ...validInput, website: 'bot-filled' } }),
    env: makeEnv(db),
  });
  assert.equal(response.status, 204);
  assert.equal(dbCalled, false);
});
