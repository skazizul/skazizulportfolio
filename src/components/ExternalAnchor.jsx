import React from "react";

export default function ExternalAnchor({ href, className = "", children, ...props }) {
  return (
    <a
      {...props}
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
