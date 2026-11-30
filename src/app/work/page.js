import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectVisualDirection from "@/components/work/ProjectVisualDirection";
import { projects, additionalFormats } from "@/data/projects";

export const metadata = {
  title: "Selected Work — NEYKO",
  description: "Explore selected creative and digital work for Crèmevora, WAAK, Aadil Fragrances, plus hospitality, travel, fitness and events formats.",
  alternates: { canonical: "https://neyko.com/work" },
  openGraph: {
    title: "Selected Work — NEYKO",
    description: "Explore selected creative and digital work for Crèmevora, WAAK, Aadil Fragrances, plus hospitality, travel, fitness and events formats.",
    url: "https://neyko.com/work",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

export default function WorkIndexPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        {/* Heading */}
        <SectionHeading
          as="h1"
          tag="// SELECTED PROJECT WORK"
          title="Different brands. One standard."
          description="A look at selected creative and digital direction across consumer brands and online experiences. Visual previews highlight conceptual creative direction rather than reported sales performance."
        />

        {/* Selected Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/work/${project.id}`}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl p-8 md:p-10 min-h-[340px] shadow-[0_10px_35px_rgba(105,91,180,0.06)] hover:shadow-[0_16px_45px_rgba(105,91,180,0.12)] hover:border-white transition-all duration-500 ${
                idx === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-5">
                  <div>
                    <span className="font-display text-[11px] uppercase tracking-wider text-[#4D5EF6] font-bold">
                      {project.num} {"//"} {project.category}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-black text-[#10111A] mt-1 group-hover:text-[#4D5EF6] transition-colors">
                      {project.brand}
                    </h2>
                  </div>

                  <div className="w-10 h-10 rounded-full border border-[#DDD5FF] bg-white text-[#5F6475] group-hover:text-white group-hover:bg-[#10111A] group-hover:border-[#10111A] transition-all duration-300 flex items-center justify-center shadow-xs shrink-0">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>

                <p className="text-sm md:text-base text-[#5F6475] leading-relaxed font-light mb-6 max-w-2xl">
                  {project.summary}
                </p>

                <div className={`rounded-2xl border border-[#DDD5FF]/60 bg-gradient-to-br ${project.accentBg} p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6`}>
                  <div>
                    <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-bold block mb-1">
                      Visual Direction (Conceptual)
                    </span>
                    <p className="font-display text-lg font-black text-[#10111A]">
                      {project.conceptTitle}
                    </p>
                  </div>
                  <ProjectVisualDirection
                    projectId={project.id}
                    conceptTitle={project.conceptTitle}
                    compact
                  />
                </div>
              </div>

              <div className="border-t border-[#DDD5FF]/40 pt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[11px] text-[#5F6475] border border-[#DDD5FF] bg-white px-2.5 py-0.5 rounded-full font-medium shadow-2xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#5F6475] font-semibold">
                  {project.conceptLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* 04 // Additional Formats Section */}
        <div className="mt-16 pt-12 border-t border-[#DDD5FF]/70">
          <SectionHeading
            as="h2"
            tag="04 // ADDITIONAL FORMATS"
            title="Flexible by category."
            description="The format changes. The obsession with clarity, aesthetics and relevance does not."
            className="mb-8"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {additionalFormats.map((cat) => (
              <Link
                key={cat.id}
                href={`/contact?category=${cat.categoryParam}`}
                className="p-6 rounded-2xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-xs hover:shadow-md transition-all group flex flex-col justify-between gap-4"
              >
                <div>
                  <div className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${cat.accentBar} mb-4`} />
                  <h3 className="font-display text-base font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#5F6475] font-light leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <span className="font-display text-[11px] uppercase tracking-wider font-bold text-[#4D5EF6]">
                  Start a Conversation →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
