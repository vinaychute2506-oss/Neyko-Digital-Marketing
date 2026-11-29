import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Terms of Service — NEYKO",
  description: "General website terms and disclosure regarding conceptual portfolio visuals and illustrative previews.",
  alternates: { canonical: "https://neyko.com/terms" },
  openGraph: {
    title: "Terms of Service — NEYKO",
    description: "General website terms and disclosure regarding conceptual portfolio visuals and illustrative previews.",
    url: "https://neyko.com/terms",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-3xl relative z-10">
        <SectionHeading
          as="h1"
          tag="// WEBSITE INFORMATION"
          title="Terms of Service."
          description="General terms governing the use of this informational website."
        />

        <div className="border border-white/90 bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl mt-8 text-xs md:text-sm text-[#5F6475] leading-relaxed font-light flex flex-col gap-6 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">1. Informational Purpose</h2>
            <p>This website presents NEYKO&apos;s capabilities across strategy, creative, paid media, web/Shopify foundations, measurement and practical automation. Submitting an inquiry through the <Link href="/contact" className="text-[#3545EE] underline">Contact page</Link> initiates a conversation and does not establish an agency retainer or binding agreement.</p>
          </div>
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">2. Conceptual &amp; Illustrative Materials</h2>
            <p>Selected portfolio directions, signal diagrams and interactive planning previews displayed on this site are conceptual or illustrative frameworks showing how campaigns and digital experiences may be structured. They do not represent guaranteed future returns or third-party audited commercial results.</p>
          </div>
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">3. Intellectual Property</h2>
            <p>All brand marks, copy, layouts and visual elements presented on this website belong to their respective owners and are intended for informational review only. Client deliverables and IP ownership for commissioned work are governed separately by written project agreements.</p>
          </div>
          <div className="border-t border-[#DDD5FF]/60 pt-4 text-xs text-[#5F6475]">
            <p>
              <strong>Pre-Launch Note:</strong> Formal legal entity registration details, governing law/jurisdiction and official legal notice contact details should be inserted once confirmed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
