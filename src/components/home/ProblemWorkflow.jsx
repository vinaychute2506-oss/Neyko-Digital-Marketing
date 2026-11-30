"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Target, Compass } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const researchBeforeReach = [
  { id: "01", label: "Brand Audit", desc: "What is already working across channels, and what needs to change?" },
  { id: "02", label: "Competitor Mapping", desc: "Who owns attention in the category — and why?" },
  { id: "03", label: "Audience Insights", desc: "Who are we speaking to, and what actually moves them?" },
  { id: "04", label: "Offers & Economics", desc: "What message and commercial offer makes sense sustainably?" }
];

const performanceLoop = [
  { step: "01", label: "Diagnose", desc: "Account & funnel audits plus business asset, pixel, event and tracking setup." },
  { step: "02", label: "Plan", desc: "Audience architecture, creative angles, offers and deliberate budget pacing." },
  { step: "03", label: "Activate", desc: "Campaign builds and structured QA across Meta, Google and LinkedIn." },
  { step: "04", label: "Optimise", desc: "Creative testing & iteration, retargeting and lead quality reporting." }
];

const channelTags = [
  "Meta Campaigns",
  "Google Ads",
  "LinkedIn Campaigns",
  "Lead Generation",
  "E-Commerce Acquisition",
  "Creative Testing",
  "Budget Pacing"
];

