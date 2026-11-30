"use client";
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, ArrowRight, ShieldCheck, AlertTriangle, RotateCcw } from "lucide-react";
import { submitLead } from "@/lib/submitLead";
import SectionHeading from "../ui/SectionHeading";

// Neutral UI options explicitly mapped to unmodified /api/contact Zod enum keys
const INDUSTRY_OPTIONS = [
  { key: "food-bakery", label: "Food, Bakery & D2C Commerce", apiValue: "e-commerce" },
  { key: "fashion-retail", label: "Fashion, Apparel & Retail", apiValue: "fashion" },
  { key: "travel-hospitality", label: "Travel & Hospitality", apiValue: "hospitality" },
  { key: "fitness-wellness", label: "Fitness & Wellness", apiValue: "healthcare" },
  { key: "events-entertainment", label: "Events & Entertainment", apiValue: "restaurants" },
  { key: "fragrance-beauty", label: "Retail Perfume & Specialty Stores", apiValue: "e-commerce" },
  { key: "technology", label: "Technology & SaaS", apiValue: "startups" },
  { key: "education", label: "Education", apiValue: "education" },
  { key: "services", label: "Professional Services", apiValue: "professional-services" }
];

const SERVICE_OPTIONS = [
  { key: "growth-performance", label: "Growth & Performance (Paid Media & Acquisition)", apiValue: "performance-ads" },
  { key: "brand-social", label: "Brand & Social (Positioning & Community)", apiValue: "social-media" },
  { key: "content-production", label: "Content Production (Photo, Film & Reels)", apiValue: "ai-content" },
  { key: "digital-data", label: "Digital & Data (Web, Shopify, CRO & Tracking)", apiValue: "website" },
  { key: "ai-solutions", label: "AI Solutions & Workflow Automation", apiValue: "automation" },
  { key: "integrated-partner", label: "Full Connected Growth Partnership", apiValue: "ai-marketing" },
  { key: "discovery", label: "Not Sure / Let's Discuss Priorities", apiValue: "not-sure" }
];

const BUDGET_OPTIONS = [
  { key: "exploratory", label: "Exploratory / Project-Based Scope", apiValue: "Under ₹50K" },
  { key: "foundational", label: "Foundational Growth Scope", apiValue: "₹50K–₹1L" },
  { key: "integrated", label: "Connected Multi-Channel Retainer", apiValue: "₹1L–₹3L" },
  { key: "scale", label: "Dedicated Campaign & Content Scale", apiValue: "₹3L–₹5L" },
  { key: "enterprise", label: "Comprehensive Cross-Capability Partner", apiValue: "₹5L+" }
];

const GOAL_OPTIONS = [
  { key: "leads", label: "Generate Qualified Leads", apiValue: "leads" },
  { key: "sales", label: "Grow E-Commerce Sales & Acquisition", apiValue: "sales" },
  { key: "brand", label: "Strengthen Brand Presence & Consistency", apiValue: "brand" },
  { key: "creative", label: "Produce High-Impact Campaign Content", apiValue: "creative" },
  { key: "footfall", label: "Drive Store Visits & Local Discovery", apiValue: "footfall" }
];

function resolveInitialOption(paramValue, options, legacyField) {
  if (paramValue) {
    const byKey = options.find((o) => o.key === paramValue);
    if (byKey) return byKey.key;
    const byLegacyApi = options.find((o) => o[legacyField] === paramValue);
    if (byLegacyApi) return byLegacyApi.key;
  }
  return options[0].key;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateFields({ name, company, email, website }) {
  const errors = {};
  const trimName = name.trim();
  const trimCompany = company.trim();
  const trimEmail = email.trim();
  const trimWeb = website.trim();

  if (trimName.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  } else if (trimName.length > 100) {
    errors.name = "Name cannot exceed 100 characters.";
  }

  if (trimCompany.length < 2) {
    errors.company = "Please enter your company or brand name (at least 2 characters).";
  } else if (trimCompany.length > 100) {
    errors.company = "Company name cannot exceed 100 characters.";
  }

  if (!trimEmail || !EMAIL_PATTERN.test(trimEmail)) {
    errors.email = "Please enter a valid work email address (e.g. name@company.com).";
  } else if (trimEmail.length > 255) {
    errors.email = "Email address cannot exceed 255 characters.";
  }

  if (trimWeb.length > 0) {
    if (trimWeb.length > 255) {
      errors.website = "Website URL cannot exceed 255 characters.";
    } else {
      try {
        const parsed = new URL(trimWeb);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
          errors.website = "Website URL must begin with https:// or http://.";
        }
      } catch {
        errors.website = "Please enter a valid website URL starting with https:// or http://.";
      }
    }
  }

  return errors;
}

