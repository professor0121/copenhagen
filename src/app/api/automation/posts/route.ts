import { timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getBlogCategoryBySlug } from "@/lib/content";
import { getPayloadClient, isD1BindingReady } from "@/lib/payload/client";
import {
  ARTICLE_CATEGORY_SLUGS,
  automationRequestSchema,
  manualAutomationPostSchema,
  type ManualAutomationPost,
} from "@/lib/validation/automation";

const CATEGORY_DEFAULT_IMAGES: Record<
  (typeof ARTICLE_CATEGORY_SLUGS)[number],
  string
> = {
  "share-market": "/images/markets-finance.jpg",
  "technology-ai": "/images/hero-studio.jpg",
  "global-news": "/images/global-news.jpg",
  "personal-finance": "/images/markets-finance.jpg",
  business: "/images/service-architecture.jpg",
  lifestyle: "/images/lifestyle-focus.jpg",
};

function verifyAutomationSecret(
  provided: string | null,
  expected: string
): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90);
}

const aiDraftShapeSchema = z.object({
  title: z.string().min(10).max(120),
  excerpt: z.string().min(30).max(260),
  tags: z.array(z.string().min(2)).min(2).max(6),
  readingTimeMinutes: z.number().int().min(2).max(20),
  sections: z
    .array(
      z.object({
        heading: z.string().min(3).max(120),
        paragraphs: z.array(z.string().min(25)).min(1).max(4),
      })
    )
    .min(2)
    .max(6),
});

async function generateDraftWithAI(params: {
  topic: string;
  categorySlug: (typeof ARTICLE_CATEGORY_SLUGS)[number];
  targetKeyword: string;
  tone: string;
}): Promise<ManualAutomationPost> {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (!geminiKey && !openaiKey) {
    throw new Error(
      "AI generation requires GEMINI_API_KEY or OPENAI_API_KEY in .env.local."
    );
  }

  const prompt = `You are a senior editor at Copenhagen Media writing a ${params.tone}, people-first, SEO-focused article.
Category: ${params.categorySlug}
Topic: ${params.topic}
Primary Target Keyword: ${params.targetKeyword}

Rules:
- Never fabricate statistics, search volume, or financial performance claims.
- Use clear, authoritative prose with practical reader value.
- Return ONLY valid JSON matching this exact structure:
{
  "title": "50-65 char SEO headline containing or closely matching target keyword",
  "excerpt": "135-160 char meta description summarizing reader value",
  "tags": ["Tag1", "Tag2", "Tag3"],
  "readingTimeMinutes": 5,
  "sections": [
    { "heading": "Clear H2 Heading 1", "paragraphs": ["Paragraph 1...", "Paragraph 2..."] },
    { "heading": "Clear H2 Heading 2", "paragraphs": ["Paragraph 1...", "Paragraph 2..."] },
    { "heading": "Clear H2 Heading 3", "paragraphs": ["Paragraph 1..."] }
  ]
}`;

  let rawText = "";

  if (geminiKey) {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        geminiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.4,
          },
        }),
      }
    );

    if (!res.ok) {
      throw new Error(`Gemini API request failed with status ${res.status}`);
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    rawText = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  } else if (openaiKey) {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        temperature: 0.4,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!res.ok) {
      throw new Error(`OpenAI API request failed with status ${res.status}`);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    rawText = data.choices?.[0]?.message?.content ?? "";
  }

  const parsedJson = aiDraftShapeSchema.parse(JSON.parse(rawText));
  const category = getBlogCategoryBySlug(params.categorySlug);

  return manualAutomationPostSchema.parse({
    generateWithAI: false,
    title: parsedJson.title,
    slug: slugify(parsedJson.title),
    excerpt: parsedJson.excerpt,
    categorySlug: params.categorySlug,
    targetKeyword: params.targetKeyword,
    tags: parsedJson.tags,
    readingTimeMinutes: parsedJson.readingTimeMinutes,
    isYMYL: Boolean(category?.isYMYL),
    fallbackImagePath: CATEGORY_DEFAULT_IMAGES[params.categorySlug],
    imageAlt: `${parsedJson.title} editorial cover`,
    sections: parsedJson.sections,
  });
}

export async function GET() {
  const d1Ready = await isD1BindingReady();

  return NextResponse.json({
    ok: true,
    endpoint: "/api/automation/posts",
    categories: ARTICLE_CATEGORY_SLUGS,
    capabilities: {
      automationAuthConfigured: Boolean(
        process.env.AUTOMATION_API_SECRET?.trim()
      ),
      payloadConfigured: Boolean(process.env.PAYLOAD_SECRET?.trim()),
      d1BindingReady: d1Ready,
      aiConfigured: Boolean(
        process.env.GEMINI_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim()
      ),
    },
  });
}

