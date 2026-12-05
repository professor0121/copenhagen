import type { Metadata } from "next";
import { AutomationWriter } from "@/components/automation/AutomationWriter";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Editorial Automation & AI Writer",
    description:
      "Draft and publish structured SEO articles directly into Payload CMS and Cloudflare D1 via automated workflows or AI.",
    path: "/write",
    noIndex: true,
  });
}

export default function WriteAutomationPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Journal", href: "/blog" },
          { name: "Automation Writer", href: "/write" },
        ]}
        eyebrow="Editorial Automation"
        title="AI & Webhook Blog Composer"
        subtitle="Create structured, SEO-checked drafts in Payload CMS + Cloudflare D1 using Gemini/OpenAI or connect n8n, Make, and Zapier directly to POST /api/automation/posts."
      />

      <Section>
        <AutomationWriter />
      </Section>
    </>
  );
}
