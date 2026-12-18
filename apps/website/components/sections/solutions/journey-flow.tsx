"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/** Animated customer journey: a pulse travels step to step, on a loop. */
export function JourneyFlow({ steps }: { steps: string[] }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % (steps.length + 1)), 1400);
    return () => clearInterval(t);
  }, [steps.length, reduce]);
  const shown = reduce ? steps.length : i;

  return (
    <ol className="relative grid gap-4 md:grid-cols-5" aria-label="Customer journey">
      <div
        aria-hidden
        className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 rounded-full bg-white/15 md:block"
      />
      <motion.div
        aria-hidden
        className="absolute left-[10%] top-7 hidden h-0.5 rounded-full bg-e300 md:block"
        animate={{ width: `${(Math.min(shown, steps.length - 1) / (steps.length - 1)) * 80}%` }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      {steps.map((s, k) => {
        const done = k < shown;
        const now = k === shown;
        return (
          <li key={s} className="relative flex items-center gap-4 md:flex-col md:text-center">
            <span
              className={cn(
                "relative flex size-14 shrink-0 items-center justify-center rounded-2xl border text-sm font-bold transition-all duration-500",
                done
                  ? "border-e300 bg-e300 text-e900"
                  : now
                    ? "scale-110 border-e300 bg-white/10 text-white"
                    : "border-white/20 bg-white/5 text-e100/60",
              )}
            >
              {done ? <Check className="size-5" aria-hidden /> : k + 1}
              {now && (
                <span
                  aria-hidden
                  className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-e300"
                />
              )}
            </span>
            <span
              className={cn(
                "text-sm font-semibold transition-colors",
                done || now ? "text-white" : "text-e100/60",
              )}
            >
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
