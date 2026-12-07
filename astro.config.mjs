import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fanqiangjichang.cc',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    mdx(),
    sitemap({
      xslURL: '/sitemap.xsl',
      filter: (page) =>
        !page.includes('/brands/template-preview/') &&
        !page.endsWith('/404/') &&
        !page.endsWith('/404.html'),
      lastmod: new Date('2026-12-07T00:00:00+08:00'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true,
    },
  },
  build: {
    format: 'directory',
  },
});