export async function POST(request: Request) {
  const configuredSecret = process.env.AUTOMATION_API_SECRET?.trim() ?? "";
  if (!configuredSecret) {
    return NextResponse.json(
      {
        ok: false,
        message:
          "AUTOMATION_API_SECRET is not configured in .env.local. Set it before calling the automation endpoint.",
      },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("authorization");
  const bearer = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;
  const headerSecret =
    request.headers.get("x-automation-secret")?.trim() ?? bearer;

  if (!verifyAutomationSecret(headerSecret, configuredSecret)) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized automation request." },
      { status: 401 }
    );
  }

  try {
    const rawBody: unknown = await request.json();
    const parsed = automationRequestSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: parsed.error.issues[0]?.message ?? "Invalid payload.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const postData: ManualAutomationPost = parsed.data.generateWithAI
      ? await generateDraftWithAI({
          topic: parsed.data.aiTopic,
          categorySlug: parsed.data.categorySlug,
          targetKeyword: parsed.data.targetKeyword,
          tone: parsed.data.tone,
        })
      : parsed.data;

    const finalSlug = postData.slug || slugify(postData.title);
    const today = new Date().toISOString().slice(0, 10);
    const categoryMeta = getBlogCategoryBySlug(postData.categorySlug);
    const isYMYL = postData.isYMYL ?? Boolean(categoryMeta?.isYMYL);
    const fallbackImage =
      postData.fallbackImagePath ||
      CATEGORY_DEFAULT_IMAGES[postData.categorySlug];

    const payload = await getPayloadClient();
    if (!payload) {
      return NextResponse.json({
        ok: true,
        mode: "validated-preview",
        message:
          "Article validated (and AI-drafted if requested). Configure your Cloudflare D1 binding (`blog_cloud_db` -> `blog-cloud-db`) in wrangler.jsonc and apply migrations to persist into Payload CMS.",
        post: {
          ...postData,
          slug: finalSlug,
          publishedAt: today,
          isYMYL,
          image: fallbackImage,
        },
      });
    }

    const existingCategory = await payload.find({
      collection: "categories",
      where: { slug: { equals: postData.categorySlug } },
      limit: 1,
    });

    const categoryDoc =
      existingCategory.docs[0] ??
      (await payload.create({
        collection: "categories",
        data: {
          name: categoryMeta?.name ?? postData.categorySlug,
          slug: postData.categorySlug,
          description:
            categoryMeta?.description ??
            `${postData.categorySlug} editorial desk.`,
          isYMYL: Boolean(categoryMeta?.isYMYL),
        },
      }));

    const postPayload = {
      title: postData.title,
      slug: finalSlug,
      excerpt: postData.excerpt,
      category: categoryDoc.id,
      fallbackImagePath: fallbackImage,
      imageAlt: postData.imageAlt || `${postData.title} editorial cover`,
      authorName: "Copenhagen Editorial Desk",
      authorRole: "Research & Markets Team",
      publishedAt: today,
      updatedAtDate: today,
      readingTimeMinutes: postData.readingTimeMinutes,
      tags: postData.tags.map((tag) => ({ tag })),
      isYMYL,
      targetKeyword: postData.targetKeyword ?? postData.tags[0] ?? "",
      seoTitle: postData.title,
      seoDescription: postData.excerpt,
      sections: postData.sections.map((sec) => ({
        heading: sec.heading,
        paragraphs: sec.paragraphs.map((text) => ({ text })),
      })),
      _status: parsed.data.publish ? ("published" as const) : ("draft" as const),
    };

    const existingPost = await payload.find({
      collection: "posts",
      where: { slug: { equals: finalSlug } },
      limit: 1,
    });

    const saved = existingPost.docs[0]
      ? await payload.update({
          collection: "posts",
          id: existingPost.docs[0].id,
          data: postPayload,
        })
      : await payload.create({
          collection: "posts",
          data: postPayload,
        });

    if (parsed.data.publish) {
      revalidateTag("payload:posts", { expire: 0 });
      revalidateTag("payload:categories", { expire: 0 });
      revalidatePath("/");
      revalidatePath("/blog");
      revalidatePath(`/blog/${finalSlug}`);
      revalidatePath(`/blog/category/${postData.categorySlug}`);
      revalidatePath("/sitemap.xml");
      revalidatePath("/feed.xml");
    }

    return NextResponse.json({
      ok: true,
      mode: parsed.data.publish ? "payload-published" : "payload-draft",
      payloadId: saved.id,
      slug: finalSlug,
      message: parsed.data.publish
        ? "Article published to Payload CMS (Cloudflare D1) and Next.js cache revalidated."
        : "Draft saved to Payload Admin (/admin) in Cloudflare D1 for editorial review.",
      post: {
        ...postData,
        slug: finalSlug,
        publishedAt: today,
        isYMYL,
        image: fallbackImage,
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Automation request failed.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
