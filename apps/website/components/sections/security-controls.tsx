"use client";

import { Lock, KeyRound, BrainCircuit, ScrollText, ServerCog, Check } from "lucide-react";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const groups = [
  {
    key: "data",
    label: "Data protection",
    icon: Lock,
    intro: "Customer data is encrypted, minimised and kept where you choose.",
    items: [
      "Encryption in transit (TLS 1.2+) and at rest (AES-256)",
      "Region-pinned storage and processing, including India (Mumbai)",
      "Field-level masking for PII such as phone, email and ID numbers",
      "Configurable retention policies and right-to-erasure workflows",
      "Customer data is never used to train shared AI models",
    ],
  },
  {
    key: "access",
    label: "Access control",
    icon: KeyRound,
    intro: "Every person sees exactly what their role allows — nothing more.",
    items: [
      "SAML single sign-on with enforced MFA",
      "SCIM provisioning and de-provisioning",
      "Eight built-in roles plus custom roles and scoped permissions",
      "IP allow-listing and session controls",
      "Approval workflows for budgets, templates and data exports",
    ],
  },
  {
    key: "ai",
    label: "AI safety",
    icon: BrainCircuit,
    intro: "AI agents are grounded, guarded, evaluated and observable.",
    items: [
      "Answers grounded in approved knowledge with source citations",
      "Topic, tone and PII guardrails enforced on every response",
      "Pre-release evaluations for accuracy, tone and hallucination",
      "Human handoff on intent, sentiment or value thresholds",
      "Full trace of every prompt, tool call and decision",
    ],
  },
  {
    key: "compliance",
    label: "Compliance",
    icon: ScrollText,
    intro: "Built to help you meet India's DPDP Act, TRAI DLT and sector rules.",
    items: [
      "Purpose-level consent capture and preference centres",
      "DND registry checks before every outbound message",
      "DLT-registered SMS templates and headers",
      "Immutable audit trail of changes, exports and logins",
      "One-click audit evidence export",
    ],
  },
  {
    key: "resilience",
    label: "Resilience",
    icon: ServerCog,
    intro: "Designed to stay up when your campaigns peak.",
    items: [
      "Horizontally scaled, multi-zone architecture",
      "Automated backups with point-in-time recovery",
      "Rate limiting, throttling and provider failover per channel",
      "24/7 monitoring and incident response",
      "Enterprise SLAs available",
    ],
  },
];

export function SecurityControls() {
  return (
    <Tabs defaultValue="data" className="items-center gap-10">
      <div className="w-full overflow-x-auto pb-2 [scrollbar-width:none]">
        <TabsList className="mx-auto">
          {groups.map((g) => (
            <TabsTrigger key={g.key} value={g.key}>
              <g.icon aria-hidden /> {g.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>
      {groups.map((g) => (
        <TabsContent key={g.key} value={g.key} className="w-full">
          <div className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
                <g.icon className="size-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-2xl font-bold">{g.label}</h3>
              <p className="mt-2 leading-relaxed text-fg-muted">{g.intro}</p>
            </div>
            <ul className="grid gap-3">
              {g.items.map((it, i) => (
                <motion.li
                  key={it}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-elevated px-4 py-3.5"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" aria-hidden />
                  </span>
                  <span className="text-sm font-medium">{it}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
