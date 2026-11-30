import React from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowRight, Compass, Layers, Check } from "lucide-react";
import { neykoMethod } from "@/data/services";

export const metadata = {
  title: "About NEYKO — One Partner. Every Touchpoint.",
  description: "An integrated partner for ambitious brands—bringing strategy, creative, media, technology and measurement into one focused operating model.",
  alternates: { canonical: "https://neyko.com/about" },
  openGraph: {
    title: "About NEYKO — One Partner. Every Touchpoint.",
    description: "An integrated partner for ambitious brands—bringing strategy, creative, media, technology and measurement into one focused operating model.",
    url: "https://neyko.com/about",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NEYKO — A.I. Tech. Growth. Everything." }],
  },
};

const operatingPillars = [
  { num: "01", title: "Strategy", desc: "Find the opportunity. Set the direction." },
  { num: "02", title: "Creative", desc: "Build the story and the assets that carry it." },
  { num: "03", title: "Media", desc: "Put the right message in front of the right audience." },
  { num: "04", title: "Measurement", desc: "Understand what works. Improve what comes next." }
];

const thinkMakeGrow = [
  { label: "THINK", desc: "Positioning, insights and an actionable plan." },
  { label: "MAKE", desc: "Design, content and digital experiences with purpose." },
  { label: "GROW", desc: "Campaigns, learning loops and continuous improvement." }
];

export default function AboutPage() {
  return (
    <div className="bg-[#F6F5FF] min-h-[85vh] py-20 relative overflow-hidden">
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-96 h-96 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        {/* Intro */}
        <SectionHeading
          as="h1"
          tag="// WHO WE ARE"
          title="One partner. Every touchpoint."
          description="An integrated partner for ambitious brands. NEYKO brings performance marketing, brand content and digital foundations into one focused operating model—helping teams move from disconnected activity to work with clear commercial purpose."
        />

        {/* 4 Operating Levers Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 mb-12">
          {operatingPillars.map((item) => (
            <div key={item.num} className="p-6 rounded-2xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-xs">
              <span className="font-mono text-[11px] font-bold text-[#4D5EF6] block mb-2">
                {item.num} {"//"} {item.title.toUpperCase()}
              </span>
              <p className="text-xs sm:text-sm text-[#5F6475] font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Point of View Split: The Story + The System */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          <div className="p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl flex flex-col justify-between shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#8B5CF6]/10 text-[#7234E8] flex items-center justify-center mb-6">
                <Compass className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#7234E8] block mb-1">
                The NEYKO Point of View
              </span>
              <h2 className="font-display text-xl font-bold text-[#10111A] mb-4">
                Good marketing is a connected system.
              </h2>
              <p className="text-sm text-[#5F6475] leading-relaxed font-light mb-5">
                We connect what a brand says, how it looks, where it appears and what people do next. The story earns attention. The experience builds trust. The media turns intent into measurable action.
              </p>
              <ul className="flex flex-col gap-2.5 text-xs text-[#10111A] font-medium">
                {["Brand strategy & positioning", "Content & editorial calendars", "Creative direction & visual systems", "Platform-native social presence"].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#7234E8]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-[#DDD5FF]/50 text-[11px] font-mono text-[#7234E8] font-semibold uppercase tracking-wider">
              01 // THE STORY
            </div>
          </div>

          <div className="p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl flex flex-col justify-between shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#4D8DFF]/10 text-[#1A60E0] flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" aria-hidden="true" />
              </div>
              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[#1A60E0] block mb-1">
                One Joined-Up Growth Partner
              </span>
              <h2 className="font-display text-xl font-bold text-[#10111A] mb-4">
                Strategy, execution and evolution.
              </h2>
              <p className="text-sm text-[#5F6475] leading-relaxed font-light mb-5">
                Not here to just post. We combine sharp creative thinking, data-led paid media, digital storefront foundations and practical intelligent tools so campaigns run with alignment instead of fragmented handoffs.
              </p>
              <ul className="flex flex-col gap-2.5 text-xs text-[#10111A] font-medium">
                {["Meta, Google & LinkedIn campaigns", "Websites, Shopify support & CRO", "Meta Pixel, GTM & analytics instrumentation", "Reporting context & iterative improvement"].map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1A60E0]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-4 border-t border-[#DDD5FF]/50 text-[11px] font-mono text-[#1A60E0] font-semibold uppercase tracking-wider">
              02 // THE SYSTEM
            </div>
          </div>
        </div>

        {/* Think / Make / Grow + Five-Stage Method */}
        <div className="p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl mt-8 shadow-[0_10px_35px_rgba(105,91,180,0.06)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-[#DDD5FF]/50">
            {thinkMakeGrow.map((p) => (
              <div key={p.label}>
                <span className="font-display text-sm font-black tracking-wider text-[#10111A] block mb-1">
                  {p.label}
                </span>
                <p className="text-xs text-[#5F6475] font-light leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-8">
            <span className="font-display text-[11px] uppercase tracking-widest text-[#4D5EF6] font-bold block mb-2">
              The NEYKO Method — Clear Thinking. Decisive Execution.
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
              {neykoMethod.map((m) => (
                <div key={m.num} className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#DDD5FF]/70">
                  <span className="font-display text-[11px] font-bold text-[#4D5EF6] block mb-1">
                    {m.num} {"//"} {m.phase}
                  </span>
                  <p className="text-xs text-[#5F6475] font-light leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Callout Box */}
        <div className="border border-white/95 bg-white/90 backdrop-blur-xl p-10 md:p-12 rounded-3xl mt-12 text-center max-w-3xl mx-auto relative overflow-hidden shadow-[0_14px_45px_rgba(105,91,180,0.08)]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#4D8DFF] via-[#6B7BFF] to-[#8B5CF6]" />

          <span className="font-display text-[11px] uppercase tracking-widest text-[#4D5EF6] font-bold block mb-2">
            A.I. Tech. Growth. Everything.
          </span>
          <h2 className="font-display text-2xl font-black text-[#10111A] mb-4">
            A stronger next chapter starts with a conversation.
          </h2>
          <p className="text-xs md:text-sm text-[#5F6475] max-w-lg mx-auto mb-8 font-light leading-relaxed">
            Tell us about your brand, your active channels and what you want to improve next.
          </p>

          <MagneticButton href="/contact" className="px-8 py-3.5 text-xs uppercase tracking-wider font-bold">
            Let&apos;s Talk <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}
