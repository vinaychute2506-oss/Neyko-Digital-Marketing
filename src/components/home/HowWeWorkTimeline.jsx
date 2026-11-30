"use client";
import React from "react";
import SectionHeading from "../ui/SectionHeading";
import { MotionStagger, MotionStaggerItem } from "../ui/MotionPrimitives";
import { neykoMethod } from "@/data/services";

export default function HowWeWorkTimeline() {
  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="method">
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="04 // THE NEYKO METHOD"
          title="Clear thinking. Decisive execution."
          description="A practical five-stage system that connects the brief to the business outcome—from initial discovery to continuous iteration."
        />

        {/* Five-Stage Responsive Sequence */}
        <MotionStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative" stagger={0.08}>
          {neykoMethod.map((step) => (
            <MotionStaggerItem key={step.num}>
              <div
                className="h-full p-6 md:p-7 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[220px] shadow-[0_8px_30px_rgba(105,91,180,0.05)] hover:shadow-[0_16px_42px_rgba(105,91,180,0.11)] hover:-translate-y-1 hover:border-[#6B7BFF]/35 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-xs text-[#4D5EF6] font-bold tracking-widest">
                      {step.phase}
                    </span>
                    <span className="font-display text-xs font-black text-[#5F6475] px-2.5 py-0.5 rounded-full bg-[#F1F0FC] border border-[#DDD5FF]">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#10111A] mb-2 group-hover:text-[#4D5EF6] transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#5F6475] leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}
