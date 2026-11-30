"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight, Film, Camera, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { MotionReveal } from "../ui/MotionPrimitives";

const socialPhases = [
  { num: "01", title: "ATTRACT", desc: "Hooks, relevance and platform discoverability." },
  { num: "02", title: "CONNECT", desc: "Personality, storytelling and community." },
  { num: "03", title: "CONVERT", desc: "Proof, offers and clear next actions." }
];

const contentPillars = [
  { icon: Film, title: "Campaign Films", desc: "Ideas, shot plans and edit direction." },
  { icon: Camera, title: "Product Visuals", desc: "Photography, art direction and design." },
  { icon: Sparkles, title: "Social-First Reels", desc: "Stories made for attention and recall." }
];

export default function BrandSocialContentSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F6F5FF] border-t border-white/60 relative z-10 overflow-hidden scroll-mt-24 md:scroll-mt-32" id="brand-content">
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Narrative + Combined Capabilities */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <SectionHeading
              tag="06 // BRAND, SOCIAL & CONTENT"
              title="Make something worth watching."
              description="Not just more content. We turn brand priorities into consistent, platform-native storytelling and production where the idea becomes the asset."
              className="mb-0"
            />

            {/* Two Balanced Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Brand & Social (02) */}
              <div className="p-6 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(105,91,180,0.05)] flex flex-col justify-between gap-5">
                <div>
                  <span className="font-display text-[11px] uppercase tracking-widest text-[#7234E8] font-bold block mb-2">
                    02 // BRAND &amp; SOCIAL
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#10111A] mb-3">
                    Turn brand priorities into content that works.
                  </h3>
                  <div className="flex flex-col gap-3">
                    {socialPhases.map((p) => (
                      <div key={p.num} className="border-b border-[#DDD5FF]/40 pb-2 last:border-b-0 last:pb-0">
                        <span className="font-display text-xs font-bold text-[#10111A]">
                          {p.num} / {p.title}
                        </span>
                        <p className="text-[11px] text-[#5F6475] font-light mt-0.5">{p.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <Link
                  href="/services/brand-social"
                  className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider text-[#10111A] hover:text-[#4D5EF6] font-bold min-h-[44px] xl:min-h-0 py-1.5"
                >
                  Brand &amp; Social <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Content Production (03) */}
              <div className="p-6 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(105,91,180,0.05)] flex flex-col justify-between gap-5">
                <div>
                  <span className="font-display text-[11px] uppercase tracking-widest text-[#4D5EF6] font-bold block mb-2">
                    03 // CONTENT PRODUCTION
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#10111A] mb-3">
                    The idea becomes the asset.
                  </h3>
                  <div className="flex flex-col gap-3">
                    {contentPillars.map((c) => {
                      const Icon = c.icon;
                      return (
                        <div key={c.title} className="flex items-start gap-2.5 border-b border-[#DDD5FF]/40 pb-2 last:border-b-0 last:pb-0">
                          <Icon className="w-3.5 h-3.5 text-[#4D5EF6] shrink-0 mt-0.5" aria-hidden="true" />
                          <div>
                            <span className="font-display text-xs font-bold text-[#10111A] block">{c.title}</span>
                            <span className="text-[11px] text-[#5F6475] font-light">{c.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <Link
                  href="/services/content-production"
                  className="inline-flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider text-[#10111A] hover:text-[#4D5EF6] font-bold min-h-[44px] xl:min-h-0 py-1.5"
                >
                  Content Production <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Mockup Frame Reflecting Portfolio p. 10 */}
          <MotionReveal className="lg:col-span-5 flex justify-center" delay={0.12}>
            <div className="w-full max-w-sm rounded-3xl border border-white/95 bg-white/85 backdrop-blur-xl p-6 shadow-[0_18px_50px_rgba(105,91,180,0.1)] hover:shadow-[0_24px_60px_rgba(105,91,180,0.14)] hover:-translate-y-1 transition-all duration-500 relative">
              {/* Mockup Header */}
              <div className="flex items-center justify-between border-b border-[#DDD5FF]/50 pb-3.5 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4D8DFF] to-[#8B5CF6]" />
                  <div>
                    <p className="font-display text-xs font-bold text-[#10111A]">@neyko.creative</p>
                    <p className="text-[11px] text-[#5F6475]">Brand Presence Concept</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#4D5EF6] bg-[#6B7BFF]/10 px-2 py-0.5 rounded-full font-bold">
                  CONCEPTUAL
                </span>
              </div>

              {/* Editorial Card Canvas */}
              <div className="rounded-2xl bg-[#10111A] text-white p-7 mb-4 relative overflow-hidden min-h-[210px] flex flex-col justify-between">
                <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#6B7BFF]/30 blur-2xl pointer-events-none" />
                <div className="absolute -left-6 bottom-0 w-28 h-28 rounded-full bg-[#8B5CF6]/25 blur-xl pointer-events-none" />
                <div className="flex gap-1.5 relative z-10">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-1 h-12 rounded-full bg-gradient-to-b from-[#4D8DFF] to-[#8B5CF6] opacity-75 transform -skew-x-12"
                    />
                  ))}
                </div>
                <div className="relative z-10 mt-6">
                  <p className="font-display text-2xl font-black tracking-tight leading-none">
                    IDEAS <br /> IN MOTION.
                  </p>
                  <p className="text-[11px] text-white/70 font-light mt-2">
                    A recognisable voice. Better formats. Stronger consistency.
                  </p>
                </div>
              </div>

              {/* Caption Row */}
              <div className="flex items-center justify-between text-xs text-[#5F6475]">
                <span className="font-light">Content with a point of view.</span>
                <span className="font-display text-[11px] font-bold uppercase tracking-wider text-[#10111A] bg-[#F1F0FC] px-2.5 py-1 rounded-full border border-[#DDD5FF]">
                  Brand Consistency
                </span>
              </div>
            </div>
          </MotionReveal>

        </div>
      </div>
    </section>
  );
}
