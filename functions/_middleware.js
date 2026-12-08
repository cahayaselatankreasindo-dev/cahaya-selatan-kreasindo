export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const path = url.pathname;

  // Skip static files, API, and admin routes.
  if (path.includes('.') || path.startsWith('/api/') || path.startsWith('/admin/')) return;

  // Already has trailing slash or is root — skip.
  if (path === '/' || path.endsWith('/')) return;

  // Only redirect known top-level page paths.
  const known = [
    '/kontak',
    '/tentang',
    '/area-layanan',
    '/apa-itu-posm',
    '/kebijakan-privasi',
    '/syarat-ketentuan',
    '/layanan',
    '/portofolio',
    '/produk',
    '/blog',
  ];

  const first = '/' + path.split('/')[1];
  if (known.includes(first) || known.includes(path)) {
    url.pathname = path + '/';
    return Response.redirect(url.toString(), 301);
  }
}
