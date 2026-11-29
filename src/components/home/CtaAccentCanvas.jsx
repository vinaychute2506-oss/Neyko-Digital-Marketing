"use client";
import React from "react";
import { useReducedMotion } from "@/lib/mediaHooks";

/**
 * Lightweight SVG/CSS wireframe torus ring for the Footer.
 * Replaces the heavy WebGL Three.js torus to decouple the 875KB Three.js
 * bundle from global routes while achieving visual parity with the
 * original #8B5CF6 wireframe ring.
 */
export default function CtaAccentCanvas() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none select-none z-0 flex items-center justify-center overflow-hidden">
      <div
        className="relative w-[540px] h-[260px] md:w-[720px] md:h-[340px] flex items-center justify-center opacity-85"
        style={{
          transform: "perspective(900px) rotateX(65deg) rotateY(14deg) rotateZ(18deg)",
          transformStyle: "preserve-3d"
        }}
      >
        <svg
          viewBox="0 0 600 300"
          className={`w-full h-full ${reducedMotion ? "" : "animate-[spin_40s_linear_infinite]"}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer primary wireframe boundary */}
          <ellipse cx="300" cy="150" rx="270" ry="135" stroke="#8B5CF6" strokeWidth="1.2" strokeOpacity="0.18" />
          
          {/* Concentric inner wireframe ribs */}
          <ellipse cx="300" cy="150" rx="255" ry="125" stroke="#8B5CF6" strokeWidth="0.8" strokeDasharray="6 6" strokeOpacity="0.14" />
          <ellipse cx="300" cy="150" rx="240" ry="115" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="4 8" strokeOpacity="0.12" />
          <ellipse cx="300" cy="150" rx="225" ry="105" stroke="#8B5CF6" strokeWidth="0.8" strokeDasharray="8 6" strokeOpacity="0.10" />
          <ellipse cx="300" cy="150" rx="210" ry="95" stroke="#8B5CF6" strokeWidth="0.75" strokeOpacity="0.08" />

          {/* Torus wireframe cross-rib lines (polygon mesh lines) */}
          {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map((angleDeg) => {
            const rad = (angleDeg * Math.PI) / 180;
            const cos = Math.cos(rad);
            const sin = Math.sin(rad);
            const x1 = 300 + cos * 210;
            const y1 = 150 + sin * 95;
            const x2 = 300 + cos * 270;
            const y2 = 150 + sin * 135;
            const x3 = 300 - cos * 210;
            const y3 = 150 - sin * 95;
            const x4 = 300 - cos * 270;
            const y4 = 150 - sin * 135;
            return (
              <g key={angleDeg}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8B5CF6" strokeWidth="0.8" strokeOpacity="0.12" />
                <line x1={x3} y1={y3} x2={x4} y2={y4} stroke="#8B5CF6" strokeWidth="0.8" strokeOpacity="0.12" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
