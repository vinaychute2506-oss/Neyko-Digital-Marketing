"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";

/**
 * Magnetic Button & Link primitive.
 * Supports rendering either an accessible <Link> (when `href` is supplied) or a <button>
 * without ever nesting interactive controls. Automatically disables motion on coarse pointers
 * or `prefers-reduced-motion`.
 */
export default function MagneticButton({ children, href, className = "", onClick, type = "button", ...props }) {
  const elRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!elRef.current) return;

    const { clientX, clientY } = e;
    const rect = elRef.current.getBoundingClientRect();
    const x = (clientX - (rect.left + rect.width / 2)) * 0.35;
    const y = (clientY - (rect.top + rect.height / 2)) * 0.35;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const sharedClasses = `relative inline-flex items-center justify-center font-display font-semibold overflow-hidden rounded-full border border-white/90 bg-white/80 backdrop-blur-md text-[#10111A] px-7 py-3.5 transition-all duration-300 hover:bg-[#10111A] hover:text-white hover:border-[#10111A] hover:shadow-[0_8px_25px_rgba(16,17,26,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 cursor-pointer group shadow-xs min-h-[44px] ${className}`;

  const sharedStyle = {
    transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
    transition: position.x === 0 ? "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
  };

  if (href) {
    return (
      <Link
        href={href}
        ref={elRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={sharedStyle}
        className={sharedClasses}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2 transition-transform duration-300">
          {children}
        </span>
      </Link>
    );
  }

  return (
    <button
      ref={elRef}
      type={type}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={sharedStyle}
      className={sharedClasses}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2 transition-transform duration-300">
        {children}
      </span>
    </button>
  );
}
