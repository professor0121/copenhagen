import type { CollectionConfig } from "payload";

export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "name", "role"],
  },
  auth: true,
  fields: [
    {
      name: "name",
      type: "text",
      defaultValue: "Copenhagen Editor",
    },
    {
      name: "role",
      type: "select",
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Writer", value: "writer" },
      ],
    },
    {
      name: "authorTitle",
      type: "text",
      defaultValue: "Editorial & Research Desk",
    },
  ],
};
