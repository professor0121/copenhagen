import { Info } from "lucide-react";

interface EditorialDisclaimerProps {
  categoryName?: string;
}

/**
 * YMYL E-E-A-T disclosure rendered on financial and investing articles.
 */
export function EditorialDisclaimer({
  categoryName,
}: EditorialDisclaimerProps) {
  return (
    <aside
      aria-label="Editorial disclaimer"
      className="mb-8 flex items-start gap-3 rounded-xl border border-border bg-background p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm"
    >
      <Info
        className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
        aria-hidden="true"
      />
      <p>
        <strong className="font-semibold text-foreground">
          Educational Disclosure:
        </strong>{" "}
        This {categoryName ? `${categoryName} ` : ""}article is published for
        informational and educational purposes only and does not constitute
        personalized financial, investment, tax, or legal advice. Always verify
        figures with official disclosures and consult a licensed advisor before
        making financial decisions.
      </p>
    </aside>
  );
}
