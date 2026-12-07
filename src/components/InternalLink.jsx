import React from "react";
import { siteConfig } from "../config";

export function toAppPath(to) {
  const cleanPath = to === "/" ? "" : to.replace(/^\/+/, "");
  return `${siteConfig.basePath}${cleanPath}`;
}

export default function InternalLink({
  to,
  onNavigate,
  className = "",
  children,
  ...props
}) {
  const href = toAppPath(to);

  function handleClick(event) {
    if (
      !onNavigate ||
      event.defaultPrevented ||
      (event.button !== undefined && event.button !== 0) ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    onNavigate(to);
  }

  return (
    <a
      {...props}
      className={className}
      href={href}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
