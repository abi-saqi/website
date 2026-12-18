"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Orbit as OrbitIcon } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { LogoMark } from "@/components/brand/logo";
import { modules } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProductOrbit() {
  const [hover, setHover] = useState<string | null>(null);
  const active = modules.find((m) => m.slug === hover);
  const n = modules.length;

  return (
    <Section id="products" tone="muted" className="overflow-hidden">
      <SectionHeading
        eyebrow="Products"
        eyebrowIcon={<OrbitIcon />}
        title={
          <>
            Every capability, <span className="text-gradient">orbiting one customer</span>
          </>
        }
        description="A unified suite of AI-powered products to engage customers, automate work and drive growth. Hover to explore."
      />

      {/* Desktop orbit */}
      <div className="relative mx-auto mt-16 hidden aspect-square w-full max-w-[640px] md:block">
        <div
          aria-hidden
          className="absolute inset-[6%] rounded-full border border-dashed border-border-strong"
        />
        <div aria-hidden className="absolute inset-[22%] rounded-full border border-border" />
        <div
          aria-hidden
          className="absolute inset-[36%] rounded-full bg-[radial-gradient(closest-side,var(--hero-glow),transparent)]"
        />

        <div className="absolute inset-[34%] flex flex-col items-center justify-center rounded-full border border-e200 bg-card text-center shadow-pop dark:border-e800">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                className="px-6"
              >
                <active.icon className="mx-auto size-7 text-primary" aria-hidden />
                <p className="mt-2 font-display text-base font-bold leading-tight">{active.name}</p>
                <p className="mt-1 text-xs leading-snug text-fg-muted">{active.short}</p>
              </motion.div>
            ) : (
              <motion.div
                key="core"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center px-6"
              >
                <LogoMark className="size-16" />
                <p className="mt-3 font-display text-base font-bold leading-tight">
                  Saqi Engagement OS
                </p>
                <p className="mt-1 text-xs text-fg-muted">One platform, every touchpoint</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ul
          className={cn(
            "absolute inset-0 animate-spin-slow [animation-direction:reverse]",
            hover && "[animation-play-state:paused]",
          )}
          onMouseLeave={() => setHover(null)}
        >
          {modules.map((m, i) => {
            const angle = (i / n) * 360 - 90;
            const r = 44;
            const x = 50 + r * Math.cos((angle * Math.PI) / 180);
            const y = 50 + r * Math.sin((angle * Math.PI) / 180);
            return (
              <li
                key={m.slug}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <Link
                  href={`/platform/${m.slug}/`}
                  onMouseEnter={() => setHover(m.slug)}
                  onFocus={() => setHover(m.slug)}
                  onBlur={() => setHover(null)}
                  className={cn(
                    "flex animate-spin-slow flex-col items-center gap-1.5 rounded-2xl p-1 outline-none",
                    hover && "[animation-play-state:paused]",
                  )}
                  aria-label={`${m.name}: ${m.short}`}
                >
                  <span
                    className={cn(
                      "flex size-14 items-center justify-center rounded-2xl border bg-card shadow-card transition-all duration-300",
                      hover === m.slug
                        ? "scale-110 border-primary bg-primary text-primary-foreground shadow-pop"
                        : "text-primary hover:border-primary/50",
                    )}
                  >
                    <m.icon className="size-6" aria-hidden />
                  </span>
                  <span className="w-24 text-center text-[11px] font-semibold leading-tight text-fg">
                    {m.name}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Mobile grid */}
      <ul className="mt-12 grid grid-cols-2 gap-3 md:hidden">
        {modules.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/platform/${m.slug}/`}
              className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-card p-4 shadow-card"
            >
              <m.icon className="size-5 text-primary" aria-hidden />
              <span className="text-sm font-semibold">{m.name}</span>
              <span className="text-xs text-fg-muted">{m.short}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-10 text-center">
        <Link
          href="/platform"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
        >
          See the full platform{" "}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>
    </Section>
  );
}
