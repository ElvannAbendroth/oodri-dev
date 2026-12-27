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

const projectsCollection = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    draft: z.boolean(),
    title: z.string(),
    category: z.enum(["case-studies", "personal-stuff", "other-projects"]),
    layout: z.enum(["editorial", "slides"]),
    isFlippable: z.boolean().default(false),
    isSlideShow: z.boolean().default(false),
    liveSite: z.string().url().regex(/^https?:\/\//i, "Live site must use HTTP or HTTPS").optional(),
    order: z.number().int(),
    snippet: z.string().default(""),
  }),
});

// 3. Register collections
export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
};
