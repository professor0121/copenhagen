import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionConfig } from "payload";

function safeRevalidateWorks() {
  try {
    revalidateTag("payload:works", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/sitemap.xml");
  } catch {
    // Ignore when executed outside Next.js runtime
  }
}

export const PublicWorks: CollectionConfig = {
  slug: "public-works",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "year"],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => safeRevalidateWorks()],
    afterDelete: [() => safeRevalidateWorks()],
  },
  fields: [
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "category",
      type: "text",
      required: true,
    },
    {
      name: "year",
      type: "text",
      required: true,
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "summary",
      type: "textarea",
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
      defaultValue: "/images/service-architecture.jpg",
    },
    {
      name: "imageAlt",
      type: "text",
    },
    {
      name: "metrics",
      type: "array",
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "deliverables",
      type: "array",
      fields: [
        {
          name: "item",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "href",
      type: "text",
      required: true,
      defaultValue: "/contact",
    },
  ],
};
