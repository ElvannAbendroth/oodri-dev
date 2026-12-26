import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z.object({
      draft: z.boolean(),
      title: z.string(),
      snippet: z.string().max(200),
      image: z.object({
        src: image(),
        alt: z.string(),
      }),
      publishDate: z.string().transform(str => new Date(str)),
      author: z.string().default('Audrey Downey'),
      category: z.string(),
      tags: z.array(z.string()),
    }),
})

const portfolio = defineCollection({
  loader: glob({
    base: './src/content/portfolio',
    pattern: ['**/*.{md,mdx}', '!**/_*', '!**/_*/**'],
  }),
  schema: ({ image }) =>
    z.object({
      draft: z.boolean(),
      title: z.string(),
      snippet: z.string(),
      image: z.object({
        src: image(),
        alt: z.string(),
      }),
      publishDate: z.string().transform(str => new Date(str)),
      category: z.string(),
      tags: z.array(z.string()),
      stack: z.array(z.string()),
      featured: z.boolean(),
      role: z.string(),
      timeline: z.string(),
      links: z.object({
        demo: z.string().optional(),
        github: z.string().optional(),
        behance: z.string().optional(),
      }),
    }),
})

export const collections = { blog, portfolio }
