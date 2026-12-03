export type AnalyticsEventParams = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let lastTrackedPath: string | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function getUtmParams(): AnalyticsEventParams {
  if (!isBrowser()) return {};
  const params = new URLSearchParams(window.location.search);
  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ] as const;

  const utm: AnalyticsEventParams = {};
  for (const key of utmKeys) {
    const value = params.get(key);
    if (value) {
      utm[key] = value;
    }
  }
  return utm;
}

export function trackPageView(url: string, title?: string): void {
  if (!isBrowser() || lastTrackedPath === url) return;
  lastTrackedPath = url;

  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const utm = getUtmParams();

  if (ga4Id && window.gtag) {
    window.gtag("config", ga4Id, {
      page_path: url,
      page_title: title ?? document.title,
      ...utm,
    });
  }

  if (gtmId && window.dataLayer) {
    window.dataLayer.push({
      event: "page_view",
      page_path: url,
      page_title: title ?? document.title,
      ...utm,
    });
  }

  if (metaPixelId && window.fbq) {
    window.fbq("track", "PageView");
  }
}

export function trackEvent(
  eventName: string,
  params: AnalyticsEventParams = {}
): void {
  if (!isBrowser()) return;

  if (window.gtag) {
    window.gtag("event", eventName, params);
  }

  if (window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }
}

export function trackCTAClick(label: string, location: string): void {
  trackEvent("cta_click", {
    cta_label: label,
    cta_location: location,
  });
}

export function trackFormSubmission(formName: string, success = true): void {
  trackEvent("form_submission", {
    form_name: formName,
    success,
  });
}

export function trackConversion(
  conversionName: string,
  value?: number,
  currency = "USD"
): void {
  trackEvent(conversionName, {
    value,
    currency,
  });

  if (isBrowser() && process.env.NEXT_PUBLIC_META_PIXEL_ID && window.fbq) {
    window.fbq("track", "Lead", value ? { value, currency } : undefined);
  }
}

