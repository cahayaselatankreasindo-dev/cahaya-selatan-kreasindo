import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [base, header, styles] = await Promise.all([
  readFile(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
]);

test('theme initialization respects saved and system preferences before body paint', () => {
  const initIndex = base.indexOf("localStorage.getItem('csk-theme')");
  const bodyIndex = base.indexOf('<body');
  assert.notEqual(initIndex, -1);
  assert.ok(bodyIndex > initIndex);
  assert.match(base, /prefers-color-scheme: dark/);
  assert.match(base, /dataset.theme = theme/);
});

test('desktop and mobile theme controls are accessible and persisted', () => {
  assert.equal((header.match(/data-theme-toggle/g) || []).length, 3);
  assert.match(header, /Aktifkan mode gelap/);
  assert.match(header, /Aktifkan mode terang/);
  assert.match(header, /localStorage.setItem\('csk-theme', next\)/);
});

test('dark styles preserve brand tokens and adapt surfaces and inputs', () => {
  assert.match(styles, /--color-csk-amber: #FF8A3D/);
  assert.match(styles, /html\[data-theme="dark"\] body/);
  assert.match(styles, /html\[data-theme="dark"\] input/);
  assert.match(styles, /\.logo-dark/);
});
