"use client";

import { useState, type FormEvent } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ARTICLE_CATEGORY_SLUGS } from "@/lib/validation/automation";
import { apiClient, type ApiError } from "@/services/api-client";
import { useWriterStore } from "@/store/writer-store";

interface AutomationCapabilitiesResponse {
  ok: boolean;
  categories: string[];
  capabilities: {
    automationAuthConfigured: boolean;
    payloadConfigured: boolean;
    d1BindingReady: boolean;
    aiConfigured: boolean;
  };
}

interface AutomationSubmitResponse {
  ok: boolean;
  mode: string;
  message: string;
  payloadId?: string | number;
  slug?: string;
}

function AutomationWriterInner() {
  const writer = useWriterStore();
  const [secret, setSecret] = useState("");
  const [mode, setMode] = useState<"ai" | "manual">("ai");
  const [formError, setFormError] = useState<string | null>(null);

  const statusQuery = useQuery<AutomationCapabilitiesResponse, ApiError>({
    queryKey: ["automation-status"],
    queryFn: async () => {
      const res = await apiClient.get<AutomationCapabilitiesResponse>(
        "/api/automation/posts"
      );
      return res.data;
    },
  });

  const submitMutation = useMutation<
    AutomationSubmitResponse,
    ApiError,
    Record<string, unknown>
  >({
    mutationFn: async (payload) => {
      const res = await apiClient.post<AutomationSubmitResponse>(
        "/api/automation/posts",
        payload,
        {
          headers: {
            "x-automation-secret": secret,
          },
        }
      );
      return res.data;
    },
  });

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);

    if (!secret.trim()) {
      setFormError("Enter your AUTOMATION_API_SECRET before submitting.");
      return;
    }

    if (mode === "ai") {
      if (writer.aiTopic.trim().length < 8 || writer.targetKeyword.trim().length < 2) {
        setFormError("Provide an AI topic (8+ chars) and a primary SEO keyword.");
        return;
      }

      submitMutation.mutate({
        generateWithAI: true,
        aiTopic: writer.aiTopic.trim(),
        categorySlug: writer.categorySlug,
        targetKeyword: writer.targetKeyword.trim(),
        tone: writer.tone,
        publish: writer.publishImmediately,
      });
      return;
    }

    const tags = writer.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (
      writer.title.trim().length < 10 ||
      writer.excerpt.trim().length < 30 ||
      writer.bodySection1Heading.trim().length < 3 ||
      writer.bodySection1Text.trim().length < 20 ||
      writer.bodySection2Heading.trim().length < 3 ||
      writer.bodySection2Text.trim().length < 20
    ) {
      setFormError(
        "Manual submission requires a title (10+ chars), excerpt (30+ chars), and two structured H2 sections (20+ chars each)."
      );
      return;
    }

    submitMutation.mutate({
      generateWithAI: false,
      title: writer.title.trim(),
      excerpt: writer.excerpt.trim(),
      categorySlug: writer.categorySlug,
      targetKeyword: writer.targetKeyword.trim() || undefined,
      tags: tags.length > 0 ? tags : ["Editorial"],
      sections: [
        {
          heading: writer.bodySection1Heading.trim(),
          paragraphs: writer.bodySection1Text
            .split("\n\n")
            .map((p) => p.trim())
            .filter(Boolean),
        },
        {
          heading: writer.bodySection2Heading.trim(),
          paragraphs: writer.bodySection2Text
            .split("\n\n")
            .map((p) => p.trim())
            .filter(Boolean),
        },
      ],
      publish: writer.publishImmediately,
    });
  }

  const caps = statusQuery.data?.capabilities;
  const seoScoreChecks = [
    {
      label: "Title 45–65 chars",
      ok: writer.title.length >= 45 && writer.title.length <= 65,
    },
    {
      label: "Meta excerpt 120–165 chars",
      ok: writer.excerpt.length >= 120 && writer.excerpt.length <= 165,
    },
    {
      label: "Target keyword set",
      ok: writer.targetKeyword.trim().length >= 3,
    },
    {
      label: "2+ H2 sections structured",
      ok:
        mode === "ai" ||
        (writer.bodySection1Heading.trim().length >= 3 &&
          writer.bodySection2Heading.trim().length >= 3),
    },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="secondary">Axios + TanStack Query + Zustand</Badge>
            <div className="flex gap-2">
              <Button
                type="button"
                size="sm"
                variant={mode === "ai" ? "default" : "outline"}
                onClick={() => setMode("ai")}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI Draft Mode
              </Button>
              <Button
                type="button"
                size="sm"
                variant={mode === "manual" ? "default" : "outline"}
                onClick={() => setMode("manual")}
              >
                Structured JSON Mode
              </Button>
            </div>
          </div>
          <CardTitle as="h2" className="mt-3 text-2xl">
            {mode === "ai"
              ? "Generate SEO-Checked Draft via AI"
              : "Publish Structured Article to Payload + D1"}
          </CardTitle>
          <CardDescription>
            Drafts are persisted via <code className="font-mono">POST /api/automation/posts</code>{" "}
            into Payload CMS + Cloudflare D1 and cached with Next.js ISR tags.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {formError ? (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-error/40 bg-background p-3.5 text-sm text-error"
            >
              {formError}
            </p>
          ) : null}

          {submitMutation.isError ? (
            <p
              role="alert"
              className="mb-5 rounded-lg border border-error/40 bg-background p-3.5 text-sm text-error"
            >
              {submitMutation.error.message}
            </p>
          ) : null}

          {submitMutation.isSuccess ? (
            <div
              role="status"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-border bg-background p-4 text-sm text-foreground"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium">{submitMutation.data.message}</p>
                {submitMutation.data.payloadId ? (
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    Payload Document ID: {submitMutation.data.payloadId} (
                    {submitMutation.data.mode})
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="automation-secret" className="mb-1.5">
                  Automation Secret *
                </Label>
                <Input
                  id="automation-secret"
                  type="password"
                  placeholder="Matches AUTOMATION_API_SECRET"
                  value={secret}
                  onChange={(e) => setSecret(e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="writer-category" className="mb-1.5">
                  Editorial Vertical *
                </Label>
                <select
                  id="writer-category"
                  value={writer.categorySlug}
                  onChange={(e) =>
                    writer.setField(
                      "categorySlug",
                      e.target.value as (typeof ARTICLE_CATEGORY_SLUGS)[number]
                    )
                  }
                  className="h-10 w-full rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {ARTICLE_CATEGORY_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {slug}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="writer-keyword" className="mb-1.5">
                  Primary SEO Target Keyword *
                </Label>
                <Input
                  id="writer-keyword"
                  placeholder="e.g. index funds vs direct stocks"
                  value={writer.targetKeyword}
                  onChange={(e) =>
                    writer.setField("targetKeyword", e.target.value)
                  }
                />
              </div>

              <div>
                <Label htmlFor="writer-tone" className="mb-1.5">
                  Editorial Tone
                </Label>
                <select
                  id="writer-tone"
                  value={writer.tone}
                  onChange={(e) =>
                    writer.setField(
                      "tone",
                      e.target.value as
                        | "editorial"
                        | "analytical"
                        | "practical"
                        | "news-brief"
                    )
                  }
                  className="h-10 w-full rounded-md border border-border bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="editorial">Editorial</option>
                  <option value="analytical">Analytical</option>
                  <option value="practical">Practical Guide</option>
                  <option value="news-brief">News Brief</option>
                </select>
              </div>
            </div>

            {mode === "ai" ? (
              <div>
                <Label htmlFor="writer-ai-topic" className="mb-1.5">
                  AI Topic Brief &amp; Angle *
                </Label>
                <Textarea
                  id="writer-ai-topic"
                  rows={4}
                  placeholder="Describe the exact reader question, comparison criteria, and primary focus..."
                  value={writer.aiTopic}
                  onChange={(e) => writer.setField("aiTopic", e.target.value)}
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="writer-title" className="mb-1.5">
                    SEO Headline *
                  </Label>
                  <Input
                    id="writer-title"
                    value={writer.title}
                    onChange={(e) => writer.setField("title", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="writer-excerpt" className="mb-1.5">
                    Meta Description / Excerpt *
                  </Label>
                  <Textarea
                    id="writer-excerpt"
                    rows={2}
                    value={writer.excerpt}
                    onChange={(e) => writer.setField("excerpt", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="writer-tags" className="mb-1.5">
                    Tags (comma-separated)
                  </Label>
                  <Input
                    id="writer-tags"
                    value={writer.tagsInput}
                    onChange={(e) =>
                      writer.setField("tagsInput", e.target.value)
                    }
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="writer-h2-1">Section 1 Heading *</Label>
                    <Input
                      id="writer-h2-1"
                      value={writer.bodySection1Heading}
                      onChange={(e) =>
                        writer.setField("bodySection1Heading", e.target.value)
                      }
                    />
                    <Textarea
                      rows={4}
                      aria-label="Section 1 body"
                      value={writer.bodySection1Text}
                      onChange={(e) =>
                        writer.setField("bodySection1Text", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="writer-h2-2">Section 2 Heading *</Label>
                    <Input
                      id="writer-h2-2"
                      value={writer.bodySection2Heading}
                      onChange={(e) =>
                        writer.setField("bodySection2Heading", e.target.value)
                      }
                    />
                    <Textarea
                      rows={4}
                      aria-label="Section 2 body"
                      value={writer.bodySection2Text}
                      onChange={(e) =>
                        writer.setField("bodySection2Text", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            <label className="flex items-center gap-2.5 text-sm text-foreground">
              <input
                type="checkbox"
                checked={writer.publishImmediately}
                onChange={(e) =>
                  writer.setField("publishImmediately", e.target.checked)
                }
                className="h-4 w-4 rounded border-border accent-primary"
              />
              <span>
                Publish immediately (leave unchecked to save as a Payload draft
                for human review in /admin)
              </span>
            </label>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={submitMutation.isPending}>
                {submitMutation.isPending ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    Processing...
                  </>
                ) : mode === "ai" ? (
                  "Generate & Save to Payload"
                ) : (
                  "Submit Article"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={writer.resetDraft}
              >
                Clear Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <aside className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle as="h2">Pipeline Status</CardTitle>
            <CardDescription>
              Live environment readiness from <code className="font-mono">/api/automation/posts</code>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              {
                label: "Automation Secret",
                ready: caps?.automationAuthConfigured,
              },
              { label: "Payload Secret", ready: caps?.payloadConfigured },
              {
                label: "Cloudflare D1 (blog_cloud_db)",
                ready: caps?.d1BindingReady,
              },
              { label: "AI Key (Gemini/OpenAI)", ready: caps?.aiConfigured },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-muted-foreground">{item.label}</span>
                <Badge variant={item.ready ? "default" : "outline"}>
                  {statusQuery.isLoading
                    ? "Checking"
                    : item.ready
                      ? "Ready"
                      : "Unset"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">SEO Guardrails</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5 text-sm">
            {seoScoreChecks.map((check) => (
              <div
                key={check.label}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-muted-foreground">{check.label}</span>
                <span className="font-mono text-xs font-semibold text-foreground">
                  {check.ok ? "PASS" : "CHECK"}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

export function AutomationWriter() {
  return (
    <QueryProvider>
      <AutomationWriterInner />
    </QueryProvider>
  );
}
