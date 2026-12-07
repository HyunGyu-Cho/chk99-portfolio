import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const noteCategories = [
  "Backend",
  "Database",
  "CS",
  "Security",
  "Finance",
  "AI",
  "Infra"
] as const;

const projects = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/projects"
  }),

  schema: ({ image }) =>
    z.object({
      order: z.number().int().positive(),
      title: z.string(),
      category: z.string(),
      description: z.string(),
      contribution: z.string(),
      technologies: z.array(z.string()),
      github: z.string().url(),
      demo: z.string().url().optional(),
      // 실제 서비스(배포) 주소
      live: z.string().url().optional(),
      role: z.string(),
      projectType: z.string(),
      color: z.string(),
      accent: z.string(),
      featured: z.boolean().default(true),

      // 실제 서비스 화면. 없으면 대체 화면(시스템 흐름)을 표시합니다.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // 이미지가 없을 때 대체 화면에 표시할 시스템 흐름
      flow: z.array(z.string()).default([]),
      // 핵심 기여 요약 (카드에 표시)
      highlights: z.array(z.string()).default([]),
      // 상세 페이지 "한눈에 보기"의 근거 수치. label에 조건(기준·데이터)을 밝힙니다.
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([])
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
    category: z.enum(noteCategories),
    tags: z.array(z.string()).default([]),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    // 홈 Notes에 고정할 순서(작을수록 앞). 없으면 고정하지 않습니다.
    featured: z.number().int().positive().optional()
  })
});

export const collections = {
  projects,
  notes
};
