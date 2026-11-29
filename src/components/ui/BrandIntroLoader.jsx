"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const pipelineWords = ["STRATEGY", "CREATIVE", "MEDIA", "TECH", "DATA", "GROWTH"];

/**
 * Premium Brand Loading Experience (Phase 8.2.2).
 * Theme-Preserved (Lavender/Glass/Blue-Violet), Non-Blocking, 1.2s Duration.
 * Fades out gracefully to reveal the fully mounted homepage underneath.
 */
function subscribeIntro() {
  return () => {};
}
function getIntroSnapshot() {
  if (typeof window === "undefined") return true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (sessionStorage.getItem("neyko_intro_seen")) return false;
  return true;
}
function getIntroServerSnapshot() {
  return true;
}

export default function BrandIntroLoader() {
  const shouldShow = React.useSyncExternalStore(subscribeIntro, getIntroSnapshot, getIntroServerSnapshot);
  const [hasFinished, setHasFinished] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState("words"); // "words", "tagline", "exit"

  useEffect(() => {
    if (!shouldShow) return;

    // Step 1: Rapid cycle through the 6 core pipeline words (80ms each = ~480ms)
    let currentWord = 0;
    const wordInterval = setInterval(() => {
      currentWord++;
      if (currentWord < pipelineWords.length) {
        setWordIndex(currentWord);
      } else {
        clearInterval(wordInterval);
        setPhase("tagline");
      }
    }, 85);

    // Step 2: Show "DIGITAL GROWTH. REIMAGINED." for ~550ms
    const taglineTimeout = setTimeout(() => {
      setPhase("exit");
    }, 1050);

    // Step 3: Dismiss overlay at 1.35s
    const dismissTimeout = setTimeout(() => {
      setHasFinished(true);
      try {
        sessionStorage.setItem("neyko_intro_seen", "true");
      } catch (e) {
        // Fallback for storage restricted environments
      }
    }, 1350);

    // Failsafe timeout to prevent any possibility of a stuck loader
    const failsafe = setTimeout(() => {
      setHasFinished(true);
    }, 2000);

    return () => {
      clearInterval(wordInterval);
      clearTimeout(taglineTimeout);
      clearTimeout(dismissTimeout);
      clearTimeout(failsafe);
    };
  }, [shouldShow]);

  return (
    <AnimatePresence>
      {shouldShow && !hasFinished && (
        <motion.div
          key="brand-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.02,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[99999] bg-[#F6F5FF] flex flex-col items-center justify-center select-none pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Subtle atmospheric ambient glow matching Phase 8 */}
          <div className="absolute w-[450px] h-[450px] bg-[#8B5CF6]/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute w-[500px] h-[500px] bg-[#4D8DFF]/10 rounded-full blur-[140px] pointer-events-none" />

          {/* Center Brand Animation Core */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            
            {/* 1. Iridescent Monogram Tile */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-5"
            >
              {/* Rotating orbital rings */}
              <div className="absolute -inset-3.5 rounded-full border border-[#8B5CF6]/30 animate-[spin_8s_linear_infinite]" />
              <div className="absolute -inset-1.5 rounded-full border border-[#4D8DFF]/40 animate-[spin_5s_linear_infinite_reverse]" />

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4D8DFF] via-[#6B7BFF] to-[#8B5CF6] p-[2.5px] shadow-[0_12px_32px_rgba(107,123,255,0.4)]">
                <div className="w-full h-full bg-white rounded-[13px] flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-8 h-8 text-[#6B7BFF]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 20V4l16 16V4" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* 2. Brand Name */}
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-2 mb-3"
            >
              <span className="font-display font-black text-2xl tracking-wider text-[#10111A]">
                NEYKO<span className="text-[#8B5CF6]">.</span>
              </span>
              <span className="font-display text-[9px] uppercase border border-[#DDD5FF] bg-white text-[#5F6475] px-2.5 py-0.5 rounded-full tracking-widest font-bold shadow-xs">
                AGENCY
              </span>
            </motion.div>

            {/* 3. Dynamic Sequence / Tagline Stage */}
            <div className="h-8 flex items-center justify-center min-w-[280px]">
              {phase === "words" && (
                <motion.div
                  key={pipelineWords[wordIndex]}
                  initial={{ opacity: 0, y: 4, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 1.05 }}
                  transition={{ duration: 0.08 }}
                  className="flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6B7BFF] animate-pulse" />
                  <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[#6B7BFF]">
                    {pipelineWords[wordIndex]}
                  </span>
                  <span className="font-display text-[9px] uppercase tracking-widest text-[#5F6475]">
                    {"// SYSTEM"}
                  </span>
                </motion.div>
              )}

              {(phase === "tagline" || phase === "exit") && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2"
                >
                  <span className="font-display text-xs font-black uppercase tracking-[0.2em] text-gradient-primary">
                    A.I. TECH. GROWTH. EVERYTHING.
                  </span>
                </motion.div>
              )}
            </div>

            {/* Minimal Progress Bar */}
            <div className="w-32 h-[2px] bg-[#DDD5FF] rounded-full overflow-hidden mt-6">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
                className="h-full bg-gradient-to-r from-[#4D8DFF] via-[#6B7BFF] to-[#8B5CF6]"
              />
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
