import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://qalamawards.org',
  integrations: [sitemap()],
  // The Muslim Book Awards page was removed; send old links to the category list.
  redirects: {
    '/muslim-book-awards': '/categories/',
  },
});
