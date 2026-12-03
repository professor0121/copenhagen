import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-16 md:py-24", className)}
    >
      <div className="mx-auto w-full max-w-[var(--container-max)] px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}

