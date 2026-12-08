import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPatch } from '../functions/admin/api/quotes/[id].js';

const url = 'https://cahayaselatankreasindo.my.id/admin/api/quotes/123e4567-e89b-12d3-a456-426614174000';

function makeRequest(origin) {
  const headers = { 'Content-Type': 'application/json' };
  if (origin !== null) headers.Origin = origin;
  return new Request(url, { method: 'PATCH', headers, body: JSON.stringify({ status: 'won' }) });
}

test('rejects admin status changes without an Origin header', async () => {
  const response = await onRequestPatch({ request: makeRequest(null), env: {}, params: { id: '123e4567-e89b-12d3-a456-426614174000' } });
  assert.equal(response.status, 403);
});

test('rejects cross-origin admin status changes before checking a session', async () => {
  const response = await onRequestPatch({ request: makeRequest('https://attacker.example'), env: {}, params: { id: '123e4567-e89b-12d3-a456-426614174000' } });
  assert.equal(response.status, 403);
});

test('allows a same-origin request to continue to Cloudflare Access authentication', async () => {
  const response = await onRequestPatch({ request: makeRequest('https://cahayaselatankreasindo.my.id'), env: {}, params: { id: '123e4567-e89b-12d3-a456-426614174000' } });
  assert.equal(response.status, 503);
  assert.match((await response.json()).message, /Cloudflare Access/);
});

import { onRequestGet as aliasList } from '../functions/api/admin/quotes.js';
import { onRequestGet as canonicalList } from '../functions/admin/api/quotes.js';
import { onRequestPatch as aliasPatch } from '../functions/api/admin/quotes/[id].js';
import { onRequestPatch as canonicalPatch } from '../functions/admin/api/quotes/[id].js';

test('legacy /api/admin routes reuse the canonical /admin/api handlers', () => {
  assert.equal(aliasList, canonicalList);
  assert.equal(aliasPatch, canonicalPatch);
});
