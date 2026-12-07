import { siteConfig } from "../config";

const CONSENT_KEY = "aziz-analytics-consent";

export function hasAnalyticsConfig() {
  return Boolean(
    siteConfig.analytics.scriptUrl && siteConfig.analytics.websiteId,
  );
}

export function getAnalyticsConsent() {
  if (!siteConfig.analytics.consentRequired) {
    return "accepted";
  }

  try {
    return window.localStorage.getItem(CONSENT_KEY) || "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Analytics remains disabled when storage is unavailable.
  }
}

function isAnalyticsAllowed() {
  return hasAnalyticsConfig() && getAnalyticsConsent() === "accepted";
}

export function trackEvent(name, data = {}) {
  if (!isAnalyticsAllowed() || !window.umami?.track) {
    return;
  }

  window.umami.track(name, data);
}

export function trackPageView(path) {
  trackEvent("pageview", { path });
}
