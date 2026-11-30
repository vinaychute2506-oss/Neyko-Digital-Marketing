"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight, Check } from "lucide-react";
import dynamic from "next/dynamic";
import SectionHeading from "../ui/SectionHeading";
import { services } from "@/data/services";

const ServiceVisualsCanvas = dynamic(() => import("./ServiceVisualsCanvas"), {
  ssr: false,
  loading: () => <div className="h-[100px] flex items-center justify-center opacity-30 text-xs font-display">Loading Visual...</div>
});

export default function ServicesSection() {
  const [expandedId, setExpandedId] = useState("growth-performance");

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="services">
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="02 // WHAT WE DO"
          title="Four capabilities. One connected plan."
          description="Performance marketing, brand and social, content production, and digital and data foundations — built to work as one connected growth system."
        />

        {/* Four Primary Capabilities Accordions */}
        <div className="flex flex-col gap-4">
          {services.map((service) => {
            const isOpen = expandedId === service.id;

            return (
              <div
                key={service.id}
                className={`rounded-3xl border transition-all duration-500 overflow-hidden backdrop-blur-xl ${
                  isOpen
                    ? "bg-white/95 border-white shadow-[0_16px_45px_rgba(105,91,180,0.1)] ring-1 ring-[#6B7BFF]/20"
                    : "bg-white/70 border-white/85 shadow-[0_4px_20px_rgba(105,91,180,0.04)] hover:bg-white/90 hover:shadow-[0_8px_30px_rgba(105,91,180,0.08)]"
                }`}
              >
                {/* Accordion Trigger Row */}
                <button
                  id={`capability-trigger-${service.id}`}
                  type="button"
                  onClick={() => toggleExpand(service.id)}
                  className="w-full text-left py-6 px-6 md:px-8 flex items-center justify-between gap-6 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 rounded-2xl min-h-[64px]"
                  aria-expanded={isOpen}
                  aria-controls={`capability-panel-${service.id}`}
                >
                  <div className="flex items-center gap-4 md:gap-8">
                    <span className={`font-display text-xs md:text-sm font-bold tracking-wider ${
                      isOpen ? "text-[#4D5EF6]" : "text-[#5F6475]"
                    }`}>
                      {service.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg md:text-2xl font-bold tracking-tight text-[#10111A]">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden md:inline text-xs text-[#5F6475] max-w-sm truncate font-light">
                      {service.shortDesc}
                    </span>
                    <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isOpen
                        ? "bg-[#10111A] text-white border-[#10111A] shadow-xs"
                        : "bg-white border-[#DDD5FF] text-[#5F6475] hover:border-[#6B7BFF] hover:text-[#4D5EF6]"
                    }`}>
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </div>
                </button>

                {/* Expanded Capability Details */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`capability-panel-${service.id}`}
                      role="region"
                      aria-labelledby={`capability-trigger-${service.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden border-t border-[#DDD5FF]/40 bg-gradient-to-b from-[#F6F5FF]/50 to-white/80"
                    >
                      <div className="px-4 sm:px-6 pb-6 md:pb-8 md:pl-20 md:pr-10 grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 pt-4 md:pt-6">
                        {/* Left: Positioning & Real Service Scope */}
                        <div className="lg:col-span-7 flex flex-col justify-between gap-5 md:gap-6">
                          <div>
                            <p className="font-display text-xs uppercase tracking-widest text-[#4D5EF6] font-bold mb-2">
                              {service.headline}
                            </p>
                            <p className="text-xs sm:text-sm md:text-base text-[#5F6475] font-light leading-relaxed mb-4 md:mb-6">
                              {service.description}
                            </p>

                            <div>
                              <span className="font-display text-[11px] uppercase tracking-wider text-[#10111A] block mb-2.5 md:mb-3.5 font-bold">
                                Supported Capabilities Include:
                              </span>
                              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                                {service.subServices.map((sub, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-2 text-xs text-[#5F6475] font-light">
                                    <div className="w-3.5 h-3.5 rounded-full bg-[#6B7BFF]/10 flex items-center justify-center shrink-0 mt-0.5">
                                      <Check className="w-2.5 h-2.5 text-[#4D5EF6]" aria-hidden="true" />
                                    </div>
                                    <span className="leading-snug">{sub}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-3.5 md:pt-4 border-t border-[#DDD5FF]/40 flex flex-wrap items-center justify-between gap-4">
                            <Link
                              href={`/services/${service.id}`}
                              className="inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#10111A] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-full px-1 py-2 xl:py-0 min-h-[44px] xl:min-h-0 transition-colors group cursor-pointer font-bold"
                            >
                              Explore {service.title}
                              <div className="w-6 h-6 rounded-full bg-[#10111A] text-white flex items-center justify-center group-hover:bg-[#4D5EF6] transition-colors">
                                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                              </div>
                            </Link>
                          </div>
                        </div>

                        {/* Right: Operating Model & Palette-Compliant 3D Accent */}
                        <div className="lg:col-span-5 flex flex-col gap-3.5 md:gap-4 bg-white/90 border border-white/95 p-4 sm:p-6 rounded-2xl shadow-[0_8px_30px_rgba(105,91,180,0.06)]">
                          <div className="rounded-xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] to-[#F1F0FC] border border-[#DDD5FF]/60 p-1.5 h-[96px] md:h-[110px] flex items-center justify-center">
                            <ServiceVisualsCanvas serviceId={service.id} />
                          </div>

                          <div className="flex items-center justify-between mt-0.5">
                            <span className="font-display text-[11px] uppercase tracking-widest text-[#10111A] font-bold">
                              {service.frameworkTitle}
                            </span>
                            <span className="text-[11px] font-display text-[#4D5EF6] bg-[#6B7BFF]/10 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                              Framework
                            </span>
                          </div>

                          <div className="flex flex-col gap-2.5 mt-0.5">
                            {service.frameworkSteps.map((stepObj) => (
                              <div key={stepObj.step} className="border-b border-[#DDD5FF]/40 pb-2 last:border-b-0 last:pb-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="font-mono text-[11px] font-bold text-[#4D5EF6]">{stepObj.step}</span>
                                  <span className="text-xs font-display font-bold text-[#10111A]">{stepObj.label}</span>
                                </div>
                                <p className="text-[11px] text-[#5F6475] font-light leading-snug">{stepObj.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
