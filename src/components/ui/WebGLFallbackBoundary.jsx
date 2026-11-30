"use client";
import React from "react";
import { useSyncExternalStore } from "react";

let cachedWebGLSupport = null;
function detectWebGL() {
  if (typeof window === "undefined") return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function emptySubscribe() {
  return () => {};
}

export function useWebGLAvailable() {
  return useSyncExternalStore(
    emptySubscribe,
    detectWebGL,
    () => false
  );
}

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err) {
    if (process.env.NODE_ENV === "development") {
      console.warn("[WebGLFallbackBoundary] Rendering accessible fallback:", err?.message || err);
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function DefaultWebGLFallback({ label = "Interactive System Preview", compact = false }) {
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center rounded-2xl border border-[#DDD5FF]/70 bg-gradient-to-br from-[#F6F5FF] via-white/80 to-[#F1F0FC] text-center select-none ${
        compact ? "p-3" : "p-6"
      }`}
      aria-label={label}
    >
      <div className={`${compact ? "w-10 h-10" : "w-16 h-16"} rounded-full bg-gradient-to-br from-[#4D8DFF]/20 via-[#6B7BFF]/25 to-[#8B5CF6]/25 border border-[#DDD5FF] flex items-center justify-center`}>
        <div className={`${compact ? "w-4 h-4" : "w-6 h-6"} rounded-full bg-gradient-to-br from-[#4D8DFF] to-[#8B5CF6] opacity-75`} />
      </div>
      {!compact && (
        <span className="font-display text-[11px] uppercase tracking-widest text-[#5F6475] font-semibold mt-3">
          {label}
        </span>
      )}
    </div>
  );
}

export default function WebGLFallbackBoundary({ children, fallback, label, compact = false }) {
  const webglReady = useWebGLAvailable();
  const safeFallback = fallback || <DefaultWebGLFallback label={label} compact={compact} />;

  if (!webglReady) {
    return safeFallback;
  }

  return (
    <CanvasErrorBoundary fallback={safeFallback}>
      {children}
    </CanvasErrorBoundary>
  );
}
