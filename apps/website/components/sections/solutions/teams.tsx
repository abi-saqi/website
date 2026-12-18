"use client";

import Link from "next/link";
import { ArrowRight, Megaphone, TrendingUp, Headset, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { moduleBySlug } from "@/lib/content";
import { motion } from "framer-motion";

const teams = [
  {
    key: "marketing",
    label: "Marketing",
    icon: Megaphone,
    headline: "Acquire and nurture at a lower cost per customer",
    outcomes: [
      "Ads, forms and Click-to-WhatsApp traced to revenue",
      "Live segments that sync to ad networks",
      "Journeys that pick the best channel per customer",
    ],
    modules: ["acquisition-studio", "audience-builder", "journeys", "campaigns"],
  },
  {
    key: "sales",
    label: "Sales",
    icon: TrendingUp,
    headline: "Qualify, route and close faster",
    outcomes: [
      "AI qualification within seconds of a hand-raise",
      "Capacity-aware routing with SLA tracking",
      "Pipeline and tasks that update themselves",
    ],
    modules: ["bot-studio", "pipeline", "voice-ai", "web-capture"],
  },
  {
    key: "support",
    label: "Support & CX",
    icon: Headset,
    headline: "Resolve on every channel, around the clock",
    outcomes: [
      "AI agents that deflect routine queries",
      "One inbox with SLAs and AI-drafted replies",
      "CSAT and NPS written back to every profile",
    ],
    modules: ["conversations", "bot-studio", "voice-ai", "ai-studio"],
  },
  {
    key: "leadership",
    label: "Leadership",
    icon: Users,
    headline: "One view of revenue, risk and efficiency",
    outcomes: [
      "Board-ready MRR, NRR, CAC and payback",
      "Attribution across every channel and agent",
      "Governance and audit evidence on demand",
    ],
    modules: ["analytics", "governance", "customer-data-platform", "ai-studio"],
  },
];

export function Teams() {
  return (
    <Tabs defaultValue="marketing" className="items-center gap-10">
      <div className="w-full overflow-x-auto pb-2 [scrollbar-width:none]">
        <TabsList className="mx-auto">
          {teams.map((t) => (
            <TabsTrigger key={t.key} value={t.key}>
              <t.icon aria-hidden /> {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {teams.map((t) => (
        <TabsContent key={t.key} value={t.key} className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10 lg:grid-cols-2"
          >
            <div>
              <h3 className="text-2xl font-bold sm:text-3xl">{t.headline}</h3>
              <ul className="mt-6 space-y-3">
                {t.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-e500" aria-hidden />
                    <span className="text-fg-muted">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {t.modules.map((slug) => {
                const m = moduleBySlug(slug)!;
                return (
                  <Link
                    key={slug}
                    href={`/platform/${slug}/`}
                    className="group rounded-2xl border border-border bg-elevated p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
                  >
                    <m.icon className="size-5 text-primary" aria-hidden />
                    <p className="mt-3 font-semibold">{m.name}</p>
                    <p className="mt-1 text-xs text-fg-muted">{m.short}</p>
                    <ArrowRight
                      className="mt-3 size-4 text-primary transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