export default function ProblemWorkflow() {
  const [activeTab, setActiveTab] = useState("research"); // "research" or "loop"
  const researchTabRef = useRef(null);
  const loopTabRef = useRef(null);

  const handleTabKeyDown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextTab = activeTab === "research" ? "loop" : "research";
      setActiveTab(nextTab);
      (nextTab === "research" ? researchTabRef : loopTabRef).current?.focus();
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="growth-performance">
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="05 // GROWTH & PERFORMANCE"
          title="Attention is the start. Make every media dollar work harder."
          description="We build paid media programmes around the business objective—combining pre-campaign research with structured creative testing across Meta, Google and LinkedIn."
        />

        {/* Capsule Switcher (Accessible Tablist) */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Growth and Performance Workflow Views"
            className="inline-flex rounded-full bg-white/80 border border-white/90 p-1.5 backdrop-blur-xl shadow-[0_8px_25px_rgba(105,91,180,0.06)] relative z-10"
          >
            <button
              ref={researchTabRef}
              id="tab-research"
              role="tab"
              type="button"
              aria-selected={activeTab === "research"}
              aria-controls="growth-tabpanel"
              tabIndex={activeTab === "research" ? 0 : -1}
              onClick={() => setActiveTab("research")}
              onKeyDown={handleTabKeyDown}
              className={`relative px-5 sm:px-6 py-2.5 min-h-[44px] rounded-full font-display text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] ${
                activeTab === "research"
                  ? "bg-[#10111A] text-white font-bold shadow-sm"
                  : "text-[#5F6475] hover:text-[#10111A]"
              }`}
            >
              Research Before Reach
            </button>
            <button
              ref={loopTabRef}
              id="tab-loop"
              role="tab"
              type="button"
              aria-selected={activeTab === "loop"}
              aria-controls="growth-tabpanel"
              tabIndex={activeTab === "loop" ? 0 : -1}
              onClick={() => setActiveTab("loop")}
              onKeyDown={handleTabKeyDown}
              className={`relative px-5 sm:px-6 py-2.5 min-h-[44px] rounded-full font-display text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] ${
                activeTab === "loop"
                  ? "bg-[#10111A] text-white font-bold shadow-sm"
                  : "text-[#5F6475] hover:text-[#10111A]"
              }`}
            >
              The Performance Loop
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div
            id="growth-tabpanel"
            role="tabpanel"
            aria-labelledby={activeTab === "research" ? "tab-research" : "tab-loop"}
            className="lg:col-span-6"
          >
            <AnimatePresence mode="wait">
              {activeTab === "research" ? (
                <motion.div
                  key="research-list"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-3.5"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Compass className="w-4 h-4 text-[#4D5EF6]" aria-hidden="true" />
                    <span className="font-display text-xs text-[#4D5EF6] uppercase tracking-widest font-bold">
                      Before The First Ad
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5F6475] font-light mb-2">
                    Good marketing starts with the right questions. We build a sharper picture of the market before spending attention or budget.
                  </p>

                  {researchBeforeReach.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5 rounded-2xl border border-white/90 bg-white/80 backdrop-blur-md flex items-start gap-4 shadow-[0_6px_24px_rgba(105,91,180,0.05)]"
                    >
                      <span className="font-display text-xs text-[#4D5EF6] font-bold mt-0.5 shrink-0">
                        {item.id}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#10111A]">{item.label}</h3>
                        <p className="text-xs text-[#5F6475] mt-1 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="loop-list"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-3.5"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Target className="w-4 h-4 text-[#7234E8]" aria-hidden="true" />
                    <span className="font-display text-xs text-[#7234E8] uppercase tracking-widest font-bold">
                      Structure. Test. Learn. Scale.
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5F6475] font-light mb-2">
                    A repeatable paid-media process focused on clear inputs and measurable decisions—not guesswork.
                  </p>

                  {performanceLoop.map((item) => (
                    <div
                      key={item.step}
                      className="p-4 sm:p-5 rounded-2xl border border-white/90 bg-white/80 backdrop-blur-md flex items-start gap-4 shadow-[0_6px_24px_rgba(105,91,180,0.05)]"
                    >
                      <span className="font-display text-[11px] bg-gradient-to-br from-[#4D8DFF] to-[#6B7BFF] text-white px-2.5 py-1 rounded-full font-bold shrink-0 tracking-wider">
                        {item.step}
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[#10111A]">{item.label}</h3>
                        <p className="text-xs text-[#5F6475] mt-1 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Paid Media Focus Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/95 bg-white/80 backdrop-blur-xl p-7 sm:p-9 shadow-[0_12px_40px_rgba(105,91,180,0.07)] flex flex-col justify-between gap-6">
              <div>
                <span className="font-display text-[11px] uppercase tracking-widest text-[#4D5EF6] font-bold block mb-2">
                  Conversion is the conversation
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#10111A] mb-3">
                  Focused Media Scope
                </h3>
                <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed mb-6">
                  From offer strategy and audience architecture to creative testing, retargeting and lead quality reporting—each decision has a job to do.
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {channelTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-display font-medium text-[#10111A] bg-[#F6F5FF] border border-[#DDD5FF] px-3 py-1.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Illustrative Signal Graphic */}
              <div className="rounded-2xl border border-[#DDD5FF]/60 bg-[#F6F5FF]/70 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-bold">
                    Iteration Signal Pattern
                  </span>
                  <span className="text-[11px] font-mono text-[#4D5EF6] font-semibold">
                    CONCEPTUAL VIEW
                  </span>
                </div>
                <svg viewBox="0 0 320 72" className="w-full h-16 overflow-visible" aria-hidden="true">
                  <path
                    d="M 8 58 L 52 48 L 96 52 L 140 36 L 184 32 L 228 22 L 272 16 L 312 8"
                    fill="none"
                    stroke="url(#perfGradient)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="58" r="3.5" fill="#4D8DFF" />
                  <circle cx="140" cy="36" r="3.5" fill="#6B7BFF" />
                  <circle cx="228" cy="22" r="3.5" fill="#7234E8" />
                  <circle cx="312" cy="8" r="4" fill="#4D5EF6" />
                  <defs>
                    <linearGradient id="perfGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4D8DFF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="text-[11px] text-[#5F6475] mt-2 font-light">
                  * Illustrative framework, not a statement of campaign results.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href="/services/growth-performance"
                  className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#10111A] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md px-1 py-1.5 min-h-[44px] xl:min-h-[36px] transition-colors font-bold group"
                >
                  <span>Explore Growth &amp; Performance</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <Link
                  href="/services/growth-performance#meta-ads"
                  className="inline-flex items-center gap-1 font-display text-[11px] uppercase tracking-wider text-[#4D5EF6] hover:text-[#10111A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md px-2 py-1.5 min-h-[44px] xl:min-h-[36px] transition-colors font-bold"
                >
                  <span>Meta Ads</span>
                </Link>
                <Link
                  href="/services/growth-performance#google-ads"
                  className="inline-flex items-center gap-1 font-display text-[11px] uppercase tracking-wider text-[#4D5EF6] hover:text-[#10111A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md px-2 py-1.5 min-h-[44px] xl:min-h-[36px] transition-colors font-bold"
                >
                  <span>Google Ads</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
