import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionConfig } from "payload";

function safeRevalidatePosts(slug?: string | null) {
  try {
    revalidateTag("payload:posts", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    if (slug) {
      revalidatePath(`/blog/${slug}`);
    }
    revalidatePath("/sitemap.xml");
    revalidatePath("/feed.xml");
  } catch {
    // Ignore when executed outside Next.js runtime (e.g. CLI migrations)
  }
}

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt", "_status"],
  },
  versions: {
    drafts: true,
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        _status: {
          equals: "published",
        },
      };
    },
  },
  hooks: {
    afterChange: [
      ({ doc }) => {
        if (doc?._status === "published") {
          safeRevalidatePosts(typeof doc.slug === "string" ? doc.slug : null);
        }
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidatePosts(typeof doc?.slug === "string" ? doc.slug : null);
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
    },
    {
      name: "category",
      type: "relationship",
      relationTo: "categories",
      required: true,
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "fallbackImagePath",
      type: "text",
      defaultValue: "/images/hero-studio.jpg",
      admin: {
        description:
          "Public image path (e.g. /images/markets-finance.jpg) used when no media upload is attached.",
      },
    },
    {
      name: "imageAlt",
      type: "text",
    },
    {
      name: "authorName",
      type: "text",
      defaultValue: "Copenhagen Editorial Desk",
      required: true,
    },
    {
      name: "authorRole",
      type: "text",
      defaultValue: "Research & Markets Team",
      required: true,
    },
    {
      name: "publishedAt",
      type: "text",
      defaultValue: () => new Date().toISOString().slice(0, 10),
      required: true,
    },
    {
      name: "updatedAtDate",
      type: "text",
      label: "Editorial Updated Date (YYYY-MM-DD)",
    },
    {
      name: "readingTimeMinutes",
      type: "number",
      defaultValue: 5,
      min: 1,
      max: 45,
      required: true,
    },
    {
      name: "tags",
      type: "array",
      fields: [
        {
          name: "tag",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "isYMYL",
      type: "checkbox",
      defaultValue: false,
      label: "Show YMYL Editorial Disclaimer",
    },
    {
      name: "targetKeyword",
      type: "text",
    },
    {
      name: "seoTitle",
      type: "text",
    },
    {
      name: "seoDescription",
      type: "textarea",
    },
    {
      name: "sections",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "heading",
          type: "text",
          required: true,
        },
        {
          name: "paragraphs",
          type: "array",
          required: true,
          minRows: 1,
          fields: [
            {
              name: "text",
              type: "textarea",
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: "body",
      type: "richText",
      admin: {
        description: "Optional Lexical rich-text notes or extended commentary.",
      },
    },
  ],
};
