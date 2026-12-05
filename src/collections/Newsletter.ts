import type { CollectionConfig } from "payload";

export const Newsletter: CollectionConfig = {
  slug: "newsletter-subscribers",
  dbName: "newsletter",
  labels: {
    singular: "Newsletter Subscriber",
    plural: "Newsletter Subscribers",
  },
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "topic", "status", "createdAt"],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
      index: true,
    },
    {
      name: "topic",
      type: "text",
      defaultValue: "all",
    },
    {
      name: "status",
      type: "select",
      defaultValue: "active",
      options: [
        { label: "Active", value: "active" },
        { label: "Unsubscribed", value: "unsubscribed" },
      ],
    },
  ],
};
