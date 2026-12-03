export interface SeoDefaults {
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
  locale: string;
  twitterHandle?: string;
  ogImagePath: string;
}

export interface PageSeoInput {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  ogImage?: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

