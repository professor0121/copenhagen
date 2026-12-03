"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { CheckCircle2, Loader2 } from "lucide-react";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAnalytics } from "@/hooks/use-analytics";
import { apiClient, type ApiError } from "@/services/api-client";
import {
  contactFormSchema,
  type ContactApiResponse,
  type ContactFormValues,
} from "@/lib/validation/contact";

interface ContactFormProps {
  heading: string;
  subheading: string;
  inquiryTypes: string[];
  initialPlan?: string;
}

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

function ContactFormInner({
  heading,
  subheading,
  inquiryTypes,
  initialPlan,
}: ContactFormProps) {
  const { trackFormSubmission, trackConversion } = useAnalytics();
  const searchParams = useSearchParams();
  const resolvedPlan = initialPlan ?? searchParams.get("plan") ?? undefined;

  const [values, setValues] = useState<ContactFormValues>({
    name: "",
    email: "",
    company: "",
    inquiryType: inquiryTypes[0] ?? "General Consultation",
    message: resolvedPlan
      ? `Interested in the ${resolvedPlan} engagement scope.`
      : "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverSuccess, setServerSuccess] = useState<string | null>(null);

  const mutation = useMutation<ContactApiResponse, ApiError, ContactFormValues>({
    mutationFn: async (payload) => {
      const response = await apiClient.post<ContactApiResponse>(
        "/api/contact",
        payload
      );
      return response.data;
    },
    onSuccess: (data) => {
      trackFormSubmission("contact_inquiry", true);
      trackConversion("contact_lead");
      setServerSuccess(data.message);
      setFieldErrors({});
      setValues({
        name: "",
        email: "",
        company: "",
        inquiryType: inquiryTypes[0] ?? "General Consultation",
        message: "",
      });
    },
    onError: () => {
      trackFormSubmission("contact_inquiry", false);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerSuccess(null);

    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues | undefined;
        if (key && !errors[key]) {
          errors[key] = issue.message;
        }
      }
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    mutation.mutate(parsed.data);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle as="h2" className="text-2xl">
          {heading}
        </CardTitle>
        <CardDescription>{subheading}</CardDescription>
      </CardHeader>
      <CardContent>
        {serverSuccess ? (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-lg border border-border bg-background p-4 text-sm text-foreground"
          >
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-success"
              aria-hidden="true"
            />
            <p>{serverSuccess}</p>
          </div>
        ) : null}

        {mutation.isError ? (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-error/40 bg-background p-4 text-sm text-error"
          >
            {mutation.error.message}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={values.name}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, name: e.target.value }))
                }
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {fieldErrors.name ? (
                <p id="contact-name-error" className="mt-1.5 text-xs text-error">
                  {fieldErrors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Work Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={values.email}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, email: e.target.value }))
                }
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              {fieldErrors.email ? (
                <p id="contact-email-error" className="mt-1.5 text-xs text-error">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-company"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Company
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                value={values.company}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, company: e.target.value }))
                }
                className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Inquiry Topic *
              </label>
              <select
                id="contact-topic"
                name="inquiryType"
                value={values.inquiryType}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, inquiryType: e.target.value }))
                }
                className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {inquiryTypes.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Project Details *
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, message: e.target.value }))
              }
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? "contact-message-error" : undefined
              }
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {fieldErrors.message ? (
              <p id="contact-message-error" className="mt-1.5 text-xs text-error">
                {fieldErrors.message}
              </p>
            ) : null}
          </div>

          <Button type="submit" size="lg" disabled={mutation.isPending}>
            {mutation.isPending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              "Submit Inquiry"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export function ContactForm(props: ContactFormProps) {
  return (
    <QueryProvider>
      <Suspense fallback={null}>
        <ContactFormInner {...props} />
      </Suspense>
    </QueryProvider>
  );
}

