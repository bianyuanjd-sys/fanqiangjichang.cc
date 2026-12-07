import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  description: z.string(),
  category: z.string(),
  articleType: z
    .enum(['recommend', 'review', 'tutorial', 'encyclopedia', 'troubleshooting', 'guide'])
    .default('guide'),
  targetKeyword: z.string(),
  pubDate: z.string(),
  updatedDate: z.string(),
  author: z.string().default('墙外机场编辑部'),
  readingTime: z.string().default('8 分钟'),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  sources: z
    .array(
      z.object({
        label: z.string(),
        url: z.string().optional(),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: articleSchema,
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/knowledge' }),
  schema: articleSchema.extend({
    pillar: z.enum(['clients', 'network', 'troubleshooting']).default('clients'),
  }),
});

export const collections = { guides, knowledge };
