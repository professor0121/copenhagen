export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export interface NavigationConfig {
  header: NavItem[];
  cta: NavItem;
  footerColumns: FooterColumn[];
  legalLinks: NavItem[];
}

export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface SiteConfigData {
  name: string;
  tagline: string;
  description: string;
  email: string;
  location: string;
  copyrightName: string;
  socialLinks: SocialLink[];
}

export interface HomeHeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
}

export interface HomeFeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface HomeCtaBanner {
  title: string;
  description: string;
  action: NavItem;
}

export interface HomePageContent {
  hero: HomeHeroContent;
  pillarsHeading: string;
  pillarsSubheading: string;
  pillars: HomeFeatureItem[];
  ctaBanner: HomeCtaBanner;
}

export interface PageSeoCopy {
  title: string;
  description: string;
  keywords?: string[];
}

export interface AboutValueItem {
  id: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface AboutPageContent {
  seo: PageSeoCopy;
  eyebrow: string;
  title: string;
  subtitle: string;
  storyHeading: string;
  storyParagraphs: string[];
  valuesHeading: string;
  values: AboutValueItem[];
  teamHeading: string;
  teamSubheading: string;
  team: TeamMember[];
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  tag: string;
  title: string;
  shortDescription: string;
  overview: string;
  timeline: string;
  idealFor: string;
  deliverables: string[];
  outcomes: string[];
  process: ServiceProcessStep[];
  seo: PageSeoCopy;
}

export interface ServicesCatalogContent {
  seo: PageSeoCopy;
  eyebrow: string;
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  priceLabel: string;
  billingNote: string;
  description: string;
  highlighted?: boolean;
  features: string[];
  cta: NavItem;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPageContent {
  seo: PageSeoCopy;
  eyebrow: string;
  title: string;
  subtitle: string;
  tiers: PricingTier[];
  faqHeading: string;
  faqSubheading: string;
}

export interface ContactDetailItem {
  label: string;
  value: string;
  href?: string;
}

export interface ContactPageContent {
  seo: PageSeoCopy;
  eyebrow: string;
  title: string;
  subtitle: string;
  formHeading: string;
  formSubheading: string;
  inquiryTypes: string[];
  detailsHeading: string;
  details: ContactDetailItem[];
  responseNote: string;
}

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDocumentContent {
  seo: PageSeoCopy;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
}

export interface LegalPagesContent {
  privacy: LegalDocumentContent;
  terms: LegalDocumentContent;
}
