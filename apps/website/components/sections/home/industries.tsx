"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, Check, ChevronRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { industries } from "@/lib/content";
import { cn } from "@/lib/utils";

export function IndustriesShowcase() {
  const [i, setI] = useState(0);
  const ind = industries[i]!;
  return (
    <Section id="industries">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            align="left"
            eyebrow="Industries"
            eyebrowIcon={<Building2 />}
            title={
              <>
                Built for <span className="text-gradient">every industry</span>
              </>
            }
            description="Purpose-built agents and journeys that understand your workflows, customer language and compliance requirements."
          />
          <div
            role="tablist"
            aria-label="Industries"
            aria-orientation="vertical"
            className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1"
          >
            {industries.map((x, idx) => (
              <button
                key={x.slug}
                role="tab"
                aria-selected={idx === i}
                aria-controls="industry-panel"
                onClick={() => setI(idx)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                    e.preventDefault();
                    setI((idx + 1) % industries.length);
                  }
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                    e.preventDefault();
                    setI((idx - 1 + industries.length) % industries.length);
                  }
                }}
                tabIndex={idx === i ? 0 : -1}
                className={cn(
                  "group flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  idx === i
                    ? "border-primary/50 bg-accent text-fg shadow-card"
                    : "border-transparent text-fg-muted hover:bg-muted hover:text-fg",
                )}
              >
                <x.icon
                  className={cn("size-5 shrink-0", idx === i ? "text-primary" : "")}
                  aria-hidden
                />
                <span className="flex-1">{x.name}</span>
                <ChevronRight
                  className={cn(
                    "hidden size-4 transition-all lg:block",
                    idx === i
                      ? "translate-x-0 text-primary opacity-100"
                      : "-translate-x-1 opacity-0",
                  )}
                  aria-hidden
                />
              </button>
            ))}
          </div>
        </div>

        <div id="industry-panel" role="tabpanel" aria-label={ind.name}>
          <AnimatePresence mode="wait">
            <motion.div
              key={ind.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden rounded-3xl border border-border bg-card shadow-card"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-e800 via-e900 to-[#022018] p-8 text-white sm:p-10">
                <div aria-hidden className="absolute inset-0 bg-grid opacity-20" />
                <ind.icon
                  aria-hidden
                  className="absolute -right-6 -top-6 size-48 text-white/[0.06]"
                />
                <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-e300">
                  {ind.who}
                </p>
                <h3 className="relative mt-3 max-w-lg text-3xl font-bold leading-tight">
                  {ind.headline}
                </h3>
                <p className="relative mt-3 max-w-xl leading-relaxed text-e100/85">
                  {ind.description}
                </p>
                <ol className="relative mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold">
                  {ind.journey.map((j, k) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + k * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur">
                        {j}
                      </span>
                      {k < ind.journey.length - 1 && (
                        <ArrowRight className="size-3.5 text-e300" aria-hidden />
                      )}
                    </motion.li>
                  ))}
                </ol>
              </div>
              <div className="grid gap-5 p-8 sm:grid-cols-2 sm:p-10">
                {ind.useCases.map((u) => (
                  <div key={u.title} className="flex gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold">{u.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-fg-muted">{u.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border px-8 py-5 sm:px-10">
                <Link
                  href={`/solutions/${ind.slug}/`}
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Explore {ind.name} solutions{" "}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
