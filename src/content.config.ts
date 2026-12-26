import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const chapters = z.enum(['1', '2', '3.1–3.2', '3.3', '3.4']);

const problems = defineCollection({
  loader: glob({ base: './src/content/problems', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    shortTitle: z.string().trim().min(1).optional(),
    chapter: chapters,
    difficulty: z.number().int().min(1).max(5),
    order: z.number().int().positive(),
    source: z.string().min(1),
    summary: z.string().min(1),
    basics: z.array(z.string()).default([]),
  }),
});

const common = defineCollection({
  loader: glob({ base: './src/content/common', pattern: '*.md' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    order: z.number().int().positive(),
  }),
});

const cards = defineCollection({
  loader: glob({ base: './src/content/cards', pattern: '*.md' }),
  schema: z.object({
    title: z.string().trim().min(2),
    category: z.enum(['linear-algebra', 'calculus', 'optimization', 'probability']),
    summary: z.string().trim().min(1).max(100),
    formula: z.string().trim().min(1).max(320).optional(),
    source: z.string().trim().min(1),
    aliases: z.array(z.string().trim().min(2)).default([]),
  }),
});

export const collections = { problems, common, cards };
