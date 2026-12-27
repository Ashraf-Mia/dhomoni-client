"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { BLOOD_GROUPS } from "@/lib/constants";
import {
  CAN_DONATE_TO,
  getCanReceiveFrom,
  type BloodGroupValue,
} from "@/lib/blood";
import { cn } from "@/lib/utils";

function MatchList({
  title,
  groups,
  selected,
  tone,
}: {
  title: string;
  groups: BloodGroupValue[];
  selected: BloodGroupValue;
  tone: "primary" | "accent";
}) {
  return (
    <div
      className={cn(
        "space-y-4 rounded-2xl p-5",
        tone === "primary" ? "bg-primary/5" : "bg-accent/5",
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-lg">{title}</h3>
        <span className="text-sm text-muted-foreground">
          {groups.length} of {BLOOD_GROUPS.length}
        </span>
      </div>
      <ul className="flex flex-wrap gap-2">
        {groups.map((group) => (
          <li
            key={group}
            className={cn(
              "min-w-12 rounded-lg px-3 py-1.5 text-center text-sm font-semibold",
              tone === "primary"
                ? "bg-primary text-primary-foreground"
                : "bg-accent text-accent-foreground",
              group === selected &&
                "ring-2 ring-secondary ring-offset-2 ring-offset-card",
            )}
          >
            {group}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function BloodMatch() {
  const [group, setGroup] = useState<BloodGroupValue>("O+");

  return (
    <div className="mx-auto max-w-4xl rounded-3xl border bg-card p-5 shadow-sm sm:p-8">
      <p className="text-center text-sm font-medium text-muted-foreground">
        Select your blood group
      </p>

      <div
        role="group"
        aria-label="Blood group"
        className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8"
      >
        {BLOOD_GROUPS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === group}
            onClick={() => setGroup(item)}
            className={cn(
              "h-12 rounded-xl border text-base font-semibold transition-all",
              item === group
                ? "scale-105 border-primary bg-primary text-primary-foreground shadow-md"
                : "bg-background hover:border-primary/50 hover:text-primary",
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={group}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-8 grid gap-4 md:grid-cols-2"
        >
          <MatchList
            title="You can donate to"
            groups={CAN_DONATE_TO[group]}
            selected={group}
            tone="primary"
          />
          <MatchList
            title="You can receive from"
            groups={getCanReceiveFrom(group)}
            selected={group}
            tone="accent"
          />
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-col items-center gap-4 border-t pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="max-w-md text-sm text-muted-foreground">
          Based on red blood cell compatibility. Always follow the guidance of a
          healthcare professional.
        </p>
        <Link
          href={`/search?bloodGroup=${encodeURIComponent(group)}`}
          className={cn(buttonVariants(), "shrink-0")}
        >
          <Search className="size-4" />
          Find {group} donors
        </Link>
      </div>
    </div>
  );
}