export default function ContactForm({ initialIndustry, initialService, standalone = false } = {}) {
  const defaultIndustryKey = resolveInitialOption(initialIndustry, INDUSTRY_OPTIONS, "apiValue");
  const defaultServiceKey = resolveInitialOption(initialService, SERVICE_OPTIONS, "apiValue");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [industryKey, setIndustryKey] = useState(() => {
    if (initialIndustry) return defaultIndustryKey;
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const param = p.get("category") || p.get("industry");
      if (param) return resolveInitialOption(param, INDUSTRY_OPTIONS, "apiValue");
    }
    return INDUSTRY_OPTIONS[0].key;
  });
  const [serviceKey, setServiceKey] = useState(() => {
    if (initialService) return defaultServiceKey;
    if (typeof window !== "undefined") {
      const p = new URLSearchParams(window.location.search);
      const param = p.get("service");
      if (param) return resolveInitialOption(param, SERVICE_OPTIONS, "apiValue");
    }
    return SERVICE_OPTIONS[0].key;
  });
  const [budgetKey, setBudgetKey] = useState(BUDGET_OPTIONS[2].key);
  const [goalKey, setGoalKey] = useState(GOAL_OPTIONS[0].key);
  const [hpCompany, setHpCompany] = useState("");

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [confirmedLeadId, setConfirmedLeadId] = useState(null);
  const [isMockPersisted, setIsMockPersisted] = useState(false);
  const [errorState, setErrorState] = useState(null); // { type: "unavailable" | "error", message: string }

  const submittingRef = useRef(false);
  const nameInputRef = useRef(null);
  const companyInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const websiteInputRef = useRef(null);

  const isFormDirty = Boolean(name || company || email || website || errorState || Object.keys(fieldErrors).length > 0);

  const handleReset = () => {
    setName("");
    setCompany("");
    setEmail("");
    setWebsite("");
    setIndustryKey(defaultIndustryKey);
    setServiceKey(defaultServiceKey);
    setBudgetKey(BUDGET_OPTIONS[2].key);
    setGoalKey(GOAL_OPTIONS[0].key);
    setHpCompany("");
    setFieldErrors({});
    setErrorState(null);
    setSubmitted(false);
    setConfirmedLeadId(null);
    setIsMockPersisted(false);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  const clearFieldError = (field) => {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const focusFirstInvalidField = (errors) => {
    if (errors.name) nameInputRef.current?.focus();
    else if (errors.company) companyInputRef.current?.focus();
    else if (errors.email) emailInputRef.current?.focus();
    else if (errors.website) websiteInputRef.current?.focus();
  };

  const executeSubmission = async () => {
    if (submittingRef.current) return;

    const validationErrors = validateFields({ name, company, email, website });
    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setErrorState(null);
      focusFirstInvalidField(validationErrors);
      return;
    }

    setFieldErrors({});
    setErrorState(null);
    submittingRef.current = true;
    setLoading(true);

    const mappedIndustry = INDUSTRY_OPTIONS.find((o) => o.key === industryKey)?.apiValue || "e-commerce";
    const mappedService = SERVICE_OPTIONS.find((o) => o.key === serviceKey)?.apiValue || "performance-ads";
    const mappedBudget = BUDGET_OPTIONS.find((o) => o.key === budgetKey)?.apiValue || "₹1L–₹3L";
    const mappedGoal = GOAL_OPTIONS.find((o) => o.key === goalKey)?.apiValue || "leads";

    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        company: company.trim(),
        website: website.trim(),
        industry: mappedIndustry,
        service: mappedService,
        budget: mappedBudget,
        goal: mappedGoal,
        _hp_company: hpCompany
      };

      const response = await submitLead(payload);

      if (response.success && response.leadId) {
        setConfirmedLeadId(response.leadId);
        setIsMockPersisted(Boolean(response.isTestMock));
        setSubmitted(true);
      } else if (
        response.code === "DATABASE_UNAVAILABLE" ||
        response.code === "RATE_LIMIT_UNAVAILABLE" ||
        response.code === "HTTP_503"
      ) {
        setErrorState({
          type: "unavailable",
          message:
            "Our inquiry submission service is temporarily unavailable while backend database connectivity is paused. None of your entered details were lost—you can retry at any time."
        });
      } else {
        if (response.errors && typeof response.errors === "object") {
          setFieldErrors(response.errors);
          focusFirstInvalidField(response.errors);
        }
        setErrorState({
          type: "error",
          message: response.message || "We could not complete your inquiry. Please review the form and try again."
        });
      }
    } catch (err) {
      console.error(err);
      setErrorState({
        type: "error",
        message: "A network error interrupted submission. Please verify your connection and retry."
      });
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeSubmission();
  };

  return (
    <section
      className={`${
        standalone
          ? "pt-2 pb-14 md:pt-4 md:pb-24"
          : "py-24 md:py-32 bg-[#F6F5FF] border-t border-white/60 scroll-mt-24 md:scroll-mt-32"
      } relative z-10 overflow-hidden`}
      id="contact"
    >
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left Column */}
          <div className={`lg:col-span-5 flex flex-col justify-between min-h-[360px] ${standalone ? "order-2 lg:order-1 mt-6 lg:mt-0" : ""}`}>
            <div>
              <SectionHeading
                tag={standalone ? "// CONVERSATION BRIEF" : "10 // LET'S BUILD WHAT'S NEXT"}
                title={standalone ? "Share your priorities." : "A stronger next chapter starts with a conversation."}
                description={
                  standalone
                    ? "Tell us where your brand stands today and which capabilities you want to focus on next."
                    : "Creative thinking. Connected technology. Sustainable momentum. Share where your brand stands and what you want to build next."
                }
                className="mb-8"
              />

              <ul className="flex flex-col gap-5 text-sm text-[#5F6475] font-light">
                <li className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-[#6B7BFF] mt-1.5 shrink-0" />
                  <div>
                    <strong className="text-[#10111A] font-semibold">Research Before Reach</strong>
                    <p className="text-xs text-[#5F6475] mt-0.5">We start by reviewing your brand, channels, audience and commercial priorities.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-[#6B7BFF] mt-1.5 shrink-0" />
                  <div>
                    <strong className="text-[#10111A] font-semibold">Four Connected Capabilities</strong>
                    <p className="text-xs text-[#5F6475] mt-0.5">Identify where Growth &amp; Performance, Brand &amp; Social, Content Production or Digital &amp; Data align best.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-[#6B7BFF] mt-1.5 shrink-0" />
                  <div>
                    <strong className="text-[#10111A] font-semibold">Clear Next Steps</strong>
                    <p className="text-xs text-[#5F6475] mt-0.5">Practical recommendations built around your goals rather than a fixed platform checklist.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-10 flex items-center gap-2.5 text-xs text-[#5F6475] border border-[#DDD5FF] p-3.5 rounded-2xl bg-white/90 shadow-xs max-w-sm">
              <ShieldCheck className="w-4 h-4 text-[#6B7BFF] shrink-0" aria-hidden="true" />
              <span>Your inquiry details are handled confidentially and never shared with third parties.</span>
            </div>
          </div>

          {/* Right Column: Lead Qualification Form */}
          <div className={`lg:col-span-7 rounded-3xl border border-white/95 bg-white/85 backdrop-blur-xl p-6 sm:p-8 md:p-10 relative min-h-[460px] flex flex-col justify-center shadow-[0_14px_45px_rgba(105,91,180,0.08)] ${standalone ? "order-1 lg:order-2" : ""}`}>

            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  {/* Anti-spam honeypot */}
                  <div
                    aria-hidden="true"
                    className="sr-only"
                    style={{
                      position: "absolute",
                      left: "-9999px",
                      top: "-9999px",
                      width: "1px",
                      height: "1px",
                      opacity: 0,
                      pointerEvents: "none",
                      overflow: "hidden"
                    }}
                  >
                    <label htmlFor="hp-company-field">Leave this empty</label>
                    <input
                      id="hp-company-field"
                      type="text"
                      name="_hp_company"
                      tabIndex={-1}
                      autoComplete="off"
                      className="sr-only"
                      value={hpCompany}
                      onChange={(e) => setHpCompany(e.target.value)}
                    />
                  </div>

                  {/* Honest Backend Unavailable (503) or Error Banner */}
                  {errorState && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className={`sm:col-span-2 p-4 sm:p-5 rounded-2xl border flex flex-col gap-3 ${
                        errorState.type === "unavailable"
                          ? "bg-amber-50/90 border-amber-200 text-amber-950"
                          : "bg-rose-50/90 border-rose-200 text-[#990026]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            errorState.type === "unavailable" ? "text-amber-600" : "text-[#C00030]"
                          }`}
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed">
                          <strong className="font-display font-bold uppercase tracking-wider block mb-1">
                            {errorState.type === "unavailable" ? "Submission Temporarily Unavailable" : "Submission Issue"}
                          </strong>
                          <p>{errorState.message}</p>
                        </div>
                      </div>
                      {errorState.type === "unavailable" && (
                        <div className="flex flex-wrap gap-2 pl-8">
                          <button
                            type="button"
                            onClick={executeSubmission}
                            disabled={loading}
                            className="px-4 py-2 min-h-[36px] rounded-full bg-amber-900 text-white hover:bg-amber-950 font-display text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
                          >
                            Retry Submission
                          </button>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="px-4 py-2 min-h-[36px] rounded-full bg-white border border-amber-300 text-amber-950 hover:bg-amber-100 font-display text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
                          >
                            Clear Form
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-name" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Full Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="lead-name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError("name");
                      }}
                      placeholder="Your full name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "error-lead-name" : undefined}
                      className={`bg-white border rounded-xl p-3.5 text-base sm:text-xs text-[#10111A] outline-none font-medium shadow-xs transition-all min-h-[44px] ${
                        fieldErrors.name
                          ? "border-[#C00030] focus:border-[#C00030] focus:ring-2 focus:ring-[#C00030]/20"
                          : "border-[#DDD5FF] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25"
                      }`}
                      disabled={loading}
                    />
                    {fieldErrors.name && (
                      <p id="error-lead-name" role="alert" className="text-[11px] text-[#C00030] font-medium">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-company" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Company or Brand *
                    </label>
                    <input
                      ref={companyInputRef}
                      id="lead-company"
                      name="organization"
                      autoComplete="organization"
                      type="text"
                      value={company}
                      onChange={(e) => {
                        setCompany(e.target.value);
                        clearFieldError("company");
                      }}
                      placeholder="Your brand or company name"
                      aria-invalid={Boolean(fieldErrors.company)}
                      aria-describedby={fieldErrors.company ? "error-lead-company" : undefined}
                      className={`bg-white border rounded-xl p-3.5 text-base sm:text-xs text-[#10111A] outline-none font-medium shadow-xs transition-all min-h-[44px] ${
                        fieldErrors.company
                          ? "border-[#C00030] focus:border-[#C00030] focus:ring-2 focus:ring-[#C00030]/20"
                          : "border-[#DDD5FF] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25"
                      }`}
                      disabled={loading}
                    />
                    {fieldErrors.company && (
                      <p id="error-lead-company" role="alert" className="text-[11px] text-[#C00030] font-medium">
                        {fieldErrors.company}
                      </p>
                    )}
                  </div>

                  {/* Work Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-email" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Work Email *
                    </label>
                    <input
                      ref={emailInputRef}
                      id="lead-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError("email");
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "error-lead-email" : undefined}
                      className={`bg-white border rounded-xl p-3.5 text-base sm:text-xs text-[#10111A] outline-none font-medium shadow-xs transition-all min-h-[44px] ${
                        fieldErrors.email
                          ? "border-[#C00030] focus:border-[#C00030] focus:ring-2 focus:ring-[#C00030]/20"
                          : "border-[#DDD5FF] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25"
                      }`}
                      disabled={loading}
                    />
                    {fieldErrors.email && (
                      <p id="error-lead-email" role="alert" className="text-[11px] text-[#C00030] font-medium">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Website */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-website" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Website URL
                    </label>
                    <input
                      ref={websiteInputRef}
                      id="lead-website"
                      name="url"
                      autoComplete="url"
                      type="url"
                      value={website}
                      onChange={(e) => {
                        setWebsite(e.target.value);
                        clearFieldError("website");
                      }}
                      placeholder="https://yourbrand.com"
                      aria-invalid={Boolean(fieldErrors.website)}
                      aria-describedby={fieldErrors.website ? "error-lead-website" : undefined}
                      className={`bg-white border rounded-xl p-3.5 text-base sm:text-xs text-[#10111A] outline-none font-medium shadow-xs transition-all min-h-[44px] ${
                        fieldErrors.website
                          ? "border-[#C00030] focus:border-[#C00030] focus:ring-2 focus:ring-[#C00030]/20"
                          : "border-[#DDD5FF] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25"
                      }`}
                      disabled={loading}
                    />
                    {fieldErrors.website && (
                      <p id="error-lead-website" role="alert" className="text-[11px] text-[#C00030] font-medium">
                        {fieldErrors.website}
                      </p>
                    )}
                  </div>

                  {/* Industry Category */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-industry" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Category / Industry
                    </label>
                    <select
                      id="lead-industry"
                      name="industry"
                      value={industryKey}
                      onChange={(e) => setIndustryKey(e.target.value)}
                      className="bg-white border border-[#DDD5FF] rounded-xl py-3.5 pl-3.5 pr-9 text-base sm:text-xs text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25 outline-none cursor-pointer shadow-xs transition-all min-h-[44px] w-full truncate"
                      disabled={loading}
                    >
                      {INDUSTRY_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Capability Focus */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-service" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Capability Focus
                    </label>
                    <select
                      id="lead-service"
                      name="service"
                      value={serviceKey}
                      onChange={(e) => setServiceKey(e.target.value)}
                      className="bg-white border border-[#DDD5FF] rounded-xl py-3.5 pl-3.5 pr-9 text-base sm:text-xs text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25 outline-none cursor-pointer shadow-xs transition-all min-h-[44px] w-full truncate"
                      disabled={loading}
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Engagement Scope */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-budget" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Engagement Scope
                    </label>
                    <select
                      id="lead-budget"
                      name="budget"
                      value={budgetKey}
                      onChange={(e) => setBudgetKey(e.target.value)}
                      className="bg-white border border-[#DDD5FF] rounded-xl py-3.5 pl-3.5 pr-9 text-base sm:text-xs text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25 outline-none cursor-pointer shadow-xs transition-all min-h-[44px] w-full truncate"
                      disabled={loading}
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Primary Objective */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lead-goal" className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                      Primary Objective
                    </label>
                    <select
                      id="lead-goal"
                      name="goal"
                      value={goalKey}
                      onChange={(e) => setGoalKey(e.target.value)}
                      className="bg-white border border-[#DDD5FF] rounded-xl py-3.5 pl-3.5 pr-9 text-base sm:text-xs text-[#10111A] focus:border-[#6B7BFF] focus:ring-2 focus:ring-[#3545EE]/25 outline-none cursor-pointer shadow-xs transition-all min-h-[44px] w-full truncate"
                      disabled={loading}
                    >
                      {GOAL_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.key}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Action Controls */}
                  <div className="sm:col-span-2 mt-4 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={loading}
                      aria-busy={loading}
                      className="flex-1 py-4 min-h-[48px] rounded-xl font-display font-bold text-xs uppercase tracking-widest bg-[#10111A] text-white hover:bg-[#252838] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" aria-hidden="true" />
                          <span>Submitting Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Start the Conversation</span>
                          <ArrowRight className="w-4 h-4 text-white" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    {isFormDirty && (
                      <button
                        type="button"
                        onClick={handleReset}
                        disabled={loading}
                        className="px-5 py-4 min-h-[48px] rounded-xl font-display font-semibold text-xs uppercase tracking-wider bg-white border border-[#DDD5FF] text-[#5F6475] hover:text-[#10111A] hover:border-[#6B7BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center p-8 flex flex-col items-center justify-center gap-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-600 shadow-sm">
                    <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#10111A]">
                    Inquiry Received
                  </h3>
                  <p className="text-sm text-[#5F6475] max-w-md font-light leading-relaxed">
                    Thank you, <span className="text-[#10111A] font-semibold">{name}</span>. Your project inquiry for <span className="text-[#10111A] font-semibold">{company}</span> has been durably recorded.
                  </p>
                  {confirmedLeadId && (
                    <div className="mt-2 font-mono text-[11px] text-[#5F6475] uppercase tracking-wider bg-white border border-[#DDD5FF] px-3 py-1 rounded-md shadow-xs">
                      CONFIRMATION REF: {confirmedLeadId.slice(0, 18)}...
                    </div>
                  )}
                  {isMockPersisted && (
                    <div className="mt-2 font-mono text-[11px] text-amber-700 uppercase tracking-widest bg-amber-50 border border-amber-200 px-3 py-1 rounded-full font-bold">
                      TEST HARNESS // MOCK PERSISTED
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-4 px-6 py-2.5 min-h-[44px] rounded-full font-display text-xs font-bold uppercase tracking-wider bg-white border border-[#DDD5FF] text-[#10111A] hover:border-[#6B7BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
