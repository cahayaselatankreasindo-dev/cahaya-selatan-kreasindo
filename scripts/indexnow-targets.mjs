const NON_INDEXABLE_PREFIXES = ['docs/', 'tests/', '.github/', 'scripts/'];
const NON_INDEXABLE_FILES = new Set(['README.md', 'LICENSE', '.gitignore', 'wrangler.toml']);

function normalizePath(value) {
  return String(value).replace(/^\.\//, '').trim();
}

function isNonIndexable(path) {
  return NON_INDEXABLE_PREFIXES.some((prefix) => path.startsWith(prefix)) ||
    NON_INDEXABLE_FILES.has(path) ||
    /^public\/[a-f0-9]{32}\.txt$/i.test(path) ||
    path.startsWith('functions/api/') ||
    path.startsWith('src/pages/api/') ||
    path === 'src/pages/404.astro' ||
    path === 'src/pages/llms.txt.ts';
}

function isSitewide(path) {
  return path === 'src/site.js' ||
    path === 'astro.config.mjs' ||
    path === 'package.json' ||
    path === 'package-lock.json' ||
    path.startsWith('src/layouts/') ||
    path.startsWith('src/components/') ||
    path.startsWith('src/styles/') ||
    path.startsWith('src/assets/') ||
    path.startsWith('public/') ||
    path === 'src/pages/robots.txt.ts' ||
    path === 'src/content.config.ts' ||
    path === 'src/content/config.ts';
}

function routeFromPageFile(path) {
  if (!path.startsWith('src/pages/')) return null;
  if (isNonIndexable(path)) return null;

  const relative = path.slice('src/pages/'.length);
  if (relative.includes('[')) {
    const folder = relative.slice(0, relative.indexOf('[')).replace(/\/$/, '');
    return { prefix: folder ? '/' + folder + '/' : '/' };
  }

  const withoutExtension = relative.replace(/\.(astro|ts|js)$/i, '');
  if (withoutExtension === 'robots.txt' || withoutExtension === 'llms.txt') return null;
  if (withoutExtension === 'index') return { exact: '/' };
  if (withoutExtension.endsWith('/index')) {
    return { exact: '/' + withoutExtension.slice(0, -'/index'.length) + '/' };
  }

  return { exact: '/' + withoutExtension.replace(/\/$/, '') + '/' };
}

function routeFromBlogContent(path) {
  if (!path.startsWith('src/content/blog/')) return null;
  const id = path.slice('src/content/blog/'.length).replace(/\.(md|mdx)$/i, '');
  if (!id || id.endsWith('/index')) return { exact: '/blog/' };
  return { exact: '/blog/' + id + '/', also: ['/blog/'] };
}

export function hasIndexableChanges(changedFiles) {
  const files = changedFiles.map(normalizePath).filter(Boolean);
  return files.some((path) => !isNonIndexable(path));
}

export function selectIndexNowUrls(changedFiles, sitemapUrls) {
  const files = [...new Set(changedFiles.map(normalizePath).filter(Boolean))];
  if (!files.length || !hasIndexableChanges(files)) return [];

  if (files.some(isSitewide)) return [...new Set(sitemapUrls)].sort();

  const exactPaths = new Set();
  const prefixes = new Set();

  for (const path of files) {
    const blogRoute = routeFromBlogContent(path);
    if (blogRoute) {
      exactPaths.add(blogRoute.exact);
      for (const extra of blogRoute.also ?? []) exactPaths.add(extra);
      continue;
    }

    const pageRoute = routeFromPageFile(path);
    if (pageRoute?.exact) exactPaths.add(pageRoute.exact);
    if (pageRoute?.prefix) prefixes.add(pageRoute.prefix);

    if (path.startsWith('src/') && !pageRoute && !isNonIndexable(path)) {
      return [...new Set(sitemapUrls)].sort();
    }
  }

  return [...new Set(sitemapUrls)]
    .filter((value) => {
      const pathname = new URL(value).pathname;
      return exactPaths.has(pathname) || [...prefixes].some((prefix) => pathname.startsWith(prefix));
    })
    .sort();
}
