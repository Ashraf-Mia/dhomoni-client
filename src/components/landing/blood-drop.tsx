"use client";

import { motion } from "motion/react";

const chips = [
  { label: "O-", className: "left-[2%] top-[14%]", delay: 0, duration: 5 },
  { label: "A+", className: "right-[0%] top-[26%]", delay: 0.8, duration: 6 },
  {
    label: "B+",
    className: "left-[0%] bottom-[22%]",
    delay: 1.4,
    duration: 5.5,
  },
  {
    label: "AB+",
    className: "right-[6%] bottom-[10%]",
    delay: 0.4,
    duration: 6.5,
  },
];

export default function BloodDrop() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[20rem] items-center justify-center sm:max-w-sm lg:max-w-md">
      {/* ছড়িয়ে পড়া ঢেউ */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          aria-hidden
          className="absolute inset-[18%] rounded-full border border-rose-300/30"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: [0.7, 1.45], opacity: [0.55, 0] }}
          transition={{
            duration: 3.6,
            delay: i * 1.2,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* হার্টবিটের মতো দুবার স্পন্দন */}
      <motion.div
        className="relative w-[46%] drop-shadow-[0_24px_60px_rgba(225,29,72,0.5)]"
        animate={{ scale: [1, 1.05, 1, 1.07, 1] }}
        transition={{
          duration: 1.4,
          times: [0, 0.15, 0.3, 0.45, 1],
          repeat: Infinity,
          repeatDelay: 0.7,
          ease: "easeInOut",
        }}
      >
        <svg
          viewBox="0 0 200 260"
          role="img"
          aria-label="Blood drop"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="drop-fill" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="45%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <path
            d="M100 8 C100 8 22 98 22 162 C22 207 57 242 100 242 C143 242 178 207 178 162 C178 98 100 8 100 8 Z"
            fill="url(#drop-fill)"
          />
          <path
            d="M62 150 C62 128 76 104 92 84"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="9"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="62" cy="176" r="5" fill="white" fillOpacity="0.5" />
          <path
            d="M100 150 V188 M81 169 H119"
            stroke="white"
            strokeWidth="10"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {/* ভেসে বেড়ানো রক্তের গ্রুপ */}
      {chips.map((chip) => (
        <motion.span
          key={chip.label}
          aria-hidden
          className={`absolute rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold text-white backdrop-blur ${chip.className}`}
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: chip.duration,
            delay: chip.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {chip.label}
        </motion.span>
      ))}
    </div>
  );
}
