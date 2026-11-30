import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services, disciplines } from "@/data/services";

export const metadata = {
  title: "Capabilities & Services — NEYKO",
  description: "Four primary capabilities in one connected plan: Growth & Performance, Brand & Social, Content Production, and Digital & Data.",
  alternates: { canonical: "https://neyko.com/services" },
  openGraph: {
    title: "Capabilities & Services — NEYKO",
    description: "Four primary capabilities in one connected plan: Growth & Performance, Brand & Social, Content Production, and Digital & Data.",
    url: "https://neyko.com/services",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

export default function ServicesIndexPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 relative overflow-hidden">
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        {/* Heading */}
        <SectionHeading
          as="h1"
          tag="// FOUR PRIMARY CAPABILITIES"
          title="Four capabilities. One connected plan."
          description="Four integrated capabilities connecting strategy, creative, media, technology and measurement through our five-stage method: Discover, Design, Build, Launch and Improve."
        />

        {/* Four Primary Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-8 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl flex flex-col justify-between min-h-[340px] shadow-[0_8px_30px_rgba(105,91,180,0.06)] hover:shadow-[0_16px_45px_rgba(105,91,180,0.1)] hover:border-white transition-all duration-300 group"
            >
              <div>
                <div className="flex justify-between items-center mb-5">
                  <span className="font-display text-xs text-[#4D5EF6] font-bold">
                    {service.num} {"//"}
                  </span>
                  <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] bg-[#F1F0FC] border border-[#DDD5FF] px-2.5 py-0.5 rounded-full font-semibold">
                    Primary Capability
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold text-[#10111A] mb-2 group-hover:text-[#4D5EF6] transition-colors">
                  {service.title}
                </h2>
                <p className="text-xs text-[#5F6475] leading-relaxed font-light mb-5">
                  {service.shortDesc}
                </p>

                <ul className="flex flex-col gap-2 mb-5 border-t border-[#DDD5FF]/40 pt-4">
                  {service.subServices.slice(0, 4).map((sub, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-[#5F6475] font-light">
                      <Check className="w-3.5 h-3.5 text-[#4D5EF6] shrink-0" aria-hidden="true" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/services/${service.id}`}
                className="mt-2 pt-2 inline-flex items-center gap-2 font-display text-xs uppercase tracking-widest text-[#10111A] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-full transition-colors cursor-pointer font-bold group min-h-[44px] xl:min-h-[28px]"
              >
                Explore {service.title} <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* Supporting Framework: Six Complementary Disciplines */}
        <div className="mt-20 pt-14 border-t border-[#DDD5FF]/70">
          <SectionHeading
            as="h2"
            tag="// SUPPORTING EXPERTISE"
            title="Built to work better together."
            description="Six interconnected disciplines support these four primary client capabilities rather than operating in separate agency silos."
            className="mb-10"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {disciplines.map((d) => (
              <Link
                key={d.num}
                href={d.href}
                className="p-6 rounded-2xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-xs hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[#4D5EF6]">{d.num}</span>
                  <span className="text-[11px] font-display text-[#5F6475] uppercase tracking-wider">
                    {d.supportsCapability}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors mb-1.5">
                  {d.title}
                </h3>
                <p className="text-xs text-[#5F6475] font-light leading-relaxed">
                  {d.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
