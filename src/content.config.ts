import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const views = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/views' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    heroImage: z.string().optional(),
  }),
});

/** Show notes migrated from keepinnoalive.com; id matches podcast episode slug. */
const episodes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/episodes' }),
  schema: z.object({
    quote: z.string().optional(),
    pubDate: z.coerce.date(),
  }),
});

export const collections = { views, episodes };
