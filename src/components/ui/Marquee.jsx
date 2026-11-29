"use client";
import React from "react";

/**
 * High-performance infinite scrolling Marquee.
 * Uses GPU-accelerated CSS keyframe animations instead of heavy JS scripts.
 */
export default function Marquee({ items, reverse = false, className = "" }) {
  const scrollClass = reverse ? "animate-marquee-reverse" : "animate-marquee";

  return (
    <div className={`relative flex overflow-hidden w-full select-none ${className}`}>
      <div className={`flex shrink-0 min-w-full justify-around items-center gap-12 ${scrollClass}`}>
        {items.map((item, idx) => (
          <div key={`m1-${idx}`} className="flex items-center shrink-0">
            {item}
          </div>
        ))}
      </div>
      <div className={`flex shrink-0 min-w-full justify-around items-center gap-12 ${scrollClass}`} aria-hidden="true">
        {items.map((item, idx) => (
          <div key={`m2-${idx}`} className="flex items-center shrink-0">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
