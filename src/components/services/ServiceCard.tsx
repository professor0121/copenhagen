import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { IconBadge } from "@/components/common/IconBadge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { ServiceItem } from "@/types/site";

interface ServiceCardProps {
  service: ServiceItem;
  deliverableLimit?: number;
  priority?: boolean;
}

export function ServiceCard({
  service,
  deliverableLimit = 2,
  priority = false,
}: ServiceCardProps) {
  return (
    <Card
      data-reveal
      className="group flex h-full flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
    >
      <div>
        <div className="relative aspect-video w-full overflow-hidden border-b border-border bg-muted">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            quality={75}
            sizes="(max-width: 768px) 88vw, (max-width: 1200px) 45vw, 32vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        <CardHeader>
          <div className="flex items-center justify-between gap-3">
            <IconBadge name={service.icon} />
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {service.timeline}
            </span>
          </div>

          <span className="mt-4 inline-block font-mono text-[11px] font-medium uppercase tracking-wider text-secondary">
            {service.tag}
          </span>
          <CardTitle className="mt-1 text-xl">{service.title}</CardTitle>
          <CardDescription className="mt-2">
            {service.shortDescription}
          </CardDescription>
        </CardHeader>
      </div>

      <CardContent className="space-y-5">
        <ul className="space-y-2 border-t border-border pt-4">
          {service.deliverables.slice(0, deliverableLimit).map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-foreground sm:text-sm"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-secondary"
        >
          <span>View Details</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </CardContent>
    </Card>
  );
}
