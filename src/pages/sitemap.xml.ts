import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { publishedBrands } from '@data/brands';
import { SITE } from '@data/site';

export async function GET(_context: APIContext) {
  const guides = await getCollection('guides');
  const knowledge = await getCollection('knowledge');

  const staticRoutes = [
    '/',
    '/recommend/',
    '/ranking/',
    '/ranking/stable/',
    '/ranking/cheap/',
    '/ranking/value/',
    '/ranking/monthly/',
    '/ranking/dedicated/',
    '/brands/',
    '/plans/',
    '/guides/',
    '/knowledge/',
    '/faq/',
    '/search/',
    '/about/',
    '/contact/',
    '/editorial-policy/',
    '/review-methodology/',
    '/disclosure/',
    '/privacy/',
    '/terms/',
    '/disclaimer/',
  ];

  const dynamicRoutes = [
    ...publishedBrands.map((b) => `/brands/${b.slug}/`),
    ...guides.map((g) => `/guides/${g.id}/`),
    ...knowledge.map((k) => `/knowledge/${k.id}/`),
  ];

  const allRoutes = [...staticRoutes, ...dynamicRoutes];
  const lastmod = SITE.lastUpdated;

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) =>
      `  <url>\n    <loc>${SITE.url}${route}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
