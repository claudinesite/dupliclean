import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

const STUDIO_URL = 'https://dupliclean-admin.sanity.studio/';
const toStudio = { status: 307, destination: STUDIO_URL };

export default defineConfig({
  site: 'https://dupliclean.ca',
  // Pages are rendered on request, so a change published in Sanity
  // appears without rebuilding the site.
  output: 'server',
  adapter: vercel(),
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/admin': toStudio,
    '/admin/[...path]': toStudio,
  },
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
});
