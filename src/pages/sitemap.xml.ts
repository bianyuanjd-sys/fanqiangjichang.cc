import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { publishedBrands } from '@data/brands';
import { SITE } from '@data/site';

interface SitemapEntry {
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export async function GET(_context: APIContext) {
  const guides = await getCollection('guides');
  const knowledge = await getCollection('knowledge');

  const entries: SitemapEntry[] = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/recommend/', changefreq: 'weekly', priority: '0.9' },
    { path: '/ranking/', changefreq: 'weekly', priority: '0.9' },
    { path: '/ranking/stable/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ranking/cheap/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ranking/value/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ranking/monthly/', changefreq: 'weekly', priority: '0.8' },
    { path: '/ranking/dedicated/', changefreq: 'weekly', priority: '0.8' },
    { path: '/brands/', changefreq: 'weekly', priority: '0.9' },
    { path: '/plans/', changefreq: 'weekly', priority: '0.9' },
    { path: '/guides/', changefreq: 'weekly', priority: '0.8' },
    { path: '/knowledge/', changefreq: 'weekly', priority: '0.8' },
    { path: '/faq/', changefreq: 'weekly', priority: '0.8' },
    { path: '/search/', changefreq: 'monthly', priority: '0.5' },
    { path: '/sitemap/', changefreq: 'weekly', priority: '0.5' },
    { path: '/about/', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact/', changefreq: 'monthly', priority: '0.5' },
    { path: '/editorial-policy/', changefreq: 'monthly', priority: '0.5' },
    { path: '/review-methodology/', changefreq: 'monthly', priority: '0.6' },
    { path: '/disclosure/', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy/', changefreq: 'monthly', priority: '0.4' },
    { path: '/terms/', changefreq: 'monthly', priority: '0.4' },
    { path: '/disclaimer/', changefreq: 'monthly', priority: '0.4' },
    ...publishedBrands.map((b) => ({
      path: `/brands/${b.slug}/`,
      changefreq: 'weekly' as const,
      priority: b.displayOrder === 1 ? '0.9' : '0.8',
    })),
    ...guides.map((g) => ({
      path: `/guides/${g.id}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
    ...knowledge.map((k) => ({
      path: `/knowledge/${k.id}/`,
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
  ];

  const lastmod = SITE.lastUpdated;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <url>\n    <loc>${SITE.url}${e.path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
