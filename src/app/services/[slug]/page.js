import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import JsonLd from "@/components/seo/JsonLd";
import PaidMediaPlaybook from "@/components/services/PaidMediaPlaybook";
import { services } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const canonical = `https://neyko.com/services/${slug}`;
  return {
    title: `${service.title} — NEYKO`,
    description: service.shortDesc,
    alternates: { canonical },
    openGraph: {
      title: `${service.title} — NEYKO`,
      description: service.shortDesc,
      url: canonical,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${service.title} — NEYKO`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const service = services.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const otherCapabilities = services.filter((s) => s.id !== service.id);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDesc,
    url: `https://neyko.com/services/${service.id}`,
    provider: {
      "@type": "Organization",
      name: "NEYKO",
      url: "https://neyko.com",
    },
  };

  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 relative overflow-hidden">
      <JsonLd data={serviceSchema} />
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        {/* Back Link */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-display text-[#5F6475] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md px-1 py-1.5 min-h-[44px] xl:min-h-[36px] transition-colors uppercase tracking-widest mb-8 group font-semibold"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" /> Back to Capabilities
        </Link>

        {/* Section Heading */}
        <SectionHeading
          as="h1"
          tag={`Capability // ${service.num}`}
          title={service.title}
          description={service.headline}
        />

        {/* Split Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-10 items-start">
          {/* Scope & Supported Deliverables */}
          <div className="lg:col-span-7 p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl flex flex-col gap-6 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
            <h2 className="font-display text-lg font-bold text-[#10111A] uppercase tracking-wider">
              Capability Overview
            </h2>
            <p className="text-sm md:text-base text-[#5F6475] leading-relaxed font-light">
              {service.description}
            </p>

            <div className="border-t border-[#DDD5FF]/40 pt-6 mt-2">
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-[#10111A] mb-4">
                Supported Services &amp; Deliverables
              </h3>
              <ul className="flex flex-col gap-3">
                {service.subServices.map((sub, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#5F6475] font-light">
                    <div className="w-4 h-4 rounded-full bg-[#6B7BFF]/10 text-[#4D5EF6] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" aria-hidden="true" />
                    </div>
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#DDD5FF]/40 pt-5 flex flex-wrap items-center gap-2">
              <span className="font-display text-[11px] uppercase tracking-wider text-[#5F6475] font-bold mr-1">
                Supporting Disciplines:
              </span>
              {service.connectedDisciplines.map((disc) => (
                <span key={disc} className="text-[11px] font-display font-semibold text-[#4D5EF6] bg-[#6B7BFF]/10 px-3 py-1 rounded-full">
                  {disc}
                </span>
              ))}
            </div>
          </div>

          {/* Operating Model / Framework Steps */}
          <div className="lg:col-span-5 flex flex-col gap-4 p-7 md:p-8 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#4D5EF6]">
              Operating Approach
            </span>
            <h2 className="font-display text-xl font-bold text-[#10111A]">
              {service.frameworkTitle}
            </h2>
            <p className="text-xs text-[#5F6475] font-light leading-relaxed mb-2">
              {service.frameworkSubtitle}
            </p>

            <div className="flex flex-col gap-3.5">
              {service.frameworkSteps.map((stepObj) => (
                <div key={stepObj.step} className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#DDD5FF]/70">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[11px] font-bold text-[#4D5EF6]">{stepObj.step}</span>
                    <span className="font-display text-sm font-bold text-[#10111A]">{stepObj.label}</span>
                  </div>
                  <p className="text-xs text-[#5F6475] font-light leading-relaxed">{stepObj.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Meta Ads & Google Ads Playbooks (Growth & Performance) */}
        <PaidMediaPlaybook channels={service.channels} />

        {/* Bottom Conversation CTA */}
        <div className="border border-white/90 bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-10 mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
          <div className="text-left">
            <h2 className="font-display text-lg font-bold text-[#10111A]">
              Interested in {service.title}?
            </h2>
            <p className="text-xs text-[#5F6475] font-light mt-1">
              Share your priorities to start a tailored conversation with our team.
            </p>
          </div>

          <MagneticButton href={`/contact?service=${service.id}`} className="px-7 py-3 text-xs uppercase tracking-wider font-bold shrink-0">
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Cross-Capability Navigation */}
        <div className="mt-14 pt-10 border-t border-[#DDD5FF]/70">
          <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-bold block mb-5">
            Explore Other Capabilities
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherCapabilities.map((other) => (
              <Link
                key={other.id}
                href={`/services/${other.id}`}
                className="p-5 rounded-2xl border border-white/90 bg-white/75 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-[#4D5EF6] block mb-1">
                    {other.num}
                  </span>
                  <h3 className="font-display text-sm font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors">
                    {other.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-display uppercase tracking-wider text-[#5F6475] group-hover:text-[#4D5EF6] font-semibold">
                  View Capability <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
