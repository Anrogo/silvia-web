// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypePending from './src/lib/rehype-pending.mjs';

// TODO: replace with the final domain before the first deploy (used for canonical, OG and sitemap)
const SITE_URL = 'https://www.silviaferrerpsicologa.es';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  markdown: { processor: unified({ rehypePlugins: [rehypePending] }) },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/gracias') && !page.includes('/admin'),
    }),
  ],
});
