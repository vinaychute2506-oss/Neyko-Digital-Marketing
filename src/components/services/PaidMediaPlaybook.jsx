import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export default function PaidMediaPlaybook({ channels }) {
  if (!channels || channels.length === 0) return null;

  return (
    <section
      aria-label="Meta Ads and Google Ads Service Architecture"
      className="mt-16 pt-12 border-t border-[#DDD5FF]/70"
    >
      {/* Header & Quick Channel Jump Navigation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="font-display text-[10px] font-bold uppercase tracking-widest text-[#4D5EF6] block mb-2">
            PAID MEDIA CHANNELS // CORE PLAYBOOKS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A] tracking-tight">
            Meta Ads &amp; Google Ads.
          </h2>
          <p className="text-sm text-[#5F6475] font-light mt-2 max-w-2xl leading-relaxed">
            Every engagement follows a structured, repeatable operating workflow from account access and conversion tracking through research, execution, ongoing optimization and reporting.
          </p>
        </div>

        <nav aria-label="Paid media channel jump links" className="flex flex-wrap gap-2.5 shrink-0">
          {channels.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-white/90 border border-[#DDD5FF] text-xs font-display font-bold uppercase tracking-wider text-[#10111A] hover:border-[#4D5EF6] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors shadow-2xs"
            >
              <span>{ch.title}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      {/* Channel Playbooks */}
      <div className="flex flex-col gap-12">
        {channels.map((channel) => (
          <article
            key={channel.id}
            id={channel.id}
            className="scroll-mt-28 p-6 sm:p-8 md:p-10 rounded-3xl border border-white/90 bg-white/80 backdrop-blur-xl shadow-[0_10px_35px_rgba(105,91,180,0.06)]"
          >
            {/* Channel Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#DDD5FF]/50">
              <div>
                <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-[#4D5EF6] bg-[#F1F0FC] border border-[#DDD5FF] px-3 py-1 rounded-full mb-3">
                  {channel.tag}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A]">
                  {channel.title}
                </h3>
                <p className="text-sm text-[#5F6475] font-light mt-1.5 max-w-2xl leading-relaxed">
                  {channel.summary}
                </p>
              </div>

              <Link
                href="/contact?service=growth-performance"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#10111A] text-white text-xs font-display font-bold uppercase tracking-wider hover:bg-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] transition-colors shrink-0"
              >
                <span>Enquire About {channel.title}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* The Five-Step Process */}
            <div className="mt-7">
              <span className="font-display text-[10px] font-bold uppercase tracking-widest text-[#4D5EF6] block mb-3">
                THE FIVE-STEP PROCESS
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {channel.fiveStepProcess.map((item, idx) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#DDD5FF]/70 flex items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-bold text-[#4D5EF6] block mb-1">
                        {item.step}
                      </span>
                      <span className="font-display text-xs sm:text-sm font-bold text-[#10111A] leading-snug block">
                        {item.label}
                      </span>
                    </div>
                    {idx < channel.fiveStepProcess.length - 1 && (
                      <ChevronRight
                        className="w-4 h-4 text-[#7234E8]/50 hidden lg:block shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Stage Sections (Setup & Workflow, Research & Strategy, Execution & Reporting) */}
            <div className="mt-8 flex flex-col gap-8">
              {channel.stages.map((stage) => {
                const colsClass =
                  stage.cards.length === 2
                    ? "grid-cols-1 md:grid-cols-2"
                    : stage.cards.length === 4
                    ? "grid-cols-1 md:grid-cols-2"
                    : "grid-cols-1 md:grid-cols-3";

                return (
                  <div key={stage.id} className="pt-6 border-t border-[#DDD5FF]/40">
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="font-mono text-[11px] font-bold text-[#4D5EF6]">
                        {stage.num} {"//"}
                      </span>
                      <h4 className="font-display text-base sm:text-lg font-bold text-[#10111A]">
                        {channel.title}: {stage.title}
                      </h4>
                    </div>

                    <div className={`grid ${colsClass} gap-4`}>
                      {stage.cards.map((card) => (
                        <div
                          key={`${stage.id}-${card.num}`}
                          className="p-5 sm:p-6 rounded-2xl bg-[#F6F5FF]/80 border border-[#DDD5FF]/70 flex flex-col gap-4"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-7 h-7 rounded-full bg-[#6B7BFF]/15 text-[#4D5EF6] font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                              {card.num}
                            </span>
                            <h5 className="font-display text-sm sm:text-base font-bold text-[#10111A]">
                              {card.title}
                            </h5>
                          </div>

                          <dl className="flex flex-col divide-y divide-[#DDD5FF]/50">
                            {card.items.map((entry) => (
                              <div key={entry.heading} className="py-2.5 first:pt-0 last:pb-0">
                                <dt className="font-display text-xs font-bold text-[#10111A]">
                                  {entry.heading}
                                </dt>
                                <dd className="text-xs text-[#5F6475] font-light leading-relaxed mt-0.5">
                                  {entry.detail}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
