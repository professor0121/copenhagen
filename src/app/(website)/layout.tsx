import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AppProviders } from "@/components/providers/AppProviders";
import { JsonLd } from "@/components/seo/JsonLd";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { getSeoConfig } from "@/config/seo";
import { THEME_STORAGE_KEY } from "@/lib/constants";
import { buildWebSiteSchema } from "@/lib/seo/structured-data";
import "../globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "optional",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "optional",
});

export function generateMetadata(): Metadata {
  const seo = getSeoConfig();

  return {
    metadataBase: new URL(seo.siteUrl),
    title: {
      default: seo.defaultTitle,
      template: seo.titleTemplate,
    },
    description: seo.defaultDescription,
    keywords: seo.keywords,
    ...(seo.gscVerification
      ? {
          verification: {
            google: seo.gscVerification,
          },
        }
      : {}),
  };
}

const themeInitScript = `
(function() {
  try {
    var key = '${THEME_STORAGE_KEY}';
    var stored = localStorage.getItem(key);
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var resolved = stored === 'dark' || (stored !== 'light' && prefersDark) ? 'dark' : 'light';
    var root = document.documentElement;
    if (resolved === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    root.dataset.theme = resolved;
  } catch (e) {}
})();
`;

const hasAnalyticsEnabled = Boolean(
  process.env.NEXT_PUBLIC_GA4_ID ||
    process.env.NEXT_PUBLIC_GTM_ID ||
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT
);

export default function WebsiteRootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <OrganizationSchema />
        <JsonLd data={buildWebSiteSchema()} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground antialiased"
      >
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AppProviders>
        {hasAnalyticsEnabled ? (
          <Suspense fallback={null}>
            <AnalyticsScripts />
          </Suspense>
        ) : null}
      </body>
    </html>
  );
}
