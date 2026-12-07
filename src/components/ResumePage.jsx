import React from "react";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { siteConfig } from "../config";
import { trackEvent } from "../lib/analytics";
import ExternalAnchor from "./ExternalAnchor";
import InternalLink from "./InternalLink";
import Seo from "./Seo";

export default function ResumePage({ onNavigate }) {
  function trackResumeDownload() {
    trackEvent("cv_download", { location: "resume_preview" });
  }

  return (
    <div className="subpage-shell">
      <Seo
        title="Resume Preview | Azizul Hosen"
        description="Preview and download the resume of Azizul Hosen, a Java Backend Developer focused on Spring Boot and REST APIs."
        path="/resume"
      />
      <header className="topbar subpage-topbar">
        <InternalLink className="brand" to="/" onNavigate={onNavigate}>
          <span className="brand-mark">A.</span>
          <span>
            AZIZUL<span className="brand-muted"> / PORTFOLIO</span>
          </span>
        </InternalLink>
        <InternalLink
          className="subpage-back"
          to="/"
          onNavigate={onNavigate}
        >
          <ArrowLeft size={15} /> Back to portfolio
        </InternalLink>
      </header>

      <main className="resume-page section-wrap">
        <div className="section-label">
          <span>06 / RESUME</span>
          <span className="label-line" />
        </div>
        <div className="resume-heading">
          <div>
            <h1>
              Resume <span>preview.</span>
            </h1>
            <p>
              A current overview of my Java, Spring Boot and backend
              engineering journey.
            </p>
          </div>
          <div className="resume-actions">
            <a
              className="button button-primary"
              href={siteConfig.cvPath}
              download="Azizul_Hosen_CV.pdf"
              onClick={trackResumeDownload}
            >
              <Download size={16} /> Download CV
            </a>
            <ExternalAnchor
              className="button button-ghost"
              href={siteConfig.cvPath}
              onClick={() =>
                trackEvent("cv_open", { location: "resume_preview" })
              }
            >
              <ExternalLink size={16} /> Open in new tab
            </ExternalAnchor>
          </div>
        </div>

        <div className="resume-frame">
          <iframe
            title="Azizul Hosen resume preview"
            src={siteConfig.cvPath}
            loading="lazy"
          />
        </div>
        <p className="resume-fallback">
          If the preview does not load in your browser, use{" "}
          <ExternalAnchor href={siteConfig.cvPath}>
            this direct PDF link
          </ExternalAnchor>
          .
        </p>
      </main>

      <footer className="footer subpage-footer">
        <span>© {new Date().getFullYear()} Azizul Hosen</span>
        <InternalLink to="/" onNavigate={onNavigate}>
          Back to portfolio
        </InternalLink>
      </footer>
    </div>
  );
}
