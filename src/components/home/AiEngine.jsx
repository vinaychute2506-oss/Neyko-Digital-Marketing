"use client";
import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass, Layers, Film, Target, Code2, Workflow, BarChart3, RefreshCw, ArrowRight, Sparkles, Plug
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { MotionStagger, MotionStaggerItem } from "../ui/MotionPrimitives";
import { useReducedMotion } from "@/lib/mediaHooks";

const WorkflowCanvas = dynamic(() => import("./WorkflowCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] md:h-[420px] flex items-center justify-center opacity-40">
      <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475]">
        Initializing Interactive Orbit...
      </span>
    </div>
  )
});

const systemNodes = [
  {
    id: "strategy",
    label: "Strategy",
    group: "The Story",
    icon: Compass,
    desc: "Audience insights, brand positioning, competitor mapping and offer clarity."
  },
  {
    id: "creative",
    label: "Creative",
    group: "The Story",
    icon: Layers,
    desc: "Editorial art direction, campaign concepts and visual consistency systems."
  },
  {
    id: "content",
    label: "Content",
    group: "Production",
    icon: Film,
    desc: "Product visuals, photography, campaign films and social-first reels."
  },
  {
    id: "media",
    label: "Media",
    group: "Growth",
    icon: Target,
    desc: "Meta, Google and LinkedIn campaign architecture, testing and pacing."
  },
  {
    id: "tech",
    label: "Tech & Web",
    group: "Digital & Data",
    icon: Code2,
    desc: "Websites, Shopify storefront support, landing pages and UX & CRO improvements."
  },
  {
    id: "automation",
    label: "AI & Automation",
    group: "Intelligent Systems",
    icon: Workflow,
    desc: "Practical AI assistants, creative ideation and repeatable workflows with fewer handoffs."
  },
  {
    id: "tracking",
    label: "Tracking",
    group: "Instrumentation",
    icon: BarChart3,
    desc: "Meta Pixel, Google Tag Manager, analytics integrations and event QA."
  },
  {
    id: "improve",
    label: "Improve",
    group: "Iteration",
    icon: RefreshCw,
    desc: "Contextual reporting and testing notes that guide what happens next."
  }
];

