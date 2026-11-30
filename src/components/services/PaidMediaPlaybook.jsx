"use client";
import React, { useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { useReducedMotion } from "@/lib/mediaHooks";

function subscribeToHash(callback) {
  window.addEventListener("hashchange", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("hashchange", callback);
    window.removeEventListener("popstate", callback);
  };
}

function getHashChannelSnapshot() {
  if (typeof window === "undefined") return "meta-ads";
  return window.location.hash === "#google-ads" ? "google-ads" : "meta-ads";
}

function getHashServerSnapshot() {
  return "meta-ads";
}

export default function PaidMediaPlaybook({ channels }) {
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef([]);
  const activeChannelId = useSyncExternalStore(
    subscribeToHash,
    getHashChannelSnapshot,
    getHashServerSnapshot
  );

  if (!channels || channels.length === 0) return null;

  const activeIdx = Math.max(
    0,
    channels.findIndex((ch) => ch.id === activeChannelId)
  );
  const activeChannel = channels[activeIdx] || channels[0];

  const selectChannel = (channelId) => {
    if (typeof window === "undefined") return;
    if (window.location.hash !== `#${channelId}`) {
      window.history.pushState(null, "", `#${channelId}`);
      window.dispatchEvent(new Event("hashchange"));
    }
  };

  const handleTabKeyDown = (e, idx) => {
    let nextIdx = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % channels.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + channels.length) % channels.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = channels.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectChannel(channels[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="paid-media-playbooks"
      aria-label="Meta Ads and Google Ads Service Architecture"
      className="mt-16 pt-12 border-t border-[#DDD5FF]/70 scroll-mt-28"
    >
      {/* Header & Premium Two-Platform Capsule Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#4D5EF6] block mb-2">
            PAID MEDIA CHANNELS // CORE PLAYBOOKS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A] tracking-tight">
            Meta Ads &amp; Google Ads.
          </h2>
          <p className="text-sm text-[#5F6475] font-light mt-2 max-w-2xl leading-relaxed">
            Switch between platforms to inspect the complete operating workflow from account access and tracking through research, execution, ongoing optimization and reporting.
          </p>
        </div>

        {/* Accessible Premium Capsule Tablist */}
        <div
          role="tablist"
          aria-label="Paid Media Platforms"
          className="inline-flex self-start lg:self-auto rounded-full bg-white/85 border border-white/95 p-1.5 backdrop-blur-xl shadow-[0_8px_28px_rgba(105,91,180,0.08)] shrink-0"
        >
          {channels.map((ch, idx) => {
            const isSelected = ch.id === activeChannel.id;
            return (
              <button
                key={ch.id}
                id={ch.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${ch.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectChannel(ch.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`scroll-mt-28 relative px-5 sm:px-6 py-2.5 min-h-[44px] rounded-full font-display text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] flex items-center gap-2 ${
                  isSelected
                    ? "text-white font-bold"
                    : "text-[#5F6475] hover:text-[#10111A]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="paidMediaTabBg"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#10111A] shadow-sm -z-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 w-1.5 h-1.5 rounded-full transition-colors ${
                    isSelected ? "bg-[#00D2FF]" : "bg-[#DDD5FF]"
                  }`}
                  aria-hidden="true"
                />
                <span className="relative z-10">{ch.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Channel Tabpanel */}
      <motion.article
        key={activeChannel.id}
        id={`panel-${activeChannel.id}`}
        role="tabpanel"
        aria-labelledby={activeChannel.id}
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="p-6 sm:p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-[0_10px_35px_rgba(105,91,180,0.06)]"
      >
          {/* Channel Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DDD5FF]/50">
            <div>
              <span className="inline-block font-mono text-[11px] font-bold uppercase tracking-widest text-[#4D5EF6] bg-[#F1F0FC] border border-[#DDD5FF] px-3 py-1 rounded-full mb-3">
                {activeChannel.tag}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A]">
                {activeChannel.title}
              </h3>
              <p className="text-sm text-[#5F6475] font-light mt-1.5 max-w-2xl leading-relaxed">
                {activeChannel.summary}
              </p>
            </div>

            <Link
              href="/contact?service=growth-performance"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#10111A] text-white text-xs font-display font-bold uppercase tracking-wider hover:bg-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors shrink-0"
            >
              <span>Enquire About {activeChannel.title}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* The Five-Step Process */}
          <div className="mt-7">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#4D5EF6] block mb-3">
              THE FIVE-STEP PROCESS
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {activeChannel.fiveStepProcess.map((item, idx) => (
                <div
                  key={item.step}
                  className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#DDD5FF]/70 flex items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-mono text-[11px] font-bold text-[#4D5EF6] block mb-1">
                      {item.step}
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-[#10111A] leading-snug block">
                      {item.label}
                    </span>
                  </div>
                  {idx < activeChannel.fiveStepProcess.length - 1 && (
                    <ChevronRight
                      className="w-4 h-4 text-[#7234E8]/50 hidden lg:block shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Stage Sections (Setup & Workflow, Research & Strategy, Execution & Reporting) */}
          <div className="mt-8 flex flex-col gap-8">
            {activeChannel.stages.map((stage) => {
              const colsClass =
                stage.cards.length === 2 || stage.cards.length === 4
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-3";

              return (
                <div key={stage.id} className="pt-6 border-t border-[#DDD5FF]/40">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="font-mono text-[11px] font-bold text-[#4D5EF6]">
                      {stage.num} {"//"}
                    </span>
                    <h4 className="font-display text-base sm:text-lg font-bold text-[#10111A]">
                      {activeChannel.title}: {stage.title}
                    </h4>
                  </div>

                  <div className={`grid ${colsClass} gap-4`}>
                    {stage.cards.map((card) => (
                      <div
                        key={`${stage.id}-${card.num}`}
                        className="p-5 sm:p-6 rounded-2xl bg-[#F6F5FF]/80 border border-[#DDD5FF]/70 flex flex-col gap-4"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-full bg-[#6B7BFF]/15 text-[#4D5EF6] font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                            {card.num}
                          </span>
                          <h5 className="font-display text-sm sm:text-base font-bold text-[#10111A]">
                            {card.title}
                          </h5>
                        </div>

                        <dl className="flex flex-col divide-y divide-[#DDD5FF]/50">
                          {card.items.map((entry) => (
                            <div key={entry.heading} className="py-2.5 first:pt-0 last:pb-0">
                              <dt className="font-display text-xs font-bold text-[#10111A]">
                                {entry.heading}
                              </dt>
                              <dd className="text-xs text-[#5F6475] font-light leading-relaxed mt-0.5">
                                {entry.detail}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.article>
    </section>
  );
}
