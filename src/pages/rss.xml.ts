import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '@data/site';

export async function GET(context: APIContext) {
  const guides = await getCollection('guides');
  const knowledge = await getCollection('knowledge');

  const items = [
    ...guides.map((g) => ({
      title: g.data.title,
      description: g.data.description,
      pubDate: new Date(g.data.pubDate),
      link: `/guides/${g.id}/`,
    })),
    ...knowledge.map((k) => ({
      title: k.data.title,
      description: k.data.description,
      pubDate: new Date(k.data.pubDate),
      link: `/knowledge/${k.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.name} (${SITE.englishName})`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>zh-cn</language>`,
  });
}
