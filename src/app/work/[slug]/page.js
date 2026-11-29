import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import JsonLd from "@/components/seo/JsonLd";
import { projects } from "@/data/projects";

export const dynamicParams = false;

const CAPABILITY_ROUTES = {
  "Growth & Performance": "/services/growth-performance",
  "Brand & Social": "/services/brand-social",
  "Content Production": "/services/content-production",
  "Digital & Data": "/services/digital-data"
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  const canonical = `https://neyko.com/work/${slug}`;
  return {
    title: `${project.brand} — Selected Work — NEYKO`,
    description: project.summary,
    alternates: { canonical },
    openGraph: {
      title: `${project.brand} — Selected Work — NEYKO`,
      description: project.summary,
      url: canonical,
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${project.brand} — Selected Work — NEYKO`,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const projectIdx = projects.findIndex((p) => p.id === slug);

  if (projectIdx === -1) {
    notFound();
  }

  const project = projects[projectIdx];
  const prevProject = projects[(projectIdx - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIdx + 1) % projects.length];

  const primaryCapHref = CAPABILITY_ROUTES[project.capabilitiesApplied[0]] || "/services/brand-social";
  const primaryServiceSlug = primaryCapHref.replace("/services/", "");

  const workSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.brand} — ${project.title}`,
    description: project.summary,
    url: `https://neyko.com/work/${project.id}`,
    creator: {
      "@type": "Organization",
      name: "NEYKO",
      url: "https://neyko.com",
    },
    keywords: project.tags.join(", "),
  };

  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 relative overflow-hidden">
      <JsonLd data={workSchema} />
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        {/* Back Link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-display text-[#5F6475] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md px-1 py-1.5 min-h-[36px] transition-colors uppercase tracking-widest mb-8 group font-semibold"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" /> Back to Selected Work
        </Link>

        {/* Section Heading */}
        <SectionHeading
          as="h1"
          tag={`Selected Work // ${project.num} — ${project.category}`}
          title={project.brand}
          description={project.title}
        />

        {/* Conceptual Direction Banner */}
        <div className={`rounded-3xl border border-white/95 bg-gradient-to-br ${project.accentBg} p-8 md:p-10 mb-10 shadow-[0_12px_40px_rgba(105,91,180,0.06)] flex flex-col md:flex-row md:items-center justify-between gap-6`}>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#5F6475] font-bold block mb-2">
              {project.conceptLabel}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-[#10111A] mb-3">
              {project.conceptTitle}
            </h2>
            <p className="text-sm text-[#5F6475] font-light max-w-xl leading-relaxed">
              {project.summary}
            </p>
          </div>
          <div
            className="w-20 h-20 rounded-3xl shrink-0 border-2 border-white shadow-md flex items-center justify-center"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          >
            <div className="w-8 h-8 rounded-full border-2 border-white/80" />
          </div>
        </div>

        {/* Focus Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {project.focusPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(105,91,180,0.05)]"
            >
              <span className="font-mono text-xs font-bold text-[#4D5EF6] block mb-2">
                0{idx + 1}
              </span>
              <h3 className="font-display text-base font-bold text-[#10111A] mb-2">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tags, Clickable Capabilities & Honest Conceptual Disclosure */}
        <div className="p-7 sm:p-8 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl flex flex-col gap-5 shadow-[0_8px_30px_rgba(105,91,180,0.05)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Compass className="w-4 h-4 text-[#4D5EF6] mr-1" aria-hidden="true" />
              <span className="font-display text-xs uppercase tracking-wider font-bold text-[#10111A]">
                Focus Tags:
              </span>
              {project.tags.map((t) => (
                <span key={t} className="text-xs text-[#5F6475] border border-[#DDD5FF] bg-white px-3 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Layers className="w-4 h-4 text-[#7234E8] mr-1" aria-hidden="true" />
              <span className="font-display text-xs uppercase tracking-wider font-bold text-[#10111A]">
                Related Capabilities:
              </span>
              {project.capabilitiesApplied.map((cap) => {
                const capHref = CAPABILITY_ROUTES[cap] || "/services";
                return (
                  <Link
                    key={cap}
                    href={capHref}
                    className="text-xs font-semibold text-[#3545EE] bg-[#6B7BFF]/10 hover:bg-[#6B7BFF]/20 px-3 py-1.5 min-h-[32px] inline-flex items-center gap-1 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
                  >
                    <span>{cap}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-[#5F6475] font-light border-t border-[#DDD5FF]/50 pt-4 leading-relaxed">
            * Portfolio Disclosure: This presentation documents conceptual creative, storefront and social direction from NEYKO&apos;s portfolio rather than third-party audited commercial campaign results.
          </p>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <MagneticButton href={`/contact?service=${primaryServiceSlug}`} className="px-8 py-3.5 text-xs uppercase tracking-wider font-bold">
            <span>Discuss a Project Like This</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </MagneticButton>
        </div>

        {/* Previous / Next Selected Work Switcher */}
        <div className="mt-14 pt-10 border-t border-[#DDD5FF]/70 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href={`/work/${prevProject.id}`}
            className="p-5 rounded-2xl border border-white/90 bg-white/75 hover:bg-white transition-all shadow-xs hover:shadow-md flex items-center justify-between gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
          >
            <div className="flex items-center gap-3">
              <ArrowLeft className="w-4 h-4 text-[#5F6475] group-hover:-translate-x-1 group-hover:text-[#4D5EF6] transition-all shrink-0" aria-hidden="true" />
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#5F6475] block">Previous Work</span>
                <span className="font-display text-sm font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors">{prevProject.brand}</span>
              </div>
            </div>
          </Link>

          <Link
            href={`/work/${nextProject.id}`}
            className="p-5 rounded-2xl border border-white/90 bg-white/75 hover:bg-white transition-all shadow-xs hover:shadow-md flex items-center justify-end gap-4 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE]"
          >
            <div className="flex items-center gap-3 text-right">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-[#5F6475] block">Next Work</span>
                <span className="font-display text-sm font-bold text-[#10111A] group-hover:text-[#4D5EF6] transition-colors">{nextProject.brand}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#5F6475] group-hover:translate-x-1 group-hover:text-[#4D5EF6] transition-all shrink-0" aria-hidden="true" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
