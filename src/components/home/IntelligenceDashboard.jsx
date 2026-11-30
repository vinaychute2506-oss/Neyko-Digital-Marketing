"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Clock, FileText } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { useReducedMotion } from "@/lib/mediaHooks";

const measurementPillars = [
  {
    id: "signals",
    icon: Activity,
    title: "The Right Signals",
    desc: "Reach, engagement, leads, conversion and efficiency tracked cleanly against campaign goals.",
    viewTitle: "Growth Signals Overview",
    viewDesc: "A structured view connecting media reach, on-site engagement, lead capture and conversion paths.",
    points: [
      { label: "Reach & Awareness", note: "How effectively creative earns attention across channels" },
      { label: "Engagement & Clicks", note: "What resonates before visitors reach your landing page" },
      { label: "Leads & Conversions", note: "Actions logged reliably via Meta Pixel and GTM" }
    ],
    curvePath: "M 12 108 L 58 92 L 104 98 L 150 76 L 196 66 L 242 46 L 288 38 L 336 20 L 380 12"
  },
  {
    id: "cadence",
    icon: Clock,
    title: "The Right Cadence",
    desc: "Reporting, testing notes and next-step priorities rather than an unread spreadsheet of numbers.",
    viewTitle: "Instrumentation & Reporting Stack",
    viewDesc: "Clear reporting checkpoints aligned to testing velocity and ongoing creative iteration.",
    points: [
      { label: "Event & Funnel Setup", note: "Meta Pixel, Google Tag Manager and analytics verified first" },
      { label: "Testing Log", note: "Clear hypotheses tracking which creative angles stay or rotate" },
      { label: "Iteration Priority", note: "Focused agenda showing what changes in the next sprint" }
    ],
    curvePath: "M 12 102 L 62 96 L 112 82 L 162 84 L 212 64 L 262 52 L 312 36 L 352 24 L 380 18"
  },
  {
    id: "context",
    icon: FileText,
    title: "The Right Context",
    desc: "What changed, why it matters and what we do next—turning data signals into actionable clarity.",
    viewTitle: "Decision & Context Lens",
    viewDesc: "Connecting creative shifts, landing page UX and media pacing to understand why performance moves.",
    points: [
      { label: "What Changed", note: "Attribution across ad creatives, audiences and storefront updates" },
      { label: "Why It Matters", note: "Signal quality, lead relevance and funnel drop-off diagnosis" },
      { label: "What We Do Next", note: "Concrete adjustments across content, CRO and campaign focus" }
    ],
    curvePath: "M 12 112 L 54 100 L 98 88 L 146 74 L 194 78 L 244 54 L 292 42 L 338 26 L 380 14"
  }
];

export default function IntelligenceDashboard() {
  const [activeId, setActiveId] = useState("signals");
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef([]);
  const active = measurementPillars.find((p) => p.id === activeId) || measurementPillars[0];

  const handleTabKeyDown = (e, idx) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (idx + 1) % measurementPillars.length;
      setActiveId(measurementPillars[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (idx - 1 + measurementPillars.length) % measurementPillars.length;
      setActiveId(measurementPillars[prevIdx].id);
      tabRefs.current[prevIdx]?.focus();
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="measurement">
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="09 // TRANSPARENT WORKFLOWS"
          title="Measure what matters."
          description="Clear communication, thoughtful reporting and a plan for the next iteration — not just a spreadsheet of numbers."
        />

        {/* Glass Measurement Panel */}
        <div className="border border-white/95 rounded-3xl bg-white/85 backdrop-blur-xl overflow-hidden relative shadow-[0_16px_50px_rgba(105,91,180,0.08)]">
          {/* Header Bar */}
          <div className="border-b border-[#DDD5FF]/50 bg-white/90 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <span className="font-display text-xs font-bold text-[#10111A] tracking-wide uppercase">
              NEYKO // Measurement Overview
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#4D5EF6] bg-[#6B7BFF]/10 px-2.5 py-0.5 rounded-full font-bold">
              Illustrative Framework
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Tabs: Three Measurement Concepts (Portfolio p. 19) */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Measurement Principles"
              className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#DDD5FF]/50 bg-[#F6F5FF]/60 p-6 flex flex-col gap-3"
            >
              <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-bold mb-1">
                Reporting Principles
              </span>

              {measurementPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    ref={(el) => { tabRefs.current[idx] = el; }}
                    id={`measure-tab-${pillar.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls="measurement-detail-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveId(pillar.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] border min-h-[60px] ${
                      isSelected
                        ? "bg-white border-white shadow-sm"
                        : "bg-white/40 border-transparent hover:bg-white/70"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <Icon className={`w-4 h-4 ${isSelected ? "text-[#4D5EF6]" : "text-[#5F6475]"}`} aria-hidden="true" />
                      <span className="font-display text-sm font-bold text-[#10111A]">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="text-xs text-[#5F6475] font-light leading-relaxed">
                      {pillar.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Overview */}
            <div
              id="measurement-detail-panel"
              role="tabpanel"
              aria-labelledby={`measure-tab-${active.id}`}
              className="lg:col-span-8 p-6 md:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#10111A]">
                    {active.viewTitle}
                  </h3>
                  <span className="text-[11px] font-display uppercase tracking-wider text-[#5F6475] font-semibold">
                    Conceptual Signals View
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#5F6475] font-light mb-6">
                  {active.viewDesc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {active.points.map((pt) => (
                    <div key={pt.label} className="p-4 rounded-2xl border border-white bg-white/90 shadow-xs">
                      <span className="font-display text-xs font-bold text-[#10111A] block mb-1">
                        {pt.label}
                      </span>
                      <span className="text-[11px] text-[#5F6475] font-light leading-snug block">
                        {pt.note}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clean Illustrative Trend Diagram (Portfolio pp. 7, 19) */}
              <div className="border border-white bg-white/90 rounded-2xl p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xs font-bold text-[#10111A]">
                    Growth Signals
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#5F6475]">
                    Directional Model
                  </span>
                </div>

                <svg viewBox="0 0 392 124" className="w-full h-28 overflow-visible" aria-hidden="true">
                  {/* Horizontal subtle reference lines */}
                  <line x1="8" y1="30" x2="384" y2="30" stroke="#DDD5FF" strokeOpacity="0.5" strokeWidth="1" />
                  <line x1="8" y1="62" x2="384" y2="62" stroke="#DDD5FF" strokeOpacity="0.5" strokeWidth="1" />
                  <line x1="8" y1="94" x2="384" y2="94" stroke="#DDD5FF" strokeOpacity="0.5" strokeWidth="1" />

                  <motion.path
                    key={active.id}
                    d={active.curvePath}
                    fill="none"
                    stroke="url(#measureGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <circle cx="12" cy="108" r="3.5" fill="#4D8DFF" />
                  <circle cx="196" cy="66" r="3.5" fill="#6B7BFF" />
                  <circle cx="380" cy="12" r="4" fill="#7234E8" />
                  <defs>
                    <linearGradient id="measureGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4D8DFF" />
                      <stop offset="100%" stopColor="#7234E8" />
                    </linearGradient>
                  </defs>
                </svg>

                <p className="text-[11px] text-[#5F6475] font-light mt-2">
                  * Illustrative framework, not a statement of campaign results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
