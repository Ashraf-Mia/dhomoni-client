"use client";

import { motion } from "motion/react";

export default function EcgLine() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-6 -z-10 h-24 w-full"
    >
      <motion.path
        d="M0 60 H220 L240 60 L255 20 L275 100 L295 40 L310 60 H560 L580 60 L595 25 L615 95 L635 45 L650 60 H900 L920 60 L935 22 L955 98 L975 42 L990 60 H1200"
        fill="none"
        stroke="rgba(251,113,133,0.55)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
        transition={{
          duration: 4.5,
          times: [0, 0.7, 1],
          repeat: Infinity,
          repeatDelay: 0.6,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}
