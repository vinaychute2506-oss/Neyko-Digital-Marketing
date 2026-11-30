"use client";
import React, { useEffect, useRef, useState } from "react";

/**
 * Desktop Custom Cursor (Light Glass Theme).
 * Displays interactive labels for elements tagged with `data-cursor="..."`.
 * Disabled on coarse/touch pointers, reduced-motion preferences, and hidden tabs.
 */
export default function CustomCursor() {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frameId = null;
    let isDisposed = false;

    const handleMouseMove = (e) => {
      setIsVisible(true);
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const hoverTarget = e.target?.closest?.("[data-cursor]");
      if (hoverTarget) {
        setCursorText(hoverTarget.getAttribute("data-cursor") || "");
        setIsHovered(true);
      } else {
        setCursorText("");
        setIsHovered(false);
      }
    };

    const handleMouseLeaveWindow = () => {
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = "0";
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = "0";
    };

    const handleMouseEnterWindow = () => {
      if (cursorDotRef.current) cursorDotRef.current.style.opacity = "1";
      if (cursorRingRef.current) cursorRingRef.current.style.opacity = "1";
    };

    const animateRing = () => {
      if (isDisposed) return;

      if (!document.hidden) {
        ringX += (mouseX - ringX) * 0.14;
        ringY += (mouseY - ringY) * 0.14;

        if (cursorRingRef.current) {
          cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        }
      }
      frameId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeaveWindow);
    document.addEventListener("mouseenter", handleMouseEnterWindow);
    frameId = requestAnimationFrame(animateRing);

    return () => {
      isDisposed = true;
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeaveWindow);
      document.removeEventListener("mouseenter", handleMouseEnterWindow);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div
        ref={cursorDotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#6B7BFF] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
      />
      <div
        ref={cursorRingRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-300 ease-out font-display text-[11px] font-bold tracking-widest uppercase ${
          isHovered
            ? "w-16 h-16 bg-[#10111A] text-white border-transparent shadow-[0_8px_24px_rgba(16,17,26,0.18)]"
            : "w-8 h-8 bg-transparent border border-[#6B7BFF]/35"
        }`}
      >
        {isHovered && <span className="animate-fade-in">{cursorText}</span>}
      </div>
    </>
  );
}
