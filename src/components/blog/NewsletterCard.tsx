"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/use-analytics";
import { apiClient } from "@/services/api-client";
import {
  newsletterSchema,
  type NewsletterApiResponse,
} from "@/lib/validation/newsletter";

interface NewsletterCardProps {
  topic?: string;
  heading?: string;
  description?: string;
}

export function NewsletterCard({
  topic = "all",
  heading = "Weekly Editorial Dispatch",
  description = "Get practical briefings across markets, AI & technology, global macro trends, and personal finance—zero spam.",
}: NewsletterCardProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { trackConversion } = useAnalytics();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const parsed = newsletterSchema.safeParse({ email, topic });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiClient.post<NewsletterApiResponse>(
        "/api/newsletter",
        parsed.data
      );
      setSuccess(response.data.message);
      setEmail("");
      trackConversion("newsletter_signup");
    } catch {
      setError("Unable to subscribe right now. Please try again shortly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-secondary">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Newsletter</span>
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            {heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full max-w-md space-y-2"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "newsletter-error" : undefined}
              className="h-11 flex-1 rounded-md border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 shrink-0"
            >
              {isSubmitting ? "Subscribing..." : "Subscribe"}
            </Button>
          </div>

          {error ? (
            <p id="newsletter-error" role="alert" className="text-xs text-error">
              {error}
            </p>
          ) : null}

          {success ? (
            <p
              role="status"
              className="flex items-center gap-1.5 text-xs text-success"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{success}</span>
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
