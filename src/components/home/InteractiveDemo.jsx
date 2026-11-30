"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import { Sparkles, Loader2, ArrowRight, RotateCcw, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { submitStrategyRequest } from "@/lib/submitStrategy";
import SectionHeading from "../ui/SectionHeading";

const DemoCoreCanvas = dynamic(() => import("./DemoCoreCanvas"), {
  ssr: false,
  loading: () => <div className="h-[180px] md:h-[220px]" />
});

const INITIAL_BUSINESS = "E-Commerce / Specialty Retail";
const INITIAL_FOCUS = "Growth & Performance";
const INITIAL_CONTEXT = "Connected Campaign Launch";

const FOCUS_TO_SERVICE_SLUG = {
  "Growth & Performance": "growth-performance",
  "Brand & Social": "brand-social",
  "Content Production": "content-production",
  "Digital & Data": "digital-data"
};

export default function InteractiveDemo() {
  const [business, setBusiness] = useState(INITIAL_BUSINESS);
  const [focus, setFocus] = useState(INITIAL_FOCUS);
  const [context, setContext] = useState(INITIAL_CONTEXT);
  const [contextError, setContextError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const submittingRef = useRef(false);
  const businessRef = useRef(null);
  const contextRef = useRef(null);

  const isDirty =
    business !== INITIAL_BUSINESS ||
    focus !== INITIAL_FOCUS ||
    context !== INITIAL_CONTEXT ||
    result !== null ||
    contextError !== "";

  const handleReset = () => {
    setBusiness(INITIAL_BUSINESS);
    setFocus(INITIAL_FOCUS);
    setContext(INITIAL_CONTEXT);
    setContextError("");
    setResult(null);
    businessRef.current?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const trimmedContext = context.trim();
    if (trimmedContext.length < 2) {
      setContextError("Please enter a campaign focus or priority (at least 2 characters).");
      contextRef.current?.focus();
      return;
    }
    if (trimmedContext.length > 120) {
      setContextError("Campaign priority must be 120 characters or fewer.");
      contextRef.current?.focus();
      return;
    }

    setContextError("");
    submittingRef.current = true;
    setLoading(true);
    setResult(null);

    try {
      const response = await submitStrategyRequest({ business, focus, context: trimmedContext });
      setResult(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const targetServiceSlug = FOCUS_TO_SERVICE_SLUG[focus] || "growth-performance";

  return (
    <section className="py-20 md:py-28 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="planning-preview">
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="ILLUSTRATIVE PLANNING FRAMEWORK PREVIEW"
          title="Map capabilities to a connected plan."
          description="Explore how NEYKO pairs our four capabilities with our five-stage methodology. This is a deterministic planning preview—not live AI execution or a forecast of campaign outcomes."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Form Side */}
          <div className="lg:col-span-5 rounded-3xl border border-white/95 bg-white/85 backdrop-blur-xl p-5 sm:p-8 md:p-10 shadow-[0_14px_45px_rgba(105,91,180,0.08)] relative">
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#6B7BFF]/10 text-[#4D5EF6] flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-[#10111A]">
                    Framework Builder
                  </h2>
                  <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475]">
                    Deterministic Preview Input
                  </span>
                </div>
              </div>

              {isDirty && (
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider text-[#5F6475] hover:text-[#10111A] bg-[#F6F5FF] border border-[#DDD5FF] rounded-full px-3 py-1.5 min-h-[36px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] disabled:opacity-50"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Brand Category */}
              <div className="flex flex-col gap-2">
                <label htmlFor="demo-business" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                  Brand / Format Category
                </label>
                <select
                  ref={businessRef}
                  id="demo-business"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  className="bg-white border border-[#DDD5FF] rounded-xl p-3.5 text-sm text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/30 outline-none cursor-pointer transition-all shadow-xs min-h-[44px]"
                  disabled={loading}
                >
                  <option value="E-Commerce / Specialty Retail">E-Commerce &amp; Specialty Retail</option>
                  <option value="Menswear / Fashion">Fashion &amp; Apparel</option>
                  <option value="Travel & Hospitality">Travel &amp; Hospitality</option>
                  <option value="Fitness & Wellness">Fitness &amp; Wellness</option>
                  <option value="Events & Entertainment">Events &amp; Entertainment</option>
                </select>
              </div>

              {/* Capability Focus */}
              <div className="flex flex-col gap-2">
                <label htmlFor="demo-focus" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                  Primary Capability Lead
                </label>
                <select
                  id="demo-focus"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  className="bg-white border border-[#DDD5FF] rounded-xl p-3.5 text-sm text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/30 outline-none cursor-pointer transition-all shadow-xs min-h-[44px]"
                  disabled={loading}
                >
                  <option value="Growth & Performance">01 — Growth &amp; Performance</option>
                  <option value="Brand & Social">02 — Brand &amp; Social</option>
                  <option value="Content Production">03 — Content Production</option>
                  <option value="Digital & Data">04 — Digital &amp; Data</option>
                </select>
              </div>

              {/* Project Focus Context */}
              <div className="flex flex-col gap-2">
                <label htmlFor="demo-context" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                  Campaign Horizon / Priority *
                </label>
                <input
                  ref={contextRef}
                  id="demo-context"
                  type="text"
                  value={context}
                  onChange={(e) => {
                    setContext(e.target.value);
                    if (contextError) setContextError("");
                  }}
                  placeholder="e.g. Product Launch, Seasonal Storefront, Lead Funnel"
                  aria-invalid={Boolean(contextError)}
                  aria-describedby={contextError ? "demo-context-error" : undefined}
                  className={`bg-white border rounded-xl p-3.5 text-sm text-[#10111A] focus:ring-2 outline-none font-medium transition-all shadow-xs min-h-[44px] ${
                    contextError
                      ? "border-[#C00030] focus:border-[#C00030] focus:ring-[#C00030]/20"
                      : "border-[#DDD5FF] focus:border-[#6B7BFF] focus:ring-[#3545EE]/30"
                  }`}
                  disabled={loading}
                />
                {contextError && (
                  <p id="demo-context-error" role="alert" className="text-xs text-[#C00030] font-medium">
                    {contextError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="w-full mt-2 py-4 min-h-[48px] rounded-xl font-display font-bold text-xs uppercase tracking-widest bg-[#10111A] text-white hover:bg-[#252838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" aria-hidden="true" />
                    <span>Preparing Framework...</span>
                  </>
                ) : (
                  <>
                    <span>Preview Connected Plan</span>
                    <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Output Side */}
          <div
            aria-live="polite"
            className="lg:col-span-7 flex flex-col justify-center min-h-[400px] lg:min-h-[480px] rounded-3xl border border-white/95 bg-white/75 backdrop-blur-xl p-8 relative overflow-hidden shadow-[0_14px_45px_rgba(105,91,180,0.08)]"
          >
            <div className="relative z-10 w-full pointer-events-none">
              <DemoCoreCanvas loading={loading} hasResult={!!result} />
            </div>

            <AnimatePresence mode="wait">
              {!loading && !result && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 text-center flex flex-col items-center justify-center gap-3 relative z-10"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4D8DFF]/10 to-[#8B5CF6]/15 border border-[#DDD5FF] flex items-center justify-center text-[#4D5EF6] mb-2 shadow-xs">
                    <Sliders className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold text-[#10111A]">
                    Select Parameters to Preview
                  </h3>
                  <p className="text-xs text-[#5F6475] max-w-sm leading-relaxed font-light">
                    Choose a category and primary capability to inspect how our five-stage NEYKO Method structures the engagement.
                  </p>
                </motion.div>
              )}

              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 flex flex-col items-center justify-center text-center gap-4 relative z-10"
                >
                  <Loader2 className="w-8 h-8 animate-spin text-[#4D5EF6]" aria-hidden="true" />
                  <span className="font-display text-xs text-[#4D5EF6] uppercase tracking-widest font-bold">
                    Assembling Illustrative Structure...
                  </span>
                </motion.div>
              )}

              {!loading && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col justify-between h-full relative z-10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DDD5FF]/60 pb-4 mb-5">
                    <div>
                      <span className="font-display text-[11px] uppercase tracking-wider text-[#4D5EF6] font-bold block mb-1">
                        Illustrative Planning Blueprint // {result.contextLabel}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#10111A]">
                        {result.planTitle}
                      </h3>
                    </div>
                    <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] border border-[#DDD5FF] bg-white px-2.5 py-1 rounded-full font-semibold">
                      CONCEPTUAL PREVIEW
                    </span>
                  </div>

                  <div className="flex flex-col gap-3.5 text-xs">
                    <div className="p-3.5 rounded-xl bg-white/90 border border-white shadow-xs">
                      <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] block mb-1 font-bold">
                        Capability Direction
                      </span>
                      <p className="text-[#10111A] font-light leading-relaxed">{result.capabilitySummary}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/90 border border-white shadow-xs">
                      <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] block mb-1 font-bold">
                        Channels &amp; Creative Systems
                      </span>
                      <p className="text-[#10111A] font-light leading-relaxed mb-1.5">{result.channelArchitecture}</p>
                      <p className="text-[#5F6475] font-light leading-relaxed">{result.contentApproach}</p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/90 border border-white shadow-xs">
                      <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] block mb-2 font-bold">
                        Five-Stage Execution Sequence
                      </span>
                      <ul className="flex flex-col gap-1.5 text-[#10111A] font-light">
                        {result.methodSequence.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#F6F5FF] border border-[#DDD5FF]/70 text-[#5F6475]">
                      <strong className="font-display text-[11px] uppercase tracking-wider text-[#10111A] block mb-1">
                        Measurement Approach:
                      </strong>
                      <p className="font-light leading-relaxed">{result.measurementFocus}</p>
                    </div>
                  </div>

                  <div className="border-t border-[#DDD5FF]/60 pt-5 mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-[11px] text-[#5F6475] font-light">
                      Illustrative example only — tailored strategy starts with discovery.
                    </span>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-4 py-3 min-h-[44px] rounded-full font-display font-semibold text-xs uppercase tracking-wider bg-white border border-[#DDD5FF] text-[#10111A] hover:border-[#6B7BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors cursor-pointer"
                      >
                        Reset
                      </button>
                      <Link
                        href={`/contact?service=${targetServiceSlug}`}
                        className="flex-1 sm:flex-initial px-6 py-3 min-h-[44px] rounded-full font-display font-bold text-xs uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <span>Start a Conversation</span>
                        <ArrowRight className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
