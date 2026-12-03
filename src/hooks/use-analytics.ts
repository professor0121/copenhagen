"use client";

import { useCallback } from "react";
import {
  trackConversion,
  trackCTAClick,
  trackEvent,
  trackFormSubmission,
  trackPageView,
  type AnalyticsEventParams,
} from "@/lib/analytics/tracker";

export function useAnalytics() {
  return {
    trackPageView: useCallback(
      (url: string, title?: string) => trackPageView(url, title),
      []
    ),
    trackEvent: useCallback(
      (name: string, params?: AnalyticsEventParams) => trackEvent(name, params),
      []
    ),
    trackCTAClick: useCallback(
      (label: string, location: string) => trackCTAClick(label, location),
      []
    ),
    trackFormSubmission: useCallback(
      (formName: string, success?: boolean) =>
        trackFormSubmission(formName, success),
      []
    ),
    trackConversion: useCallback(
      (name: string, value?: number, currency?: string) =>
        trackConversion(name, value, currency),
      []
    ),
  };
}

