"use client";
import React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/mediaHooks";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

/**
 * Scroll-triggered container reveal using GPU-composited transform + opacity.
 * Automatically renders statically when prefers-reduced-motion is enabled.
 */
export function MotionReveal({ children, className = "", delay = 0, y = 18 }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-triggered stagger container for card grids and sequences.
 */
export function MotionStagger({ children, className = "", stagger = 0.07, delayChildren = 0.04, ...props }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual staggered item inside MotionStagger.
 */
export function MotionStaggerItem({ children, className = "" }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.6,
            ease: EASE_OUT_EXPO,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
