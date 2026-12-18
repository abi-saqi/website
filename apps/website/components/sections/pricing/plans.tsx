"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, ArrowRight, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/components/providers/lead-modal-provider";
import { modules } from "@/lib/content";
import { cn } from "@/lib/utils";

type PlanKey = "launch" | "growth" | "enterprise";

const plans: { key: PlanKey; name: string; tagline: string; price: string; points: string[] }[] = [
  {
    key: "launch",
    name: "Launch",
    tagline: "For teams starting with AI on one or two channels",
    price: "Starts small, scales with you",
    points: [
      "Up to 3 channels",
      "Bot Studio + Conversations",
      "Web Capture & campaigns",
      "Up to 25K monthly profiles",
      "Email & chat support",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    tagline: "For growth teams running omnichannel journeys",
    price: "Volume-based pricing",
    points: [
      "All 12 channels",
      "Journeys, CDP & Audience Builder",
      "Voice AI & AI Studio",
      "Pipeline, routing & analytics",
      "Up to 500K monthly profiles",
      "Priority support & onboarding",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    tagline: "For regulated, multi-brand and high-volume organisations",
    price: "Custom agreement",
    points: [
      "Every module, unlimited brands",
      "SSO, SCIM, custom roles",
      "India data residency",
      "Governance, approvals & audit export",
      "Dedicated CSM & solutions engineer",
      "Enterprise SLAs",
    ],
  },
];

const moduleTier: Record<string, PlanKey> = {
  "bot-studio": "launch",
  conversations: "launch",
  "web-capture": "launch",
  campaigns: "launch",
  journeys: "growth",
  "customer-data-platform": "growth",
  "audience-builder": "growth",
  "voice-ai": "growth",
  "ai-studio": "growth",
  pipeline: "growth",
  analytics: "growth",
  "acquisition-studio": "growth",
  governance: "enterprise",
};
const order: PlanKey[] = ["launch", "growth", "enterprise"];
const max = (a: PlanKey, b: PlanKey) => (order.indexOf(a) >= order.indexOf(b) ? a : b);

const profileStops = [5000, 25000, 100000, 500000, 1000000, 5000000];

export function Plans() {
  const { openSales } = useLeadModal();
  const [picked, setPicked] = useState<string[]>(["bot-studio", "conversations"]);
  const [stop, setStop] = useState(1);
  const [residency, setResidency] = useState(false);

  const rec = useMemo<PlanKey>(() => {
    let r: PlanKey = "launch";
    picked.forEach((p) => (r = max(r, moduleTier[p] ?? "launch")));
    const profiles = profileStops[stop]!;
    if (profiles > 25000) r = max(r, "growth");
    if (profiles > 500000) r = max(r, "enterprise");
    if (residency) r = "enterprise";
    return r;
  }, [picked, stop, residency]);

  const pct = (stop / (profileStops.length - 1)) * 100;

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-display text-lg font-bold">
            <Sparkles className="size-5 text-primary" aria-hidden /> Build your plan
          </p>
          <p className="text-sm text-fg-muted" aria-live="polite">
            Recommended: <b className="text-primary">{plans.find((p) => p.key === rec)!.name}</b>
          </p>
        </div>
        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Which products do you need?</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {modules.map((m) => {
              const on = picked.includes(m.slug);
              return (
                <button
                  key={m.slug}
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setPicked((c) => (on ? c.filter((x) => x !== m.slug) : [...c, m.slug]))
                  }
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    on
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border text-fg-muted hover:border-primary/40 hover:text-fg",
                  )}
                >
                  <m.icon className="size-4" aria-hidden /> {m.name}
                  {on && <Check className="size-3.5 text-primary" aria-hidden />}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="profiles" className="text-sm font-medium">
                Monthly active customer profiles
              </label>
              <output
                htmlFor="profiles"
                className="font-display text-lg font-bold text-primary tabular"
              >
                {profileStops[stop]!.toLocaleString("en-IN")}
                {stop === profileStops.length - 1 ? "+" : ""}
              </output>
            </div>
            <input
              id="profiles"
              type="range"
              min={0}
              max={profileStops.length - 1}
              step={1}
              value={stop}
              onChange={(e) => setStop(Number(e.target.value))}
              className="range mt-3 w-full"
              style={{ "--pct": `${pct}%` } as React.CSSProperties}
            />
          </div>
          <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-border px-4 py-3 text-sm font-medium">
            <button
              type="button"
              role="switch"
              aria-checked={residency}
              onClick={() => setResidency((v) => !v)}
              className={cn(
                "relative h-6 w-11 rounded-full transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                residency ? "bg-primary" : "bg-border-strong",
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 size-5 rounded-full bg-white shadow transition-all",
                  residency ? "left-[22px]" : "left-0.5",
                )}
              />
            </button>
            Need SSO or India data residency
          </label>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map((p) => {
          const on = p.key === rec;
          return (
            <motion.div
              key={p.key}
              layout
              animate={{ scale: on ? 1.02 : 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className={cn(
                "relative flex flex-col rounded-3xl border p-7 transition-colors",
                on
                  ? "border-primary bg-gradient-to-b from-accent to-card shadow-pop"
                  : "border-border bg-card shadow-card",
              )}
            >
              {on && (
                <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                  Recommended for you
                </span>
              )}
              <p className="font-display text-2xl font-bold">{p.name}</p>
              <p className="mt-1.5 min-h-10 text-sm text-fg-muted">{p.tagline}</p>
              <p className="mt-6 font-display text-lg font-bold text-primary">{p.price}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {pt}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={on ? "default" : "secondary"}
                onClick={openSales}
              >
                {p.key === "enterprise" ? "Contact sales" : "Get a quote"}{" "}
                <ArrowRight aria-hidden />
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

const rows: {
  group: string;
  items: [string, boolean | string, boolean | string, boolean | string][];
}[] = [
  {
    group: "Channels & engagement",
    items: [
      ["Channels", "Up to 3", "All 12", "All 12"],
      ["Campaigns & templates", true, true, true],
      ["Journeys canvas", false, true, true],
      ["Sales cadences & surveys", false, true, true],
    ],
  },
  {
    group: "AI",
    items: [
      ["Bot Studio agents", "2", "Unlimited", "Unlimited"],
      ["Voice AI agents", false, true, true],
      ["AI Studio, evals & versioning", false, true, true],
      ["Bring your own model", false, false, true],
    ],
  },
  {
    group: "Data & sales",
    items: [
      ["Customer Data Platform", "Basic profiles", true, true],
      ["Audience Builder & ad sync", false, true, true],
      ["Pipeline, routing & workflows", false, true, true],
      ["Executive analytics", "Standard", true, true],
    ],
  },
  {
    group: "Security & support",
    items: [
      ["Roles & permissions", "Standard roles", "Standard roles", "Custom roles"],
      ["SSO (SAML) & SCIM", false, false, true],
      ["India data residency", false, false, true],
      ["Approvals & audit export", false, "Audit log", true],
      ["Support", "Email & chat", "Priority", "Dedicated CSM + SLA"],
    ],
  },
];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <Check className="mx-auto size-5 text-primary" aria-label="Included" />;
  if (v === false)
    return <Minus className="mx-auto size-4 text-fg-dim" aria-label="Not included" />;
  return <span className="text-sm font-medium">{v}</span>;
}

export function CompareTable() {
  return (
    <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-card">
      <table className="w-full min-w-[640px] text-left">
        <caption className="sr-only">Plan comparison</caption>
        <thead className="sticky top-0 bg-card">
          <tr className="border-b border-border">
            <th scope="col" className="p-5 text-sm font-semibold text-fg-muted">
              Features
            </th>
            {["Launch", "Growth", "Enterprise"].map((p) => (
              <th key={p} scope="col" className="p-5 text-center font-display text-base font-bold">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        {rows.map((g) => (
          <tbody key={g.group}>
            <tr>
              <th
                colSpan={4}
                scope="colgroup"
                className="bg-elevated px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-fg-dim"
              >
                {g.group}
              </th>
            </tr>
            {g.items.map(([name, a, b, c]) => (
              <tr
                key={name}
                className="border-t border-border transition-colors hover:bg-accent/40"
              >
                <th scope="row" className="p-5 text-sm font-medium">
                  {name}
                </th>
                <td className="p-5 text-center">
                  <Cell v={a} />
                </td>
                <td className="p-5 text-center">
                  <Cell v={b} />
                </td>
                <td className="p-5 text-center">
                  <Cell v={c} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
