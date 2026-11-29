import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Privacy Policy — NEYKO",
  description: "Overview of how inquiry details submitted through this website are collected and handled.",
  alternates: { canonical: "https://neyko.com/privacy" },
  openGraph: {
    title: "Privacy Policy — NEYKO",
    description: "Overview of how inquiry details submitted through this website are collected and handled.",
    url: "https://neyko.com/privacy",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-3xl relative z-10">
        <SectionHeading
          as="h1"
          tag="// WEBSITE INFORMATION"
          title="Privacy Policy."
          description="How contact inquiries submitted on this website are handled."
        />

        <div className="border border-white/90 bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl mt-8 text-xs md:text-sm text-[#5F6475] leading-relaxed font-light flex flex-col gap-6 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">1. Information You Provide</h2>
            <p>When you submit an inquiry through the <Link href="/contact" className="text-[#3545EE] underline">Contact page</Link>, we collect only the details you enter—such as your name, company or brand name, work email address, website URL, selected category, capability focus, engagement scope and primary objective.</p>
          </div>
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">2. How Information Is Used</h2>
            <p>Inquiry details are used solely to review your request and respond regarding a potential project or collaboration. We do not sell or rent submitted contact information to third parties.</p>
          </div>
          <div>
            <h2 className="text-[#10111A] font-semibold text-sm md:text-base mb-1">3. Inquiries &amp; Updates</h2>
            <p>If you wish to request updates to or deletion of an inquiry you previously submitted, please reach out through the <Link href="/contact" className="text-[#3545EE] underline">Contact page</Link>.</p>
          </div>
          <div className="border-t border-[#DDD5FF]/60 pt-4 text-xs text-[#5F6475]">
            <p>
              <strong>Pre-Launch Note:</strong> Formal legal entity registration details, governing jurisdiction and a dedicated privacy contact address should be confirmed and inserted prior to commercial launch.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
