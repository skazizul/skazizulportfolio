import React, { useEffect, useState } from "react";
import { siteConfig } from "../config";
import {
  getAnalyticsConsent,
  hasAnalyticsConfig,
  setAnalyticsConsent,
  trackPageView,
} from "../lib/analytics";

export default function Analytics() {
  const [consent, setConsent] = useState(getAnalyticsConsent);

  useEffect(() => {
    if (
      !hasAnalyticsConfig() ||
      (siteConfig.analytics.consentRequired && consent !== "accepted")
    ) {
      return undefined;
    }

    const existingScript = document.querySelector(
      "script[data-aziz-umami]",
    );

    if (existingScript) {
      trackPageView(window.location.pathname);
      return undefined;
    }

    const script = document.createElement("script");
    script.defer = true;
    script.src = siteConfig.analytics.scriptUrl;
    script.dataset.websiteId = siteConfig.analytics.websiteId;
    script.dataset.autoTrack = "false";
    script.dataset.azizUmami = "true";
    script.addEventListener(
      "load",
      () => trackPageView(window.location.pathname),
      { once: true },
    );
    document.head.appendChild(script);

    return undefined;
  }, [consent]);

  if (
    !hasAnalyticsConfig() ||
    !siteConfig.analytics.consentRequired ||
    consent !== "unset"
  ) {
    return null;
  }

  function updateConsent(value) {
    setAnalyticsConsent(value);
    setConsent(value);
  }

  return (
    <aside className="consent-banner" aria-label="Analytics consent">
      <p>
        This site uses privacy-conscious, anonymous analytics to understand
        traffic and improve the portfolio.
      </p>
      <div className="consent-actions">
        <button type="button" onClick={() => updateConsent("accepted")}>
          Allow analytics
        </button>
        <button type="button" onClick={() => updateConsent("declined")}>
          Decline
        </button>
      </div>
    </aside>
  );
}
