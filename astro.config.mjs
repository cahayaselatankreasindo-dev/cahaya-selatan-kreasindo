import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://cahayaselatankreasindo.my.id',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin/') && !page.endsWith('/deployment-version.txt') })],
  vite: { plugins: [tailwindcss()] },
});
