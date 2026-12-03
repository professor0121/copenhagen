import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/common/LegalDocumentView";
import { getLegalPagesContent } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo/metadata";

export function generateMetadata(): Metadata {
  const { terms } = getLegalPagesContent();
  return buildPageMetadata({
    title: terms.seo.title,
    description: terms.seo.description,
    path: "/terms",
  });
}

export default function TermsPage() {
  const { terms } = getLegalPagesContent();
  return <LegalDocumentView document={terms} path="/terms" />;
}

