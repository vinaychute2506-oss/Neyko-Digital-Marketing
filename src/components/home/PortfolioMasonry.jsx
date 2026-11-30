"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { MotionStagger, MotionStaggerItem } from "../ui/MotionPrimitives";
import { projects, additionalFormats } from "@/data/projects";

function ConceptualArtwork({ project }) {
  return (
    <div className={`rounded-2xl border border-[#DDD5FF]/60 bg-gradient-to-br ${project.accentBg} p-5 flex items-center justify-between gap-4 my-6`}>
      <div>
        <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-bold block mb-1">
          {project.brand}
        </span>
        <p className="font-display text-lg sm:text-xl font-black tracking-tight text-[#10111A]">
          {project.conceptTitle}
        </p>
      </div>
      <div
        className="w-12 h-12 rounded-2xl shrink-0 shadow-inner border border-white/80 flex items-center justify-center"
        style={{ backgroundColor: project.accent }}
        aria-hidden="true"
      >
        <div className="w-5 h-5 rounded-full border-2 border-white/80" />
      </div>
    </div>
  );
}

export default function PortfolioMasonry() {
  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="work">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            tag="08 // SELECTED PROJECT WORK"
            title="Different brands. One standard."
            description="Selected creative and digital directions—from premium consumer brands to responsive online experiences."
            className="mb-0"
          />
          <Link
            href="/work"
            className="shrink-0 inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#10111A] hover:text-[#4D5EF6] transition-colors border border-white/90 bg-white/80 rounded-full px-6 py-3 min-h-[44px] shadow-xs cursor-pointer font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
          >
            <span>View Selected Work</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Selected Projects Grid: Crèmevora, WAAK, Aadil Fragrances */}
        <MotionStagger className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14" stagger={0.09}>
          {projects.map((project, idx) => {
            const isWide = idx === 0;

            return (
              <MotionStaggerItem key={project.id} className={isWide ? "md:col-span-2" : ""}>
                <Link
                  href={`/work/${project.id}`}
                  className={`h-full group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl p-7 sm:p-9 min-h-[340px] transition-all duration-500 shadow-[0_12px_40px_rgba(105,91,180,0.06)] hover:shadow-[0_20px_50px_rgba(105,91,180,0.12)] hover:border-white hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] ${
                    isWide ? "bg-gradient-to-br from-white/95 via-white/85 to-[#F1F0FC]/70" : ""
                  }`}
                  data-cursor="VIEW"
                >
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-display text-[11px] uppercase tracking-[0.18em] text-[#4D5EF6] font-bold">
                        {project.num} {"//"} {project.category}
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl font-black text-[#10111A] mt-1 group-hover:text-[#4D5EF6] transition-colors duration-300">
                        {project.brand}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-[#DDD5FF] bg-white text-[#5F6475] group-hover:text-white group-hover:bg-[#10111A] group-hover:border-[#10111A] transition-all duration-300 flex items-center justify-center shadow-xs shrink-0">
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#5F6475] font-light mt-4 max-w-2xl leading-relaxed">
                    {project.summary}
                  </p>

                  <ConceptualArtwork project={project} />
                </div>

                <div className="border-t border-[#DDD5FF]/50 pt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[11px] text-[#5F6475] border border-[#DDD5FF] bg-white/90 px-3 py-1 rounded-full font-medium shadow-2xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] select-none font-semibold">
                    {project.conceptLabel}
                  </span>
                </div>
              </Link>
              </MotionStaggerItem>
            );
          })}
        </MotionStagger>

        {/* 04 // Additional Formats: Flexible By Category (Portfolio pp. 14, 18) */}
        <div className="rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl p-7 sm:p-9 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-display text-[11px] uppercase tracking-widest text-[#7234E8] font-bold block mb-1">
                04 // ADDITIONAL FORMATS — MORE WAYS WE CREATE
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-black text-[#10111A]">
                Flexible by category.
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#5F6475] font-light max-w-md">
              The format changes. The obsession with clarity, aesthetics and relevance does not.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalFormats.map((cat) => (
              <Link
                key={cat.id}
                href={`/contact?category=${cat.categoryParam}`}
                className="p-5 rounded-2xl border border-[#DDD5FF]/70 bg-[#F6F5FF]/70 hover:bg-white transition-all duration-300 flex flex-col justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
              >
                <div>
                  <div className={`h-1.5 w-16 rounded-full bg-gradient-to-r ${cat.accentBar} mb-4`} />
                  <h4 className="font-display text-sm font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors">
                    {cat.title}
                  </h4>
                  <p className="text-xs text-[#5F6475] font-light mt-1 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <span className="text-[11px] font-display uppercase tracking-wider font-bold text-[#4D5EF6] inline-flex items-center gap-1">
                  Discuss Project <ArrowUpRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
