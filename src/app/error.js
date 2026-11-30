"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    // Log error to telemetry service (non-sensitive logging)
    if (process.env.NODE_ENV === "development") {
      console.error("[Route Error Boundary caught]:", error);
    }
  }, [error]);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="min-h-[70vh] flex items-center justify-center px-4 py-16 relative overflow-hidden bg-[#F6F5FF]"
    >
      {/* Background ambient lighting matching NEYKO design system */}
      <div className="absolute top-1/4 -right-32 w-80 h-80 bg-[#8B5CF6]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-[#4D8DFF]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-lg p-8 sm:p-10 rounded-3xl border border-white/90 bg-white/85 backdrop-blur-xl shadow-[0_16px_50px_rgba(105,91,180,0.08)] relative z-10 text-center flex flex-col items-center">
        {/* Error Badge */}
        <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200/80 text-[#C00030] flex items-center justify-center mb-6 shadow-xs">
          <AlertTriangle className="w-7 h-7" aria-hidden="true" />
        </div>

        <span className="font-mono text-xs uppercase tracking-wider text-[#C00030] font-bold mb-2">
          PAGE ERROR // INTERRUPTED
        </span>

        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#10111A] tracking-tight mb-3">
          Something went wrong
        </h1>

        <p className="text-sm text-[#5F6475] leading-relaxed max-w-md font-light mb-8">
          An unexpected error interrupted this view. Please try again or return to the homepage.
        </p>

        {/* Development-only diagnostics (sanitized, never rendered in production) */}
        {process.env.NODE_ENV === "development" && error?.message && (
          <div className="w-full mb-6 p-3 rounded-xl bg-rose-50/70 border border-rose-200/60 text-left">
            <span className="block font-mono text-[11px] text-rose-700 uppercase tracking-wider font-semibold mb-1">
              Dev Diagnostics (Hidden in Production)
            </span>
            <p className="font-mono text-xs text-[#10111A] break-words line-clamp-3">
              {error.message}
            </p>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:flex-1 py-3 px-5 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] focus:outline-none focus:ring-2 focus:ring-[#3545EE] focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full sm:flex-1 py-3 px-5 rounded-full font-display text-xs font-bold uppercase tracking-wider bg-white text-[#10111A] border border-[#DDD5FF] hover:border-[#6B7BFF]/50 hover:bg-[#F6F5FF] focus:outline-none focus:ring-2 focus:ring-[#3545EE] focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
          >
            <Home className="w-4 h-4 text-[#5F6475]" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
