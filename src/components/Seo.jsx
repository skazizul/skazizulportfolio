import { useEffect } from "react";
import { siteConfig } from "../config";

function ensureMeta(attribute, value) {
  const selector = `meta[${attribute}="${value}"]`;
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }

  return element;
}

function setMeta(attribute, key, content) {
  ensureMeta(attribute, key).setAttribute("content", content);
}

export default function Seo({
  title = siteConfig.seo.defaultTitle,
  description = siteConfig.seo.defaultDescription,
  path = "/",
}) {
  useEffect(() => {
    const canonicalUrl = new URL(path, `${siteConfig.websiteDomain}/`).toString();
    const imageUrl = new URL("favicon.svg", `${siteConfig.websiteDomain}/`).toString();

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "keywords", siteConfig.seo.keywords);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:image:alt", "AZ developer portfolio favicon");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:url", canonicalUrl);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    let structuredData = document.head.querySelector(
      'script[data-person-jsonld="true"]',
    );
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.type = "application/ld+json";
      structuredData.dataset.personJsonld = "true";
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      name: siteConfig.person.name,
      jobTitle: siteConfig.person.jobTitle,
      description,
      url: siteConfig.websiteDomain,
      sameAs: [siteConfig.links.github, siteConfig.links.linkedin],
      knowsAbout: ["Java", "Spring Boot", "REST APIs", "MySQL", "React"],
    });
  }, [description, path, title]);

  return null;
}
