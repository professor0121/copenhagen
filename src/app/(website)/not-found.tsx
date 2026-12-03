import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/common/Section";

export default function NotFound() {
  return (
    <Section className="py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
        404 — Page Not Found
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        The requested page could not be found.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base text-muted-foreground">
        Check the URL or return to the homepage to continue browsing.
      </p>
      <div className="mt-8 flex justify-center">
        <Button asChild>
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </Section>
  );
}

