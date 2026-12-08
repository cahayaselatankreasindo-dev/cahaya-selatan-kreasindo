import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const publicDirectory = new URL('../public/', import.meta.url);

test('IndexNow public key filename and content match', async () => {
  const keyFiles = (await readdir(publicDirectory)).filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name));
  assert.equal(keyFiles.length, 1, 'Expected exactly one public IndexNow key file');

  const keyFile = keyFiles[0];
  const key = keyFile.slice(0, -4);
  const content = (await readFile(new URL('../public/' + keyFile, import.meta.url), 'utf8')).trim();

  assert.match(key, /^[a-f0-9]{32}$/i);
  assert.equal(content, key);
});