export default function AiEngine({ standalone = false }) {
  const [activeStep, setActiveStep] = useState(5);
  const reducedMotion = useReducedMotion();

  const handleNodeKeyDown = (e, idx) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActiveStep((idx + 1) % systemNodes.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActiveStep((idx - 1 + systemNodes.length) % systemNodes.length);
    }
  };

  return (
    <section
      className={`${standalone ? "py-10 md:py-14" : "py-16 md:py-24 border-t border-white/60"} bg-[#F6F5FF] relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32`}
      id="digital-ai"
    >
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#6B7BFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {standalone ? (
          <div className="mb-10 max-w-2xl">
            <span className="font-display text-xs uppercase tracking-[0.2em] text-[#4D5EF6] font-bold block mb-2">
              {"// CONNECTED BY DESIGN"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A] tracking-tight mb-2.5">
              Tech that moves work.
            </h2>
            <p className="text-sm sm:text-base text-[#5F6475] font-light leading-relaxed">
              AI-powered ideation, Shopify &amp; web experiences, clean instrumentation and useful automation—applied where they save time or create a clear advantage.
            </p>
          </div>
        ) : (
          <SectionHeading
            tag="07 // DIGITAL, DATA & INTELLIGENT SYSTEMS"
            title="Tech that moves work."
            description="AI-powered ideation, Shopify & web experiences, clean instrumentation and useful automation—applied where they save time or create a clear advantage."
          />
        )}

        {/* Three Portfolio Pillars for Page 12: Tech That Moves Work */}
        <MotionStagger className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12" stagger={0.08}>
          <MotionStaggerItem>
            <div className="h-full p-6 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-xs hover:shadow-[0_14px_36px_rgba(105,91,180,0.1)] hover:-translate-y-1 hover:border-[#4D5EF6]/35 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#4D5EF6]">
                  01 // AI Solutions
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#4D5EF6]/10 text-[#4D5EF6] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-display text-base font-bold text-[#10111A] mb-1.5">
                Practical Assistants &amp; Creative Systems
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                Practical tools and AI-powered ideation workflows designed to assist strategists, editors and campaign teams.
              </p>
            </div>
          </MotionStaggerItem>
          <MotionStaggerItem>
            <div className="h-full p-6 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-xs hover:shadow-[0_14px_36px_rgba(105,91,180,0.1)] hover:-translate-y-1 hover:border-[#7234E8]/35 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#7234E8]">
                  02 // Smart Automation
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#7234E8]/10 text-[#7234E8] flex items-center justify-center">
                  <Workflow className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-display text-base font-bold text-[#10111A] mb-1.5">
                Repeatable Workflows, Fewer Handoffs
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                Standardized routing, asset workflows and reporting processes that reduce repetitive manual work across teams.
              </p>
            </div>
          </MotionStaggerItem>
          <MotionStaggerItem>
            <div className="h-full p-6 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-xs hover:shadow-[0_14px_36px_rgba(105,91,180,0.1)] hover:-translate-y-1 hover:border-[#1A60E0]/35 transition-all duration-300">
              <div className="flex items-center justify-between mb-3">
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#1A60E0]">
                  03 // Tech Integration
                </span>
                <div className="w-8 h-8 rounded-xl bg-[#1A60E0]/10 text-[#1A60E0] flex items-center justify-center">
                  <Plug className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-display text-base font-bold text-[#10111A] mb-1.5">
                Connect The Right Tools Into One Process
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                Websites, Shopify, Meta Pixel, Google Tag Manager and analytics linked reliably so signals inform creative and spend.
              </p>
            </div>
          </MotionStaggerItem>
        </MotionStagger>

        {/* Interactive 3D Connected System Centerpiece */}
        <div className="w-full max-w-4xl mx-auto mb-12 relative z-25 pointer-events-auto">
          <WorkflowCanvas />
        </div>

        {/* 8-Node Connected System Matrix */}
        <div role="group" aria-label="Connected System Nodes" className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-8 gap-4 mb-10 relative">
          {systemNodes.map((stepItem, idx) => {
            const Icon = stepItem.icon;
            const isActive = idx === activeStep;

            return (
              <button
                key={stepItem.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="connected-lever-panel"
                onClick={() => setActiveStep(idx)}
                onKeyDown={(e) => handleNodeKeyDown(e, idx)}
                className="relative z-10 flex flex-col items-center text-center cursor-pointer select-none group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-2xl p-2 min-h-[44px]"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 relative backdrop-blur-xl mb-3 ${
                    isActive
                      ? "border-[#6B7BFF] bg-white text-[#4D5EF6] shadow-[0_10px_28px_rgba(107,123,255,0.28)] scale-105"
                      : "border-white/90 bg-white/75 text-[#5F6475] hover:border-[#6B7BFF]/40 hover:bg-white"
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                  <span className={`absolute -top-1.5 -right-1.5 font-display text-[11px] rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-xs ${
                    isActive ? "bg-[#10111A] text-white" : "bg-[#F1F0FC] border border-[#DDD5FF] text-[#5F6475]"
                  }`}>
                    {idx + 1}
                  </span>
                </div>

                <span className="font-display text-[11px] uppercase tracking-wider text-[#3545EE] font-bold mb-0.5">
                  {stepItem.group}
                </span>
                <p className={`font-display text-xs font-bold mb-1 transition-colors ${
                  isActive ? "text-[#10111A]" : "text-[#10111A]/80"
                }`}>
                  {stepItem.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Node Honest Detail Panel */}
        <div
          id="connected-lever-panel"
          aria-live="polite"
          className="glass-panel p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 bg-white/85 border border-white/90 shadow-[0_14px_45px_rgba(105,91,180,0.08)]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-4 sm:gap-5"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4D8DFF]/15 to-[#8B5CF6]/20 border border-[#6B7BFF]/30 text-[#4D5EF6] flex items-center justify-center shrink-0">
                {React.createElement(systemNodes[activeStep].icon, { className: "w-6 h-6" })}
              </div>
              <div>
                <span className="font-display text-[11px] text-[#3545EE] uppercase tracking-widest font-bold block mb-1">
                  Connected Lever // {systemNodes[activeStep].group}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#10111A] mb-1.5">
                  {systemNodes[activeStep].label}
                </h3>
                <p className="text-xs sm:text-sm text-[#5F6475] leading-relaxed max-w-xl font-light">
                  {systemNodes[activeStep].desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/services/digital-data"
              className="px-5 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full font-display text-xs font-bold uppercase tracking-wider bg-white border border-[#DDD5FF] text-[#10111A] hover:border-[#6B7BFF] transition-colors"
            >
              Digital &amp; Data
            </Link>
            {!standalone && (
              <Link
                href="/ai-solutions"
                className="px-5 py-3 min-h-[44px] rounded-full font-display text-xs font-bold uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Explore AI Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
