import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/lead-intake.js';

test('lead intake rejects an oversized multipart body before parsing or calling third parties', async () => {
  const request = new Request('https://csk.test/api/lead-intake', {
    method: 'POST',
    headers: { Origin: 'https://csk.test' },
    body: (() => {
      const form = new FormData();
      form.set('lead', '{}');
      form.set('cf-turnstile-response', 'token');
      form.append('designFiles', new Blob([new Uint8Array(31 * 1024 * 1024)], { type: 'application/octet-stream' }), 'large.bin');
      return form;
    })(),
  });
  assert.equal(request.headers.get('Content-Length'), null);
  const response = await onRequestPost({
    request,
    env: {
      CSK_APPS_SCRIPT_URL: 'https://script.google.com/macros/s/deployment-id/exec',
      CSK_PUBLIC_INTAKE_SECRET: 's'.repeat(48),
    },
  });
  assert.equal(response.status, 413);
  assert.equal((await response.json()).code, 'REQUEST_TOO_LARGE');
});
