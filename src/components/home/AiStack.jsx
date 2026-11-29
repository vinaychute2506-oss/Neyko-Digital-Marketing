"use client";
import React from "react";
import Link from "next/link";
import { Cpu, Code2, Target, Film, Share2, Workflow, ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { disciplines } from "@/data/services";

const disciplineIcons = [Cpu, Code2, Target, Film, Share2, Workflow];

export default function AiStack() {
  return (
    <section className="py-24 md:py-32 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="disciplines">
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionHeading
          tag="03 // THE SIX DISCIPLINES"
          title="Built to work better together."
          description="Our broader expertise spans six interconnected disciplines—each feeding directly into our four primary client capabilities rather than operating in silos."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {disciplines.map((item, idx) => {
            const Icon = disciplineIcons[idx % disciplineIcons.length];
            return (
              <Link
                key={item.num}
                href={item.href}
                className="p-7 md:p-8 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[225px] shadow-[0_8px_30px_rgba(105,91,180,0.05)] hover:shadow-[0_16px_45px_rgba(105,91,180,0.1)] hover:border-white transition-all duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
              >
                <div>
                  <div className="flex justify-between items-center mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4D8DFF]/10 to-[#8B5CF6]/15 border border-[#DDD5FF] flex items-center justify-center text-[#4D5EF6] group-hover:scale-105 transition-transform duration-300 shadow-xs">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-[10px] uppercase tracking-wider text-[#4D5EF6] bg-[#6B7BFF]/10 px-2.5 py-1 rounded-full font-bold">
                      {item.num}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#10111A] mb-2 group-hover:text-[#4D5EF6] transition-colors flex items-center justify-between gap-2">
                    <span>{item.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#5F6475] opacity-0 group-hover:opacity-100 group-hover:text-[#4D5EF6] transition-all shrink-0" />
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5F6475] leading-relaxed font-light mb-5">
                    {item.desc}
                  </p>
                </div>

                <div className="border-t border-[#DDD5FF]/40 pt-3.5 font-display text-[10px] uppercase tracking-wider text-[#5F6475]">
                  Supports: <span className="text-[#10111A] font-semibold">{item.supportsCapability}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
