"use client";
import React, { useState } from "react";
import { Compass, Layers, Check } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const theStoryItems = [
  { label: "Brand strategy", desc: "Positioning, insights and an actionable plan rooted in commercial clarity." },
  { label: "Content", desc: "Purposeful formats shaped around how real audiences discover and engage." },
  { label: "Creative direction", desc: "Cohesive aesthetics and product storytelling that feel unmistakably yours." },
  { label: "Social presence", desc: "Platform-native consistency where voice, design and calendar work together." }
];

const theSystemItems = [
  { label: "Paid media", desc: "Meta, Google and LinkedIn campaigns built around business objectives." },
  { label: "Digital experience", desc: "Websites, Shopify support and focused landing pages engineered to convert." },
  { label: "Tracking", desc: "Meta Pixel, Google Tag Manager and analytics integrations verified end-to-end." },
  { label: "Optimisation", desc: "Reading signals continuously to refine creative, spend and the next move." }
];

const thinkMakeGrow = [
  { tag: "THINK", desc: "Positioning, insights and an actionable plan." },
  { tag: "MAKE", desc: "Design, content and digital experiences with purpose." },
  { tag: "GROW", desc: "Campaigns, learning loops and continuous improvement." }
];

export default function HumanPlusAi() {
  const [hoveredSide, setHoveredSide] = useState(null);

  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="about-overview">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#6B7BFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="01 // ONE JOINED-UP GROWTH PARTNER"
          title="One partner. Every touchpoint."
          description="We connect what a brand says, how it looks, where it appears and what people do next. The result is marketing that feels consistent — and works harder."
        />

        {/* Dual System Split: 01 The Story + 02 The System (Portfolio pp. 21-22) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          {/* 01 // THE STORY */}
          <div
            onMouseEnter={() => setHoveredSide("story")}
            onMouseLeave={() => setHoveredSide(null)}
            className={`p-8 md:p-10 rounded-3xl border transition-all duration-500 relative overflow-hidden flex flex-col justify-between min-h-[380px] backdrop-blur-xl ${
              hoveredSide === "story"
                ? "border-[#8B5CF6]/40 bg-white/95 shadow-[0_16px_45px_rgba(139,92,246,0.12)]"
                : hoveredSide === "system"
                ? "border-white/70 bg-white/65 opacity-80"
                : "border-white/90 bg-white/80 shadow-[0_10px_35px_rgba(105,91,180,0.06)]"
            }`}
          >
            <div>
              <div className="flex items-center gap-3.5 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/15 to-[#B7A8FF]/20 border border-[#8B5CF6]/30 flex items-center justify-center text-[#7234E8] shadow-xs">
                  <Compass className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-display text-[11px] uppercase tracking-widest text-[#7234E8] font-bold block">
                    01 // CREATIVE & BRAND
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#10111A]">
                    The Story
                  </h3>
                </div>
              </div>

              <ul className="flex flex-col gap-5">
                {theStoryItems.map((attr, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="font-display text-xs text-[#7234E8] font-bold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#10111A]">
                        {attr.label}
                      </h4>
                      <p className="text-xs text-[#5F6475] mt-0.5 leading-relaxed font-light">
                        {attr.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#DDD5FF]/50 flex items-center justify-between text-[#5F6475]">
              <span className="font-display text-[11px] uppercase tracking-wider font-semibold">
                The story earns attention
              </span>
              <span className="text-[11px] font-mono text-[#7234E8] font-semibold">
                CREATIVE + CONTENT
              </span>
            </div>
          </div>

          {/* 02 // THE SYSTEM */}
          <div
            onMouseEnter={() => setHoveredSide("system")}
            onMouseLeave={() => setHoveredSide(null)}
            className={`p-8 md:p-10 rounded-3xl border transition-all duration-500 relative overflow-hidden flex flex-col justify-between min-h-[380px] backdrop-blur-xl ${
              hoveredSide === "system"
                ? "border-[#4D8DFF]/40 bg-white/95 shadow-[0_16px_45px_rgba(77,141,255,0.12)]"
                : hoveredSide === "story"
                ? "border-white/70 bg-white/65 opacity-80"
                : "border-white/90 bg-white/80 shadow-[0_10px_35px_rgba(105,91,180,0.06)]"
            }`}
          >
            <div>
              <div className="flex items-center gap-3.5 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4D8DFF]/15 to-[#6B7BFF]/20 border border-[#4D8DFF]/30 flex items-center justify-center text-[#1A60E0] shadow-xs">
                  <Layers className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-display text-[11px] uppercase tracking-widest text-[#1A60E0] font-bold block">
                    02 // MEDIA & MEASUREMENT
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-[#10111A]">
                    The System
                  </h3>
                </div>
              </div>

              <ul className="flex flex-col gap-5">
                {theSystemItems.map((attr, idx) => (
                  <li key={idx} className="flex items-start gap-3.5">
                    <span className="font-display text-xs text-[#1A60E0] font-bold mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#10111A]">
                        {attr.label}
                      </h4>
                      <p className="text-xs text-[#5F6475] mt-0.5 leading-relaxed font-light">
                        {attr.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#DDD5FF]/50 flex items-center justify-between text-[#5F6475]">
              <span className="font-display text-[11px] uppercase tracking-wider font-semibold">
                The media turns intent into measurable action
              </span>
              <span className="text-[11px] font-mono text-[#1A60E0] font-semibold">
                WEB + DATA + MEDIA
              </span>
            </div>
          </div>
        </div>

        {/* Think / Make / Grow Summary Band (Portfolio p. 3) */}
        <div className="p-8 md:p-10 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl relative overflow-hidden shadow-[0_14px_45px_rgba(105,91,180,0.08)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4D8DFF] via-[#6B7BFF] to-[#8B5CF6]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-display text-[11px] uppercase tracking-widest text-[#4D5EF6] font-bold block mb-1">
                The NEYKO Point of View
              </span>
              <h3 className="font-display text-xl md:text-2xl font-black text-[#10111A]">
                Good marketing is a connected system.
              </h3>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-display font-bold text-[#3545EE] bg-[#6B7BFF]/10 px-3.5 py-1.5 rounded-full self-start md:self-center">
              <Check className="w-3.5 h-3.5" aria-hidden="true" /> Creative + Data
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#DDD5FF]/50 pt-6">
            {thinkMakeGrow.map((pillar) => (
              <div key={pillar.tag} className="flex flex-col gap-1.5">
                <span className="font-display text-sm font-black tracking-wider text-[#10111A]">
                  {pillar.tag}
                </span>
                <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
