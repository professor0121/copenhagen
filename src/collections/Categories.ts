import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionConfig } from "payload";

function safeRevalidateCategories() {
  try {
    revalidateTag("payload:categories", { expire: 0 });
    revalidateTag("payload:posts", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");
  } catch {
    // Ignore when executed outside Next.js runtime (e.g. CLI migrations)
  }
}

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "isYMYL"],
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [() => safeRevalidateCategories()],
    afterDelete: [() => safeRevalidateCategories()],
  },
  fields: [
    {
      name: "name",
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
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "isYMYL",
      type: "checkbox",
      defaultValue: false,
      label: "YMYL Financial / Health Advisory Category",
    },
  ],
};
