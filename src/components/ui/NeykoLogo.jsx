import React, { useId } from "react";

/**
 * Official NEYKO N Brand Mark (Cyan -> Electric Blue -> Violet).
 * Preserves the exact geometric silhouette: sharp top ears, angled N stroke,
 * bottom-left bevel, and stylized eyes in the upper negative space.
 */
export default function NeykoLogo({ className = "w-6 h-6", title }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `neyko-brand-grad-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={gradId} x1="8%" y1="10%" x2="92%" y2="85%">
          <stop offset="0%" stopColor="#00D2FF" />
          <stop offset="50%" stopColor="#2E7BFF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>

      {/* Main N body with fox-ear corners and diagonal stroke */}
      <path
        d="M8 92 L8 8 L27 24 L15 24 L15 35 L85 76 L85 24 L73 24 L92 8 L92 92 L15 51 L15 86 Z"
        fill={`url(#${gradId})`}
      />

      {/* Left eye */}
      <path d="M29 35 L42 36 L45 41 L33 41 Z" fill={`url(#${gradId})`} />

      {/* Right eye */}
      <path d="M71 35 L58 36 L55 41 L67 41 Z" fill={`url(#${gradId})`} />
    </svg>
  );
}
