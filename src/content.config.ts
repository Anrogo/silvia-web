import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The CMS needs a root object in JSON files, so list files are stored as { items: [...] }
const listParser = (text: string) =>
  (JSON.parse(text).items as Record<string, unknown>[]).map((item, index) => ({
    id: String(index + 1).padStart(2, '0'),
    ...item,
  }));

const specialties = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/especialidades' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    icon: z.string(),
    short: z.string(),
  seo: z.object({ title: z.string(), description: z.string() }),
    featured: z.boolean().default(false),
  }),
});

const reviews = defineCollection({
  loader: file('src/content/opiniones.json', { parser: listParser }),
  schema: z.object({
    author: z.string(),
    source: z.enum(['doctoralia', 'google']),
    text: z.string(),
    date: z.string().optional(),
    url: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

const faq = defineCollection({
  loader: file('src/content/faq.json', { parser: listParser }),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    home: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
  seo: z.object({ title: z.string(), description: z.string() }),
    updated: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.string(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { specialties, reviews, faq, pages, blog };
