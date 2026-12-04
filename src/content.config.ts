import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/projects"
  }),

  schema: z.object({
    order: z.number().int().positive(),
    title: z.string(),
    category: z.string(),
    description: z.string(),
    contribution: z.string(),
    technologies: z.array(z.string()),
    github: z.string().url(),
    demo: z.string().url().optional(),
    role: z.string(),
    projectType: z.string(),
    color: z.string(),
    accent: z.string(),
    featured: z.boolean().default(true)
  })
});

const notes = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/notes"
  }),

  schema: z.object({
    title: z.string(),

    description: z.string(),

    category: z.enum([
      "Backend",
      "Database",
      "CS",
      "Security",
      "Finance",
      "AI",
      "Infra"
    ]),

    tags: z.array(z.string()).default([]),

    publishedAt: z.coerce.date(),

    updatedAt: z.coerce.date().optional(),

    draft: z.boolean().default(true)
  })
});

export const collections = {
  projects,
  notes
};