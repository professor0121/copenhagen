import { CheckCircle2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface AffiliatePick {
  name: string;
  badge: string;
  bestFor: string;
  summary: string;
  pros: string[];
  ctaLabel: string;
  ctaUrl: string;
}

interface AffiliateComparisonCardProps {
  heading?: string;
  disclosure?: string;
  picks: AffiliatePick[];
}

/**
 * High-intent commercial comparison block inspired by Wirecutter,
 * built with shadcn/ui primitives and `rel="sponsored noopener noreferrer"`.
 */
export function AffiliateComparisonCard({
  heading = "Tested Recommendations & Tools",
  disclosure = "Partner disclosure: Some outbound links below use sponsored tracking; recommendations are evaluated independently.",
  picks,
}: AffiliateComparisonCardProps) {
  if (picks.length === 0) return null;

  return (
    <section
      aria-label={heading}
      className="my-8 rounded-2xl border border-border bg-surface p-6"
    >
      <div className="mb-5">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">
          Recommended Stack
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">
          {heading}
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{disclosure}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {picks.map((pick) => (
          <Card key={pick.name} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="accent">{pick.badge}</Badge>
                <span className="font-mono text-xs text-muted-foreground">
                  {pick.bestFor}
                </span>
              </div>
              <CardTitle className="mt-3 text-lg">{pick.name}</CardTitle>
              <CardDescription className="mt-1">{pick.summary}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-1.5 text-xs text-foreground">
                {pick.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
              <Button asChild size="sm" variant="outline" className="w-full">
                <a
                  href={pick.ctaUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                >
                  <span>{pick.ctaLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
