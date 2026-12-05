import { z } from "zod";

export const ARTICLE_CATEGORY_SLUGS = [
  "share-market",
  "technology-ai",
  "global-news",
  "personal-finance",
  "business",
  "lifestyle",
] as const;

export const articleSectionSchema = z.object({
  heading: z.string().trim().min(3).max(120),
  paragraphs: z.array(z.string().trim().min(20)).min(1).max(8),
});

export const manualAutomationPostSchema = z.object({
  generateWithAI: z.literal(false).optional().default(false),
  title: z.string().trim().min(10).max(120),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase hyphenated")
    .optional(),
  excerpt: z.string().trim().min(30).max(260),
  categorySlug: z.enum(ARTICLE_CATEGORY_SLUGS),
  targetKeyword: z.string().trim().max(80).optional(),
  tags: z.array(z.string().trim().min(2)).min(1).max(8),
  authorName: z.string().trim().min(2).max(80).default("Copenhagen Editorial Desk"),
  authorRole: z.string().trim().min(2).max(80).default("Research & Analysis"),
  readingTimeMinutes: z.number().int().min(1).max(45).default(5),
  isYMYL: z.boolean().optional(),
  fallbackImagePath: z.string().trim().optional(),
  imageAlt: z.string().trim().min(5).max(180).optional(),
  sections: z.array(articleSectionSchema).min(2).max(10),
  publish: z.boolean().optional().default(false),
});

export const aiAutomationPostSchema = z.object({
  generateWithAI: z.literal(true),
  aiTopic: z.string().trim().min(8).max(300),
  categorySlug: z.enum(ARTICLE_CATEGORY_SLUGS),
  targetKeyword: z.string().trim().min(2).max(80),
  tone: z
    .enum(["editorial", "analytical", "practical", "news-brief"])
    .optional()
    .default("editorial"),
  publish: z.boolean().optional().default(false),
});

export const automationRequestSchema = z.union([
  aiAutomationPostSchema,
  manualAutomationPostSchema,
]);

export type AutomationRequestPayload = z.infer<typeof automationRequestSchema>;
export type ManualAutomationPost = z.infer<typeof manualAutomationPostSchema>;
