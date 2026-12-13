import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://qalamawards.org',
  // Pages are still built as static files. The adapter is only needed for the few
  // endpoints under /api/, which run on the server to check sponsored-entry codes.
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/sponsored-admin/') })],
  devToolbar: { enabled: false },
  // The Muslim Book Awards page was removed; send old links to the category list.
  redirects: {
    '/muslim-book-awards': '/categories/',
    // The sitemap lives at /sitemap-index.xml; send the conventional address there too.
    '/sitemap.xml': '/sitemap-index.xml',
  },
});
