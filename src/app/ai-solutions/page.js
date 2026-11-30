import React from "react";
import AiEngine from "@/components/home/AiEngine";
import InteractiveDemo from "@/components/home/InteractiveDemo";

export const metadata = {
  title: "AI Solutions & Automation — NEYKO",
  description: "AI-powered ideation, smarter workflows and useful automation—applied where they save time or create an advantage.",
  alternates: { canonical: "https://neyko.com/ai-solutions" },
  openGraph: {
    title: "AI Solutions & Automation — NEYKO",
    description: "AI-powered ideation, smarter workflows and useful automation—applied where they save time or create an advantage.",
    url: "https://neyko.com/ai-solutions",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

export default function AiSolutionsPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-screen py-16 relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 text-center mb-4 relative z-10">
        <span className="font-display text-xs text-[#4D5EF6] uppercase tracking-[0.2em] font-bold block mb-2">
          {"// INTELLIGENT SYSTEMS"}
        </span>
        <h1 className="font-display text-4xl md:text-5xl font-black text-[#10111A] tracking-tight">
          AI Solutions &amp; Automation.
        </h1>
        <p className="text-[#5F6475] text-sm md:text-base font-light mt-3 max-w-2xl mx-auto leading-relaxed">
          Human strategy paired with practical AI assistants, smarter workflows and useful automation — connecting creative, media and measurement to save time and support better decisions.
        </p>
      </div>

      {/* Connected System & 3D Orbit */}
      <AiEngine standalone={true} />

      {/* Illustrative Planning Framework Preview */}
      <InteractiveDemo />
    </div>
  );
}
