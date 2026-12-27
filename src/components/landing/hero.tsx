"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import BloodDrop from "./blood-drop";
import EcgLine from "./ecg-line";
import { CountUp } from "./motion-primitives";

const lineOne = ["Your", "blood", "can", "give", "someone"];
const lineTwo = ["another", "tomorrow."];

const stats = [
  { value: 64, label: "Districts covered" },
  { value: 495, label: "Upazilas covered" },
  { value: 8, label: "Blood groups matched" },
];

function Word({
  children,
  index,
  highlight = false,
}: {
  children: string;
  index: number;
  highlight?: boolean;
}) {
  return (
    <motion.span
      className={cn(
        "inline-block",
        highlight && "bg-clip-text text-transparent",
      )}
      style={
        highlight
          ? { backgroundImage: "linear-gradient(90deg, #fda4af, #ffffff)" }
          : undefined
      }
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.25 + index * 0.07,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.span>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 78% 38%, rgba(159,18,57,0.6), transparent 70%), radial-gradient(40% 40% at 8% 92%, rgba(15,118,110,0.25), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <EcgLine />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div className="space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-rose-400" />
            </span>
            Bangladesh&apos;s blood donor network
          </motion.div>

          <h1 className="text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            {lineOne.map((word, i) => (
              <Fragment key={word}>
                <Word index={i}>{word}</Word>{" "}
              </Fragment>
            ))}
            <br className="hidden sm:block" />
            {lineTwo.map((word, i) => (
              <Fragment key={word}>
                <Word index={lineOne.length + i} highlight>
                  {word}
                </Word>{" "}
              </Fragment>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="max-w-xl text-lg text-secondary-foreground/75"
          >
            Dhomoni connects people who need blood with donors nearby. Register
            in a minute, search by blood group and location, and be there when
            it matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 bg-white px-7 text-base text-primary hover:bg-white/90",
              )}
            >
              Join as a donor
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/search"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 border-white/30 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white",
              )}
            >
              <Search className="size-4" />
              Search Donors
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dd className="font-heading text-3xl font-semibold">
                  <CountUp to={stat.value} />
                </dd>
                <dt className="text-xs text-secondary-foreground/65 sm:text-sm">
                  {stat.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <BloodDrop />
        </motion.div>
      </div>
    </section>
  );
}
