"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FUNNEL } from "@/lib/platform";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const top = FUNNEL[0]!.value;
const pctOfTop = (v: number) => (v / top) * 100;
/** Step-to-step conversion, which is the number an operator actually watches. */
const stepRate = (i: number) =>
  i === 0 ? null : (FUNNEL[i]!.value / FUNNEL[i - 1]!.value) * 100;

const fmt = (n: number) =>
  n >= 100000 ? `${(n / 1000).toFixed(0)}K` : n.toLocaleString("en-IN");

/**
 * The marketing-to-sales funnel.
 *
 * Drawn as proportional horizontal bars rather than the usual stacked
 * trapezoid: a trapezoid makes every funnel look the same and hides the one
 * thing worth seeing, which is where the drop-off actually is. Bar length is
 * the share of the top of the funnel, and the figure between two bars is the
 * step conversion — 682K to 1,842 is a real shape, not a decorative cone.
 *
 * Selecting a stage is what makes this more than a chart: each stage names the
 * surface that owns it, so a reader can move from "we lose people here" to the
 * page about the thing that fixes it.
 */
export function Funnel() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const stage = FUNNEL[active]!;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
      <ol className="flex flex-col gap-2.5">
        {FUNNEL.map((s, i) => {
          const on = i === active;
          const rate = stepRate(i);
          return (
            <li key={s.key}>
              {rate !== null && (
                <div
                  aria-hidden
                  className="flex items-center gap-2 py-1.5 pl-1 text-[11px] text-fg-dim"
                >
                  <span className="h-3 w-px bg-border-strong" />
                  <span className="font-mono-tabular">{rate.toFixed(1)}% continue</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-pressed={on}
                className={cn(
                  "focus-ring group relative block w-full overflow-hidden rounded-r border px-4 py-3.5 text-left transition-colors",
                  on
                    ? "border-border-strong bg-surface"
                    : "border-border bg-surface/60 hover:bg-surface"
                )}
              >
                {/* Proportional fill, behind the label. */}
                <motion.span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 left-0 -z-0",
                    on ? "bg-primary-soft" : "bg-raised"
                  )}
                  initial={reduced ? false : { width: 0 }}
                  whileInView={{ width: `${pctOfTop(s.value)}%` }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                />
                <span className="relative flex items-baseline justify-between gap-4">
                  <span className="flex items-baseline gap-2.5">
                    <span className="text-sm font-semibold text-fg">{s.label}</span>
                    <span className="text-[11px] uppercase tracking-wider text-fg-dim">
                      {s.owner}
                    </span>
                  </span>
                  <span className="font-mono-tabular text-base font-semibold text-fg">
                    {fmt(s.value)}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-r border border-border bg-surface p-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
            {stage.owner}
          </span>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-fg">{stage.label}</h3>
          <p className="mt-3 text-sm leading-6 text-fg-muted">{stage.does}</p>

          <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-r border border-border bg-border">
            <div className="bg-elevated px-3 py-3">
              <dt className="text-[10px] uppercase tracking-wider text-fg-dim">At this stage</dt>
              <dd className="font-mono-tabular mt-1 text-lg font-semibold text-fg">
                {fmt(stage.value)}
              </dd>
            </div>
            <div className="bg-elevated px-3 py-3">
              <dt className="text-[10px] uppercase tracking-wider text-fg-dim">Of all reached</dt>
              <dd className="font-mono-tabular mt-1 text-lg font-semibold text-fg">
                {pctOfTop(stage.value).toFixed(pctOfTop(stage.value) < 1 ? 2 : 1)}%
              </dd>
            </div>
          </dl>

          <Link
            href={stage.href}
            className="focus-ring mt-5 inline-flex items-center gap-1.5 rounded-r-sm text-sm font-semibold text-primary-text hover:text-primary"
          >
            See how {stage.owner.toLowerCase()} works
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
