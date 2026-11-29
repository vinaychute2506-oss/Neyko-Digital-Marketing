import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight, Briefcase } from "lucide-react";

export const metadata = {
  title: "Careers — NEYKO",
  description: "General inquiries and portfolio introductions for working with NEYKO.",
  alternates: { canonical: "https://neyko.com/careers" },
  openGraph: {
    title: "Careers — NEYKO",
    description: "General inquiries and portfolio introductions for working with NEYKO.",
    url: "https://neyko.com/careers",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

export default function CareersPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-3xl text-center relative z-10">
        <SectionHeading
          as="h1"
          tag="// CAREERS"
          title="Work with NEYKO."
          description="General introductions for strategists, creatives, media buyers, web builders and automation practitioners."
          className="mx-auto"
        />

        <div className="border border-white/90 bg-white/80 backdrop-blur-xl p-8 md:p-12 rounded-3xl mt-8 shadow-[0_12px_40px_rgba(105,91,180,0.06)]">
          <div className="w-12 h-12 rounded-2xl bg-[#6B7BFF]/10 text-[#4D5EF6] flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-lg font-bold text-[#10111A] mb-2">
            No active openings listed right now
          </h2>
          <p className="text-xs md:text-sm text-[#5F6475] max-w-md mx-auto leading-relaxed font-light mb-8">
            We do not currently have published role vacancies. For general introductions or collaboration inquiries, you can reach us through the contact page.
          </p>

          <MagneticButton href="/contact" className="px-8 py-3.5 text-xs uppercase tracking-wider font-bold">
            General Inquiry <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
