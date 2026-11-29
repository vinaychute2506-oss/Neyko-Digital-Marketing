import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Mail } from "lucide-react";

export const metadata = {
  title: "404 — Page Not Found // NEYKO",
  description: "The requested route does not exist within the NEYKO platform. Return to the main console or explore services.",
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-20 relative overflow-hidden bg-[#F6F5FF]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-[#4D8DFF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-xl p-8 sm:p-12 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-[0_16px_50px_rgba(105,91,180,0.08)] relative z-10 text-center flex flex-col items-center">
        {/* Eyebrow badge */}
        <span className="font-mono text-xs uppercase tracking-wider text-[#3545EE] bg-[#6B7BFF]/10 border border-[#6B7BFF]/20 px-3.5 py-1 rounded-full font-bold mb-5">
          ERROR // 404 ROUTE
        </span>

        {/* Semantic H1 */}
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#10111A] tracking-tight mb-4">
          Page Not Found
        </h1>

        <p className="text-sm sm:text-base text-[#5F6475] leading-relaxed max-w-md font-light mb-8">
          The page you are looking for does not exist or may have moved. Use the links below to explore NEYKO.
        </p>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full mb-8">
          <Link
            href="/"
            className="w-full sm:flex-1 py-3.5 px-6 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] focus:outline-none focus:ring-2 focus:ring-[#3545EE] focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="w-full sm:flex-1 py-3.5 px-6 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-white text-[#10111A] border border-[#DDD5FF] hover:border-[#6B7BFF]/50 hover:bg-[#F6F5FF] focus:outline-none focus:ring-2 focus:ring-[#3545EE] focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <Compass className="w-4 h-4 text-[#5F6475]" aria-hidden="true" />
            <span>Explore Services</span>
          </Link>
        </div>

        {/* Secondary support fallback */}
        <div className="border-t border-[#DDD5FF]/60 pt-5 w-full flex items-center justify-center gap-2 text-xs text-[#5F6475]">
          <span>Need assistance?</span>
          <Link
            href="/contact"
            className="text-[#3545EE] hover:underline font-semibold flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-[#3545EE] rounded-sm"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" /> Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
