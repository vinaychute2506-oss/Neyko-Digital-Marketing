"use client";
import React from "react";
import RevealText from "./RevealText";

/**
 * Standardized Section Heading component.
 * Displays structural tags, clamp titles with reveal animation, and description copy.
 */
export default function SectionHeading({ tag, title, description, className = "", as = "h2" }) {
  const HeadingTag = as;
  return (
    <div className={`mb-12 md:mb-18 max-w-4xl ${className}`}>
      {tag && (
        <div className="flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="font-display text-xs uppercase tracking-[0.2em] text-accent">
            {tag}
          </span>
        </div>
      )}
      <HeadingTag className="font-display text-clamp-section font-bold text-text-primary mb-5 leading-tight">
        <RevealText text={title} />
      </HeadingTag>
      {description && (
        <p className="text-base md:text-lg text-text-secondary font-light max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
