import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden bg-[#F6F5FF]"
    >
      <span className="sr-only">Loading content, please wait...</span>

      {/* Ambient background glow */}
      <div className="absolute top-1/3 -right-24 w-72 h-72 bg-[#8B5CF6]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 -left-24 w-72 h-72 bg-[#4D8DFF]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Lightweight pulse indicator */}
      <div className="relative flex items-center justify-center mb-6">
        {/* Concentric subtle radar rings */}
        <div className="w-16 h-16 rounded-full border border-[#6B7BFF]/25 animate-ping motion-reduce:animate-none opacity-40 absolute" />
        <div className="w-12 h-12 rounded-full border border-[#8B5CF6]/30 animate-pulse motion-reduce:animate-none" />
        
        {/* Center core iris dot */}
        <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#3545EE] to-[#8B5CF6] shadow-[0_0_12px_rgba(53,69,238,0.5)] absolute" />
      </div>

      {/* Branded loading state label */}
      <div className="flex flex-col items-center gap-1.5 text-center relative z-10">
        <span className="font-mono text-[10px] text-[#3545EE] uppercase tracking-widest font-bold">
          NEYKO // LOADING
        </span>
        <span className="font-display text-xs text-[#5F6475] font-light">
          Preparing page content...
        </span>
      </div>
    </div>
  );
}
