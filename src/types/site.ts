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

export interface HomeHeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface HomeFeatureItem {
  id: string;
  title: string;
  description: string;
  tag: string;
  icon: "layers" | "search" | "zap" | "database";
}

export interface HomeCtaBanner {
  title: string;
  description: string;
  action: NavItem;
}

export interface HomePageContent {
  heroSlides: HomeHeroSlide[];
  pillarsHeading: string;
  pillarsSubheading: string;
  pillars: HomeFeatureItem[];
  servicesCarouselHeading: string;
  servicesCarouselSubheading: string;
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
  icon: "shield" | "cpu" | "accessibility" | "compass";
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
  storyImage: string;
  storyImageAlt: string;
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
  icon: "code" | "smartphone" | "workflow" | "search" | "pen-tool" | "palette" | "gauge";
  image: string;
  imageAlt: string;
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
  studioImage: string;
  studioImageAlt: string;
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

export interface MetricItem {
  label: string;
  value: string;
  detail: string;
}

export interface StandardItem {
  id: string;
  icon: "layers" | "search" | "zap" | "shield";
  title: string;
  description: string;
}

export interface SharedSectionsContent {
  metricsStrip: MetricItem[];
  processSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    steps: ServiceProcessStep[];
  };
  standardsSection: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: StandardItem[];
  };
}

export interface PublicWorkItem {
  slug: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: string[];
  deliverables: string[];
  href: string;
}

export interface WorksCatalogContent {
  seo: PageSeoCopy;
  eyebrow: string;
  title: string;
  subtitle: string;
  works: PublicWorkItem[];
}
