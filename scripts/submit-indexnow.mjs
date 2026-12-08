import { readdir, readFile } from 'node:fs/promises';

const site = new URL(process.env.SITE_URL || 'https://cahayaselatankreasindo.my.id');
const siteRoot = new URL('/', site);
const siteHost = site.hostname;

function decodeXml(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function extractLocations(xml) {
  return Array.from(xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi), (match) =>
    decodeXml(match[1].trim())
  );
}

async function fetchText(url, timeoutMs = 20000) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'CSK-IndexNow/1.0' },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!response.ok) {
    throw new Error('GET ' + url + ' returned HTTP ' + response.status);
  }

  return response.text();
}

async function waitForProductionCommit() {
  const expectedSha = process.env.DEPLOYED_SHA;

  if (!/^[a-f0-9]{40}$/i.test(expectedSha || '')) {
    throw new Error('DEPLOYED_SHA must contain the 40-character commit SHA from the completed main build.');
  }

  const markerUrl = new URL('/deployment-version.txt', siteRoot).href;

  for (let attempt = 1; attempt <= 24; attempt += 1) {
    try {
      const publishedSha = (await fetchText(markerUrl, 5000)).trim();

      if (publishedSha === expectedSha) {
        console.log('Confirmed production is serving commit ' + expectedSha + '.');
        return;
      }

      console.log('Production currently serves ' + publishedSha + '; waiting for ' + expectedSha + '.');
    } catch (error) {
      console.log('Production marker is not ready yet: ' + error.message);
    }

    await new Promise((resolve) => setTimeout(resolve, 10000));
  }

  throw new Error('Timed out waiting for Cloudflare Pages to publish commit ' + expectedSha + '.');
}

async function collectSitemapUrls(sitemapUrl, visited = new Set(), depth = 0) {
  const url = new URL(sitemapUrl, siteRoot);

  if (url.origin !== siteRoot.origin) {
    throw new Error('Sitemap points outside the production host: ' + url.href);
  }
  if (depth > 3) {
    throw new Error('Sitemap nesting exceeded the supported depth.');
  }
  if (visited.has(url.href)) return [];
  visited.add(url.href);

  const xml = await fetchText(url.href);
  const locations = extractLocations(xml);

  if (/<sitemapindex\b/i.test(xml)) {
    const nested = await Promise.all(
      locations.map((location) => collectSitemapUrls(location, visited, depth + 1))
    );
    return nested.flat();
  }

  return locations.map((location) => new URL(location, siteRoot).href);
}

async function main() {
  await waitForProductionCommit();

  const publicFiles = await readdir(new URL('../public/', import.meta.url));
  const keyFiles = publicFiles.filter((name) => /^[a-f0-9]{32}\.txt$/i.test(name));

  if (keyFiles.length !== 1) {
    throw new Error('Expected exactly one 32-character IndexNow key file in public/.');
  }

  const keyFile = keyFiles[0];
  const key = keyFile.slice(0, -4);
  const localKey = (await readFile(new URL('../public/' + keyFile, import.meta.url), 'utf8')).trim();

  if (localKey !== key) {
    throw new Error('IndexNow key file content does not match its filename.');
  }

  const keyLocation = new URL('/' + keyFile, siteRoot).href;
  const publishedKey = (await fetchText(keyLocation)).trim();

  if (publishedKey !== key) {
    throw new Error('The production IndexNow verification file is not available or does not match.');
  }

  const sitemapUrl = new URL('/sitemap-index.xml', siteRoot).href;
  const submitted = await collectSitemapUrls(sitemapUrl);
  const urlList = [...new Set(submitted)]
    .map((value) => new URL(value))
    .filter((url) => url.origin === siteRoot.origin)
    .map((url) => {
      url.hash = '';
      return url.href;
    })
    .filter((value) => value !== siteRoot.href)
    .concat(siteRoot.href)
    .sort();

  if (urlList.length === 0 || urlList.length > 10000) {
    throw new Error('Unexpected IndexNow URL count: ' + urlList.length);
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: siteHost,
      key,
      keyLocation,
      urlList,
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (response.status !== 200 && response.status !== 202) {
    const detail = await response.text();
    throw new Error('IndexNow submission failed: HTTP ' + response.status + ' ' + detail);
  }

  console.log('IndexNow accepted ' + urlList.length + ' production sitemap URLs for ' + siteHost + ' (HTTP ' + response.status + ').');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
