import React from "react";
import { ArrowLeft, Home } from "lucide-react";
import { siteConfig } from "../config";
import InternalLink from "./InternalLink";
import Seo from "./Seo";

export default function NotFoundPage({ onNavigate }) {
  return (
    <div className="subpage-shell not-found-shell">
      <Seo
        title="Page Not Found | Azizul Hosen"
        description="The page you are looking for does not exist on Azizul Hosen's portfolio."
        path="/404"
      />
      <header className="topbar subpage-topbar">
        <InternalLink className="brand" to="/" onNavigate={onNavigate}>
          <span className="brand-mark">A.</span>
          <span>
            AZIZUL<span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </InternalLink>
      </header>

      <main className="not-found-page section-wrap">
        <div className="not-found-number" aria-hidden="true">
          404
        </div>
        <span className="contact-kicker">THE ROUTE DOESN&apos;T EXIST</span>
        <h1>Oops! Page Not Found</h1>
        <p>
          The page may have moved, or the link may be outdated. Let&apos;s get
          you back to the portfolio.
        </p>
        <InternalLink
          className="button button-primary"
          to="/"
          onNavigate={onNavigate}
        >
          <Home size={16} /> Back to Home
        </InternalLink>
        <InternalLink
          className="not-found-secondary"
          to="/"
          onNavigate={onNavigate}
        >
          <ArrowLeft size={15} /> {siteConfig.person.name}&apos;s portfolio
        </InternalLink>
      </main>
    </div>
  );
}
