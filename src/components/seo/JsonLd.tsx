interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders a Schema.org JSON-LD script block, escaping `<` to prevent HTML injection.
 */
export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}

