"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import NeykoLogo from "@/components/ui/NeykoLogo";
import { useReducedMotion } from "@/lib/mediaHooks";

const navLinks = [
  { name: "Work", path: "/work" },
  { name: "Services", path: "/services" },
  { name: "AI Solutions", path: "/ai-solutions" },
  { name: "About", path: "/about" }
];

function isRouteActive(pathname, linkPath) {
  if (!pathname) return false;
  return pathname === linkPath || (linkPath !== "/" && pathname.startsWith(`${linkPath}/`));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 30);

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY && !mobileMenuOpen) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  // Manage scroll locking, background inert state, and initial focus for mobile drawer
  useEffect(() => {
    const mainEl = document.getElementById("main-content");
    const footerEl = document.querySelector("footer");

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      mainEl?.setAttribute("inert", "");
      footerEl?.setAttribute("inert", "");

      const timer = setTimeout(() => {
        if (drawerRef.current) {
          const firstFocusable = drawerRef.current.querySelector(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );
          firstFocusable?.focus();
        }
      }, 50);

      return () => {
        clearTimeout(timer);
        document.body.style.overflow = "unset";
        mainEl?.removeAttribute("inert");
        footerEl?.removeAttribute("inert");
      };
    } else {
      document.body.style.overflow = "unset";
      mainEl?.removeAttribute("inert");
      footerEl?.removeAttribute("inert");
    }
  }, [mobileMenuOpen]);

  // Close mobile menu on route transition
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
  }

  // Handle Escape key & focus trapping inside drawer
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusableElements = Array.from(
          drawerRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (!drawerRef.current.contains(document.activeElement)) {
          e.preventDefault();
          firstElement.focus();
          return;
        }

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-2.5 sm:py-3.5 md:py-4 px-3 sm:px-6 md:px-8 pointer-events-none ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`mx-auto max-w-6xl flex items-center justify-between pointer-events-auto px-4 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-white/95 backdrop-blur-2xl shadow-[0_12px_40px_rgba(105,91,180,0.15)] border border-white"
              : "glass-nav shadow-[0_8px_24px_rgba(105,91,180,0.06)] bg-white/75"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="NEYKO Home"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-full px-1 py-0.5 min-h-[44px] xl:min-h-0"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#00D2FF]/25 via-[#2E7BFF]/25 to-[#7C3AED]/30 p-[1.5px] shadow-sm group-hover:shadow-[0_0_16px_rgba(107,123,255,0.4)] transition-all duration-300">
              <div className="w-full h-full bg-white/95 rounded-[9.5px] flex items-center justify-center backdrop-blur-xs">
                <NeykoLogo className="w-5 h-5" />
              </div>
            </div>
            <span className="font-display font-extrabold text-lg md:text-xl text-[#10111A] tracking-wider flex items-center">
              NEYKO<span className="text-[#8B5CF6]">.</span>
            </span>
            <span className="hidden sm:inline-block font-display text-[11px] uppercase border border-[#DDD5FF] bg-white/80 text-[#5F6475] px-2 py-0.5 rounded-full tracking-widest group-hover:border-[#8B5CF6]/40 group-hover:text-[#6B7BFF] transition-colors duration-300">
              agency
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = isRouteActive(pathname, link.path);
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  aria-current={isActive ? "page" : undefined}
                  className={`font-display text-xs uppercase tracking-wider font-semibold transition-all duration-200 relative py-1.5 px-2 min-h-[44px] flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-md ${
                    isActive ? "text-[#10111A]" : "text-[#5F6475] hover:text-[#10111A]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavDot"
                      className="w-1.5 h-1.5 rounded-full bg-[#6B7BFF] mt-1"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Action Link (Direct Anchor - Zero Nested Button) */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              aria-label="Let's Talk — Contact NEYKO"
              className="px-6 py-2.5 min-h-[44px] rounded-full font-display text-xs font-bold uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] hover:shadow-[0_6px_20px_rgba(16,17,26,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-all duration-300 inline-flex items-center gap-2 cursor-pointer group"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#10111A] hover:text-[#6B7BFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 z-50 cursor-pointer rounded-full bg-white/70 border border-white/90 shadow-sm transition-colors"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </motion.div>
      </header>

      {/* Animated Light Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%", transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#F6F5FF]/95 backdrop-blur-2xl z-40 flex flex-col justify-between px-6 pt-24 pb-8 sm:pb-12 md:px-12 overflow-y-auto"
          >
            <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-[#8B5CF6]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#4D8DFF]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 flex flex-col justify-start pt-6 sm:pt-10 flex-grow">
              <span className="font-display text-xs text-[#7234E8] uppercase tracking-widest mb-4 sm:mb-5 font-semibold">
                {"// Navigation"}
              </span>
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-4 md:gap-6">
                {navLinks.map((link, idx) => {
                  const isActive = isRouteActive(pathname, link.path);
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.04 }}
                    >
                      <Link
                        href={link.path}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`font-display text-3xl md:text-4xl font-bold tracking-tight py-2.5 min-h-[48px] flex items-center justify-between transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] rounded-lg px-1 ${
                          isActive ? "text-[#4D5EF6]" : "text-[#10111A] hover:text-[#4D5EF6]"
                        }`}
                      >
                        <span>{link.name}</span>
                        {isActive && <span className="w-2.5 h-2.5 rounded-full bg-[#4D5EF6]" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
            </div>

            <div className="relative z-10 border-t border-[#DDD5FF] pt-6 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-display text-[11px] text-[#5F6475] uppercase tracking-wider font-semibold">
                  A.I. Tech. Growth. Everything.
                </span>
                <span className="text-[#10111A] font-sans text-xs">
                  One connected growth partner across every touchpoint.
                </span>
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 min-h-[48px] rounded-full font-display font-semibold text-xs uppercase tracking-wider bg-[#10111A] text-white hover:bg-[#252838] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3545EE] focus-visible:ring-offset-2 transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
