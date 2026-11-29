import React from "react";
import ContactForm from "@/components/home/ContactForm";

export const metadata = {
  title: "Contact NEYKO — Let's Build What's Next",
  description: "Creative thinking. Connected technology. Sustainable momentum. A stronger next chapter starts with a conversation.",
  alternates: { canonical: "https://neyko.com/contact" },
  openGraph: {
    title: "Contact NEYKO — Let's Build What's Next",
    description: "Creative thinking. Connected technology. Sustainable momentum. A stronger next chapter starts with a conversation.",
    url: "https://neyko.com/contact",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

export default async function ContactPage({ searchParams }) {
  const sp = await searchParams;
  const initialIndustry = sp?.category || sp?.industry;
  const initialService = sp?.service;

  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] pt-8 pb-14 md:pt-12 md:pb-20 relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 text-center mb-4 md:mb-6 relative z-10">
        <span className="font-display text-xs text-[#4D5EF6] uppercase tracking-[0.2em] font-bold block mb-2">
          {"// START A CONVERSATION"}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#10111A] tracking-tight">
          Let&apos;s Build What&apos;s Next.
        </h1>
        <p className="text-[#5F6475] text-xs sm:text-sm md:text-base font-light mt-2.5 max-w-xl mx-auto leading-relaxed">
          Creative thinking. Connected technology. Sustainable momentum. Tell us about your goals and what you want to build next.
        </p>
      </div>

      <ContactForm
        key={`${initialIndustry || "default"}-${initialService || "default"}`}
        initialIndustry={initialIndustry}
        initialService={initialService}
        standalone={true}
      />
    </div>
  );
}
