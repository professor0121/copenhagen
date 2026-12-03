import Link from "next/link";
import { getNavigationContent } from "@/lib/content";
import { getSiteConfig } from "@/config/site";

export function Footer() {
  const site = getSiteConfig();
  const navigation = getNavigationContent();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto w-full max-w-[var(--container-max)] px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-lg font-semibold tracking-tight">{site.name}</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {site.description}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              <a
                href={`mailto:${site.email}`}
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                {site.email}
              </a>
              {" · "}
              <span>{site.location}</span>
            </p>
          </div>

          {navigation.footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {column.title}
              </h2>
              <ul className="mt-3 space-y-1">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <p>
              &copy; {currentYear} {site.copyrightName}. All rights reserved.
            </p>
            {navigation.legalLinks.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="inline-block py-1.5 transition-colors hover:text-foreground"
              >
                {legal.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            {site.socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1.5 transition-colors hover:text-foreground"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

