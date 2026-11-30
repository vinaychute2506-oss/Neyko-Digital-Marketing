import React from "react";

/**
 * Bespoke conceptual SVG visual compositions for NEYKO's Selected Work.
 * Strictly conceptual creative direction — not live client deliverables or performance metrics.
 */
export default function ProjectVisualDirection({ projectId, conceptTitle, compact = false }) {
  const boxSize = compact ? "w-24 h-20 sm:w-28 sm:h-24" : "w-36 h-28 sm:w-44 sm:h-36";

  if (projectId === "cremevora") {
    return (
      <div
        className={`${boxSize} rounded-2xl border border-[#7C2D42]/15 bg-gradient-to-br from-[#FFF8FA] via-[#FDF0F3] to-[#F5DCE3] flex items-center justify-center shrink-0 overflow-hidden shadow-xs`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 96" className="w-full h-full" fill="none">
          <rect x="14" y="12" width="92" height="72" rx="14" stroke="#7C2D42" strokeOpacity="0.18" strokeWidth="1" />
          <path d="M36 74 V44 C36 28 84 28 84 44 V74 Z" fill="#7C2D42" fillOpacity="0.08" stroke="#7C2D42" strokeOpacity="0.45" strokeWidth="1.25" />
          <rect x="44" y="50" width="32" height="20" rx="4" fill="#7C2D42" fillOpacity="0.88" />
          <path d="M60 44 C56 38 49 38 49 43 C49 47 56 49 60 49 C64 49 71 47 71 43 C71 38 64 38 60 44 Z" stroke="#7C2D42" strokeWidth="1.4" fill="#FFF8FA" />
          <line x1="60" y1="50" x2="60" y2="70" stroke="#FDF4F6" strokeWidth="1.4" />
          <line x1="44" y1="60" x2="76" y2="60" stroke="#FDF4F6" strokeWidth="1.4" />
          <circle cx="90" cy="24" r="4" fill="#7C2D42" fillOpacity="0.25" />
        </svg>
      </div>
    );
  }

  if (projectId === "waak") {
    return (
      <div
        className={`${boxSize} rounded-2xl border border-[#4338CA]/15 bg-gradient-to-br from-[#F7F6FF] via-[#EEECFE] to-[#E2DFFD] flex items-center justify-center shrink-0 overflow-hidden shadow-xs`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 96" className="w-full h-full" fill="none">
          <path d="M26 82 V44 C26 22 94 22 94 44 V82" stroke="#4338CA" strokeOpacity="0.35" strokeWidth="1.25" />
          <path d="M38 82 V48 C38 30 82 30 82 48 V82" fill="#4338CA" fillOpacity="0.09" stroke="#4338CA" strokeOpacity="0.6" strokeWidth="1.25" />
          <path d="M60 28 L76 48 L60 68 L44 48 Z" fill="#4338CA" fillOpacity="0.85" />
          <path d="M60 36 L69 48 L60 60 L51 48 Z" stroke="#F7F6FF" strokeWidth="1.3" />
          <circle cx="60" cy="48" r="2.5" fill="#F7F6FF" />
          <line x1="20" y1="82" x2="100" y2="82" stroke="#4338CA" strokeOpacity="0.3" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  // aadil-fragrances & fallback conceptual flacon composition
  return (
    <div
      className={`${boxSize} rounded-2xl border border-[#0F766E]/15 bg-gradient-to-br from-[#F3FBF9] via-[#E5F6F2] to-[#D4EFE9] flex items-center justify-center shrink-0 overflow-hidden shadow-xs`}
      aria-hidden="true"
      title={conceptTitle}
    >
      <svg viewBox="0 0 120 96" className="w-full h-full" fill="none">
        <circle cx="60" cy="52" r="32" stroke="#0F766E" strokeOpacity="0.18" strokeDasharray="3 3" strokeWidth="1.2" />
        <circle cx="60" cy="52" r="22" stroke="#0F766E" strokeOpacity="0.28" strokeWidth="1.1" />
        <rect x="52" y="18" width="16" height="10" rx="2" fill="#10111A" fillOpacity="0.85" />
        <rect x="55" y="28" width="10" height="5" fill="#0F766E" fillOpacity="0.7" />
        <rect x="42" y="33" width="36" height="44" rx="8" fill="#0F766E" fillOpacity="0.88" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.2" />
        <rect x="49" y="44" width="22" height="22" rx="3" fill="#F3FBF9" fillOpacity="0.92" />
        <line x1="53" y1="53" x2="67" y2="53" stroke="#0F766E" strokeWidth="1.4" />
        <line x1="56" y1="58" x2="64" y2="58" stroke="#0F766E" strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
