"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CtaAccentCanvas from "../home/CtaAccentCanvas";
import NeykoLogo from "../ui/NeykoLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-b from-[#F6F5FF] via-[#F1F0FC] to-[#EBEAFE] border-t border-[#DDD5FF] pt-14 md:pt-20 pb-8 md:pb-10 overflow-hidden z-10">
      {/* Subtle Background Accent Glows */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8B5CF6]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-[#4D8DFF]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <nav aria-label="Footer Navigation" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-10 md:mb-16">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="font-display font-bold text-2xl text-[#10111A] flex items-center gap-2.5 group min-h-[44px] xl:min-h-0">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00D2FF]/25 via-[#2E7BFF]/25 to-[#7C3AED]/30 p-[1.5px] shadow-sm">
                <div className="w-full h-full bg-white/95 rounded-[9.5px] flex items-center justify-center">
                  <NeykoLogo className="w-5 h-5" />
                </div>
              </div>
              <span className="tracking-wide">
                NEYKO<span className="text-[#8B5CF6]">.</span>
              </span>
              <span className="text-[11px] uppercase tracking-widest text-[#5F6475] border border-[#DDD5FF] bg-white/70 px-2 py-0.5 rounded-full font-normal">
                AGENCY
              </span>
            </Link>
            <p className="text-[#5F6475] text-sm font-light leading-relaxed max-w-sm">
              A.I. Tech. Growth. Everything. Combining strategy, creative, media, technology and measurement into one connected growth partner.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#6B7BFF]" />
              <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-semibold">
                One Joined-Up Growth Partner
              </span>
            </div>
          </div>

          {/* Column 2: Primary Capabilities */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#10111A] mb-6">
              Capabilities
            </h3>
            <ul className="flex flex-col gap-1.5">
              {[
                { name: "Growth & Performance", path: "/services/growth-performance" },
                { name: "Brand & Social", path: "/services/brand-social" },
                { name: "Content Production", path: "/services/content-production" },
                { name: "Digital & Data", path: "/services/digital-data" },
                { name: "All Capabilities", path: "/services" }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-[#5F6475] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md transition-colors duration-300 text-sm font-light inline-flex items-center min-h-[44px] xl:min-h-[36px] py-1.5 xl:py-1 px-1 -ml-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#10111A] mb-6">
              Explore
            </h3>
            <ul className="flex flex-col gap-1.5">
              {[
                { name: "Selected Work", path: "/work" },
                { name: "AI Solutions", path: "/ai-solutions" },
                { name: "About NEYKO", path: "/about" },
                { name: "Careers", path: "/careers" },
                { name: "Contact", path: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-[#5F6475] hover:text-[#4D5EF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md transition-colors duration-300 text-sm font-light inline-flex items-center min-h-[44px] xl:min-h-[36px] py-1.5 xl:py-1 px-1 -ml-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#10111A] mb-6">
              Connect
            </h3>
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-2xl border border-white/90 bg-white/75 backdrop-blur-sm shadow-2xs">
                <span className="block font-display text-[11px] uppercase tracking-widest text-[#5F6475] mb-1">
                  Instagram Handle
                </span>
                <span className="text-[#10111A] text-sm font-semibold tracking-tight block">
                  @neyko.creative
                </span>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-between px-4 py-3 min-h-[44px] rounded-2xl border border-[#DDD5FF] bg-white text-[#10111A] hover:border-[#6B7BFF] hover:text-[#4D5EF6] transition-all text-xs font-display font-bold uppercase tracking-wider shadow-2xs group"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </nav>

        {/* Bottom Statement */}
        <div className="border-t border-[#DDD5FF] pt-12 pb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="order-2 md:order-1 flex flex-col md:flex-row items-center gap-4 text-xs text-[#5F6475] font-light">
            <span>© {currentYear} NEYKO. All rights reserved.</span>
            <span className="hidden md:inline text-[#DDD5FF]">|</span>
            <Link href="/privacy" className="hover:text-[#10111A] transition-colors inline-flex items-center min-h-[44px] xl:min-h-[24px] px-2 xl:px-0 py-1 xl:py-0.5">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#10111A] transition-colors inline-flex items-center min-h-[44px] xl:min-h-[24px] px-2 xl:px-0 py-1 xl:py-0.5">Terms of Service</Link>
          </div>

          <div className="order-1 md:order-2">
            <span className="font-display font-bold text-[#4D5EF6] text-xs uppercase tracking-widest border border-[#6B7BFF]/25 bg-white/70 px-4 py-1.5 rounded-full select-none shadow-xs">
              Good marketing is a connected system.
            </span>
          </div>
        </div>

        {/* Large Display Watermark Banner */}
        <div className="relative pointer-events-none select-none overflow-hidden mt-8 flex items-center justify-center min-h-[150px]">
          <CtaAccentCanvas />
          <p aria-hidden="true" className="font-display font-black text-center text-[9vw] leading-none tracking-tighter uppercase select-none bg-gradient-to-b from-[#C4C2E2] via-[#D8D6F2] to-[#F1F0FC] bg-clip-text text-transparent opacity-85 relative z-10">
            LET&apos;S BUILD WHAT&apos;S NEXT
          </p>
        </div>
      </div>
    </footer>
  );
}
