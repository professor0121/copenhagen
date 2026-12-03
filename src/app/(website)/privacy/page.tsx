import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/common/LegalDocumentView";
import { getLegalPagesContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  const { privacy } = getLegalPagesContent();
  return buildPageMetadata({
    title: privacy.seo.title,
    description: privacy.seo.description,
    path: "/privacy",
  });
}

export default function PrivacyPage() {
  const { privacy } = getLegalPagesContent();
  return <LegalDocumentView document={privacy} path="/privacy" />;
}

