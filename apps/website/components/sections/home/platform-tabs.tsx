"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Boxes } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ModuleMock } from "@/components/mocks/module-mocks";
import { modules, pillars, type PillarKey } from "@/lib/content";

export function PlatformTabs() {
  const [tab, setTab] = useState<PillarKey>("ai");
  const pillarModules = modules.filter((m) => m.pillar === tab);
  const [pick, setPick] = useState<Record<string, string>>({});
  const current = modules.find((m) => m.slug === pick[tab]) ?? pillarModules[0]!;
  const pillar = pillars.find((p) => p.key === tab)!;

  return (
    <Section id="platform">
      <SectionHeading
        eyebrow="Platform"
        eyebrowIcon={<Boxes />}
        title={
          <>
            The intelligence behind <span className="text-gradient">every interaction</span>
          </>
        }
        description="Thirteen modules on one data model. Pick a capability to see it in the product."
      />
      <Tabs
        value={tab}
        onValueChange={(v) => setTab(v as PillarKey)}
        className="mt-12 items-center gap-10"
      >
        <div className="w-full overflow-x-auto pb-2 [scrollbar-width:none]">
          <TabsList className="mx-auto">
            {pillars.map((p) => (
              <TabsTrigger key={p.key} value={p.key}>
                {p.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <div className="grid w-full items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold text-primary">{pillar.label}</p>
            <p className="mt-1 text-2xl font-bold leading-snug">{pillar.summary}</p>
            <div
              className="mt-6 space-y-2"
              role="radiogroup"
              aria-label={`${pillar.label} modules`}
            >
              {pillarModules.map((m) => {
                const on = m.slug === current.slug;
                return (
                  <button
                    key={m.slug}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => setPick((p) => ({ ...p, [tab]: m.slug }))}
                    className={
                      "flex w-full items-start gap-4 rounded-2xl border p-4 text-left outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50 " +
                      (on
                        ? "border-primary/50 bg-accent shadow-card"
                        : "border-border bg-card hover:border-primary/30")
                    }
                  >
                    <span
                      className={
                        "flex size-10 shrink-0 items-center justify-center rounded-xl " +
                        (on ? "bg-primary text-primary-foreground" : "bg-muted text-primary")
                      }
                    >
                      <m.icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold">{m.name}</span>
                      <span className="block text-sm text-fg-muted">{m.short}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {current.features.slice(0, 4).map((f) => (
                    <li key={f.title} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span className="font-medium">{f.title}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/platform/${current.slug}/`}
                  className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Explore {current.name}{" "}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative min-w-0">
            <div
              aria-hidden
              className="absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-br from-e300/30 via-transparent to-teal/20 blur-2xl dark:from-e700/25"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <ModuleMock kind={current.mock} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Tabs>
    </Section>
  );
}
