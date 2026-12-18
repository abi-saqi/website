"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import type { Feature } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Pick a capability on the left; the detail panel animates on the right. */
export function FeatureExplorer({
  features,
  moduleName,
}: {
  features: Feature[];
  moduleName: string;
}) {
  const [i, setI] = useState(0);
  const f = features[i]!;
  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div
        role="tablist"
        aria-label={`${moduleName} capabilities`}
        aria-orientation="vertical"
        className="space-y-2"
      >
        {features.map((x, idx) => (
          <button
            key={x.title}
            role="tab"
            id={`feat-tab-${idx}`}
            aria-selected={idx === i}
            aria-controls="feat-panel"
            tabIndex={idx === i ? 0 : -1}
            onClick={() => setI(idx)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setI((idx + 1) % features.length);
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setI((idx - 1 + features.length) % features.length);
              }
            }}
            className={cn(
              "group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50",
              idx === i
                ? "border-primary/50 bg-accent shadow-card"
                : "border-border bg-card hover:border-primary/30",
            )}
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors",
                idx === i
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-fg-muted group-hover:text-primary",
              )}
            >
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="font-semibold">{x.title}</span>
            {idx === i && (
              <motion.span
                layoutId="feat-bar"
                className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-primary"
              />
            )}
          </button>
        ))}
      </div>
      <div id="feat-panel" role="tabpanel" aria-labelledby={`feat-tab-${i}`} className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={f.title}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-e700 via-e800 to-[#022018] p-8 text-white shadow-pop sm:p-10"
          >
            <div aria-hidden className="absolute inset-0 bg-grid opacity-20" />
            <div
              aria-hidden
              className="absolute -right-16 -top-16 size-64 rounded-full bg-e400/25 blur-3xl"
            />
            <p className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-e300">
              <Sparkles className="size-3.5" aria-hidden /> {moduleName} · Capability {i + 1} of{" "}
              {features.length}
            </p>
            <h3 className="relative mt-4 text-3xl font-bold leading-tight">{f.title}</h3>
            <p className="relative mt-4 max-w-lg text-lg leading-relaxed text-e100/85">{f.body}</p>
            <ul className="relative mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Configured without code",
                "Role-based permissions",
                "Full audit history",
                "Works across every channel",
              ].map((b) => (
                <li key={b} className="flex items-center gap-2 text-sm text-e50">
                  <span className="flex size-5 items-center justify-center rounded-full bg-white/15">
                    <Check className="size-3" aria-hidden />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 flex gap-1.5" aria-hidden>
              {features.map((_, k) => (
                <span
                  key={k}
                  className={cn(
                    "h-1 rounded-full transition-all",
                    k === i ? "w-8 bg-e300" : "w-3 bg-white/25",
                  )}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
