"use client";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, Layers } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/lib/mediaHooks";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[240px] sm:h-[310px] md:h-[370px] lg:h-[420px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 opacity-40">
        <div className="w-7 h-7 rounded-full border-2 border-[#6B7BFF] border-t-transparent animate-spin" />
        <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475]">
          Loading 3D Experience...
        </span>
      </div>
    </div>
  )
});

const connectedPillars = ["Strategy", "Creative", "Media", "Technology", "Measurement"];

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (reducedMotion || !heroRef.current) return;
    const { clientX, clientY } = e;
    const rect = heroRef.current.getBoundingClientRect();
    setMousePos({
      x: clientX - rect.left,
      y: clientY - rect.top
    });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[76vh] lg:min-h-[86vh] flex items-center justify-center bg-bg-light overflow-hidden pt-6 pb-8 sm:pt-8 sm:pb-10 md:pt-10 md:pb-12 px-5 sm:px-8 md:px-12 select-none"
      aria-label="NEYKO Hero"
    >
      {/* Atmospheric Ambient Radial Lighting */}
      <div className="absolute top-1/4 -left-20 w-[450px] h-[450px] bg-[#8B5CF6]/8 rounded-full blur-[140px] pointer-events-none animate-ambient-drift" />
      <div className="absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#4D8DFF]/9 rounded-full blur-[160px] pointer-events-none animate-ambient-drift-reverse" />
      <div className="absolute bottom-10 left-1/3 w-[400px] h-[400px] bg-[#B7A8FF]/6 rounded-full blur-[130px] pointer-events-none" />

      {/* Interactive Cursor Glow on Desktop */}
      {!reducedMotion && (
        <div
          className="absolute pointer-events-none rounded-full w-[380px] h-[380px] bg-[#6B7BFF]/5 blur-[120px] transition-transform duration-150 ease-out"
          style={{
            left: `${mousePos.x - 190}px`,
            top: `${mousePos.y - 190}px`,
          }}
        />
      )}

      {/* Main Hero Two-Column Layout */}
      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-8 items-center">

          {/* LEFT COLUMN: EDITORIAL POSITIONING */}
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Eyebrow Badge */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#DDD5FF] bg-white/80 shadow-xs mb-2.5 sm:mb-5 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0" aria-hidden="true" />
              <span className="font-display text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-[#7234E8]">
                DIGITAL MARKETING • CREATIVE • WEB • AI • AUTOMATION
              </span>
            </motion.div>

            {/* Central Positioning Headline */}
            <h1 className="font-display text-clamp-hero font-extrabold tracking-tight text-[#10111A] mb-2.5 sm:mb-5 leading-[1.05]">
              A.I. Tech. Growth. <br />
              <span className="text-gradient-animated">
                Everything.
              </span>
            </h1>

            {/* Supporting Narrative */}
            <motion.p
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-lg text-[#5F6475] font-light max-w-xl mb-4 sm:mb-7 leading-relaxed"
            >
              Not here to just post. NEYKO combines sharp creative thinking, data-led marketing, digital experiences and practical AI workflows into one connected growth partner.
            </motion.p>

            {/* Dual Action CTAs (Direct Links - Zero Nested Interactive Controls) */}
            <motion.div
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 mb-4 sm:mb-8 w-full sm:w-auto"
            >
              <Link
                href="/contact"
                aria-label="Start a Conversation — Contact NEYKO"
                className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-7 sm:px-8 py-3 sm:py-4 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] hover:shadow-[0_8px_24px_rgba(16,17,26,0.2)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                aria-label="Explore Capabilities"
                className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] px-7 sm:px-8 py-3 sm:py-4 rounded-full font-display text-xs font-semibold uppercase tracking-wider bg-white/80 hover:bg-white text-[#10111A] border border-white/90 shadow-xs hover:shadow-md active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Explore Capabilities</span>
                <ArrowUpRight className="w-4 h-4 text-[#4D5EF6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Five Connected Operating Levers */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-bold mr-1">
                One System:
              </span>
              {connectedPillars.map((pillar, idx) => (
                <motion.span
                  key={pillar}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.28 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11px] font-display font-medium text-[#10111A] bg-white/75 border border-[#DDD5FF]/80 hover:border-[#6B7BFF]/60 hover:bg-white hover:-translate-y-0.5 transition-all duration-200 px-3 py-1 rounded-full shadow-2xs"
                >
                  {pillar}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: 3D GLASS CENTERPIECE & DOCKED POSITIONING CARD */}
          <motion.div
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center gap-3 sm:gap-4"
          >
            <div className="w-full relative z-10 pointer-events-auto">
              <HeroCanvas />
            </div>

            <motion.div
              initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm lg:max-w-[340px] lg:self-end glass-card p-3.5 sm:p-4 rounded-2xl shadow-[0_12px_36px_rgba(105,91,180,0.1)] border border-white/90 z-20 backdrop-blur-xl"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#00D2FF] via-[#2E7BFF] to-[#7C3AED] p-2 flex items-center justify-center text-white shadow-sm shrink-0">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-bold text-xs sm:text-sm text-[#10111A]">One Joined-Up Partner</p>
                  <p className="text-[11px] sm:text-xs text-[#5F6475] font-light mt-0.5 leading-relaxed">
                    Strategy, execution and evolution connected—built to make brands impossible to ignore.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
