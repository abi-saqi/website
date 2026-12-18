"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessagesSquare, BrainCircuit, GitBranch, Database, Plug, ShieldCheck } from "lucide-react";
import { ChannelIcon } from "@/components/brand/channel-icon";
import { channels } from "@/lib/content";
import { cn } from "@/lib/utils";

const layers = [
  {
    key: "channels",
    icon: MessagesSquare,
    name: "Channels",
    body: "Twelve inbound and outbound channels, each with delivery, consent and rate controls handled for you.",
    tags: [] as string[],
  },
  {
    key: "ai",
    icon: BrainCircuit,
    name: "AI agents & Copilot",
    body: "Chat and voice agents, reply assist and Copilot insights — grounded in your knowledge and evaluated before release.",
    tags: ["Bot Studio", "Voice AI", "AI Studio", "Copilot"],
  },
  {
    key: "orchestration",
    icon: GitBranch,
    name: "Orchestration",
    body: "Journeys, campaigns, cadences, routing and workflows decide what happens next for every customer.",
    tags: ["Journeys", "Campaigns", "Lead routing", "Workflows"],
  },
  {
    key: "data",
    icon: Database,
    name: "Customer data",
    body: "Identity resolution, real-time events, computed traits and live audiences in one profile store.",
    tags: ["Profiles", "Events", "Traits", "Audiences"],
  },
  {
    key: "integrations",
    icon: Plug,
    name: "Integrations",
    body: "Two-way connectors to CRM, ERP, commerce, payments, warehouses and AI models, plus REST API and webhooks.",
    tags: ["CRM", "Commerce", "Payments", "Warehouse"],
  },
];

export function Architecture() {
  const [active, setActive] = useState("ai");
  const layer = layers.find((l) => l.key === active)!;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="relative space-y-2.5" role="listbox" aria-label="Platform layers">
        {layers.map((l, i) => {
          const on = l.key === active;
          return (
            <motion.button
              key={l.key}
              type="button"
              role="option"
              aria-selected={on}
              onMouseEnter={() => setActive(l.key)}
              onFocus={() => setActive(l.key)}
              onClick={() => setActive(l.key)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "flex w-full items-center gap-4 rounded-2xl border p-4 text-left outline-none transition-all duration-300 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                on
                  ? "scale-[1.02] border-primary bg-gradient-to-r from-e600 to-e700 text-white shadow-pop"
                  : "border-border bg-card hover:border-primary/40",
              )}
              style={{ marginInline: `${i * 2}%` }}
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-xl",
                  on ? "bg-white/15" : "bg-accent text-primary",
                )}
              >
                <l.icon className="size-5" aria-hidden />
              </span>
              <span className="font-semibold">{l.name}</span>
              <span className="ml-auto hidden flex-wrap justify-end gap-1.5 sm:flex">
                {l.key === "channels"
                  ? channels
                      .slice(0, 7)
                      .map((c) => (
                        <ChannelIcon key={c.key} channel={c.key} className="size-6 rounded-md" />
                      ))
                  : l.tags.map((t) => (
                      <span
                        key={t}
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          on ? "bg-white/15" : "bg-muted text-fg-muted",
                        )}
                      >
                        {t}
                      </span>
                    ))}
              </span>
            </motion.button>
          );
        })}
        <div className="flex items-center gap-3 rounded-2xl border border-dashed border-primary/50 bg-accent/50 p-4 text-sm font-semibold text-accent-foreground">
          <ShieldCheck className="size-5 text-primary" aria-hidden /> Governance spans every layer:
          consent, RBAC, guardrails, audit, residency
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={layer.key}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="rounded-3xl border border-border bg-card p-8 shadow-card"
          aria-live="polite"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
            <layer.icon className="size-6" aria-hidden />
          </span>
          <h3 className="mt-5 text-2xl font-bold">{layer.name}</h3>
          <p className="mt-3 leading-relaxed text-fg-muted">{layer.body}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
