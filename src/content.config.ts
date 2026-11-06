import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

// One entry per talk; each time it was given is a delivery.
const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    duration: z.number().optional(),
    // One deck per talk; recordings are per delivery.
    slidesUrl: z.url().optional(),
    tags: z.array(z.string()).default([]),
    deliveries: z
      .array(
        z.object({
          event: z.string(),
          date: z.coerce.date(),
          location: z.string().optional(),
          url: z.url().optional(),
          videoUrl: z.url().optional(),
        }),
      )
      .min(1),
  }),
});

const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '**/*.{yaml,yml}' }),
  schema: z.object({
    company: z.string(),
    companyUrl: z.url().optional(),
    role: z.string(),
    location: z.string().optional(),
    // "YYYY-MM"; omit end for a current position.
    start: z
      .string()
      .regex(/^\d{4}-\d{2}$/)
      .optional(),
    end: z
      .string()
      .regex(/^\d{4}-\d{2}$/)
      .optional(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, talks, experience };
