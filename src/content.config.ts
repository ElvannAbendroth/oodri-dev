// 1. Import content utilities
import { z, defineCollection } from "astro:content";
import { glob } from "astro/loaders";

// 2. Define collections
const blogCollection = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      draft: z.boolean(),
      title: z.string(),
      snippet: z.string().max(200),
      image: z.object({
        src: image(),
        alt: z.string(),
      }),
      publishDate: z.string().transform((str) => new Date(str)),
      author: z.string().default("Audrey Downey"),
      category: z.string(),
      tags: z.array(z.string()),
    }),
});

const projectFields = {
  title: z.string(),
  category: z.enum(["case-studies", "personal-stuff", "other-projects"]),
  snippet: z.string().min(1),
  draft: z.boolean().default(false),
  order: z.number().int().default(0),
  publishDate: z
    .string()
    .transform((str) => new Date(str))
    .optional(),
  projectType: z.string().optional(),
  stack: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  role: z.string().optional(),
  timeline: z.string().optional(),
  links: z
    .object({
      demo: z.string().optional(),
      github: z.string().optional(),
      behance: z.string().optional(),
    })
    .default({}),
};

const projectsCollection = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.union([
      z.object({
        ...projectFields,
        layout: z.literal("slides").default("slides"),
        slideFolder: z.string().regex(/^[a-z0-9-]+$/),
        liveSite: z
          .string()
          .url()
          .regex(/^https?:\/\//i, "Live site must use HTTP or HTTPS")
          .optional(),
        slideDescriptions: z.record(z.string(), z.string()).default({}),
      }),
      z.object({
        ...projectFields,
        layout: z.literal("editorial"),
        cover: z.object({
          src: image(),
          alt: z.string().min(1),
        }),
      }),
    ]),
});

// 3. Register collections
export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
};
