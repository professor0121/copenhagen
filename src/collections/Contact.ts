import type { CollectionConfig } from "payload";

export const Contact: CollectionConfig = {
  slug: "contact-inquiries",
  dbName: "contact",
  labels: {
    singular: "Contact Inquiry",
    plural: "Contact Inquiries",
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "inquiryType", "status", "createdAt"],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
      index: true,
    },
    {
      name: "company",
      type: "text",
      defaultValue: "",
    },
    {
      name: "inquiryType",
      type: "text",
      required: true,
    },
    {
      name: "message",
      type: "textarea",
      required: true,
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "Reviewed", value: "reviewed" },
        { label: "Replied", value: "replied" },
        { label: "Archived", value: "archived" },
      ],
    },
  ],
};
