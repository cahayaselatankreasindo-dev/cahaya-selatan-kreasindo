import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet } from '../functions/api/health.js';

const database = {
  prepare(query) {
    assert.equal(query, 'SELECT 1 AS ready');
    return { first: async () => ({ ready: 1 }) };
  }
};

test('health reports lead intake as configured without exposing credentials', async () => {
  const env = {
    DB: database,
    INTAKE_SECRET: 'private-intake-secret',
    QUOTE_RATE_LIMIT_SECRET: 'private-rate-limit-secret',
    APPS_SCRIPT_INTAKE_URL: 'https://script.google.com/macros/s/test-deployment/exec'
  };
  const response = await onRequestGet({ env });
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.ok, true);
  assert.equal(result.database, 'connected');
  assert.equal(result.leadIntake, 'configured');
  assert.equal(JSON.stringify(result).includes('private-intake-secret'), false);
  assert.equal(JSON.stringify(result).includes('private-rate-limit-secret'), false);
});

test('health reports lead intake as pending when required configuration is missing', async () => {
  const response = await onRequestGet({ env: { DB: database } });
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.ok, true);
  assert.equal(result.database, 'connected');
  assert.equal(result.leadIntake, 'pending_configuration');
});

test('health rejects an unapproved Apps Script endpoint', async () => {
  const response = await onRequestGet({
    env: {
      DB: database,
      INTAKE_SECRET: 'configured',
      QUOTE_RATE_LIMIT_SECRET: 'configured',
      APPS_SCRIPT_INTAKE_URL: 'https://attacker.example/collect'
    }
  });
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.leadIntake, 'pending_configuration');
});
