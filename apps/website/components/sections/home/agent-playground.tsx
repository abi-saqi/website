"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  RotateCcw,
  Sparkles,
  Database,
  Search,
  CalendarCheck,
  Route,
  Package,
  CreditCard,
  Languages,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ChannelIcon } from "@/components/brand/channel-icon";
import { LogoMark } from "@/components/brand/logo";
import type { ChannelKey } from "@/lib/content";
import { cn } from "@/lib/utils";

type Tool = { icon: typeof Bot; label: string };
type Scenario = {
  id: string;
  prompt: string;
  intent: string;
  lang: string;
  tools: Tool[];
  reply: string;
  outcome: string;
};

const scenarios: Scenario[] = [
  {
    id: "pricing",
    prompt: "Hi, what's your pricing for 200 seats?",
    intent: "pricing_inquiry · 0.96",
    lang: "English",
    tools: [
      { icon: Search, label: "Knowledge · pricing_policy.pdf" },
      { icon: Database, label: "CRM · no existing account" },
      { icon: Route, label: "Score 82 → route to Enterprise AE" },
    ],
    reply:
      "Great question! Volume pricing kicks in at 100+ seats, so we'd tailor a quote for your team. Could you share your work email? I'll send a tailored quote and book a 15-minute walkthrough with our team.",
    outcome: "SQL created · ₹36 L pipeline",
  },
  {
    id: "order",
    prompt: "Mera order #48201 kab aayega?",
    intent: "order_status · 0.98",
    lang: "Hinglish",
    tools: [
      { icon: Languages, label: "Detected language · hi-en" },
      { icon: Package, label: "Commerce · order #48201 shipped" },
      { icon: Database, label: "Profile · VIP tier, 14 orders" },
    ],
    reply:
      "Aapka order #48201 kal dispatch ho gaya hai 📦 Expected delivery: kal shaam 7 baje tak. Tracking link bhej raha hoon — aur VIP member hone ke naate aapke next order par free express delivery hai!",
    outcome: "Ticket deflected · CSAT 5/5",
  },
  {
    id: "drive",
    prompt: "I'd like to book a test drive this weekend",
    intent: "test_drive_booking · 0.93",
    lang: "English",
    tools: [
      { icon: Database, label: "Profile · pincode 560034" },
      { icon: Route, label: "Dealer · Koramangala (2.1 km)" },
      { icon: CalendarCheck, label: "Calendar · Sat 11:00 AM free" },
    ],
    reply:
      "Lovely! The nearest showroom is Koramangala, 2.1 km away. I can book Saturday at 11:00 AM or Sunday at 4:00 PM. Which works better? I'll send a reminder and directions on WhatsApp.",
    outcome: "Test drive booked · dealer notified",
  },
  {
    id: "emi",
    prompt: "I missed my EMI, can I still pay without a penalty?",
    intent: "collections · 0.91",
    lang: "English",
    tools: [
      { icon: Database, label: "Loan · 1 EMI overdue, 3 days" },
      { icon: Search, label: "Policy · grace period 7 days" },
      { icon: CreditCard, label: "Payments · link generated" },
    ],
    reply:
      "No worries — you're within the 7-day grace period, so there's no penalty if you pay by Friday. Here's a secure payment link for ₹18,240. Would you like me to set up auto-debit for future EMIs?",
    outcome: "Payment link sent · promise to pay",
  },
];

const skins: { key: ChannelKey; label: string }[] = [
  { key: "whatsapp", label: "WhatsApp" },
  { key: "web", label: "Web chat" },
  { key: "instagram", label: "Instagram" },
];

type Phase = "idle" | "thinking" | "tools" | "typing" | "done";

export function AgentPlayground() {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [toolsShown, setToolsShown] = useState(0);
  const [typed, setTyped] = useState("");
  const [skin, setSkin] = useState<ChannelKey>("whatsapp");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const run = (s: Scenario) => {
    clear();
    setScenario(s);
    setTyped("");
    setToolsShown(0);
    setPhase("thinking");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setToolsShown(s.tools.length);
      setTyped(s.reply);
      setPhase("done");
      return;
    }
    const at = (ms: number, fn: () => void) => timers.current.push(setTimeout(fn, ms));
    at(700, () => setPhase("tools"));
    s.tools.forEach((_, i) => at(900 + i * 650, () => setToolsShown(i + 1)));
    const start = 900 + s.tools.length * 650 + 300;
    at(start, () => setPhase("typing"));
    const words = s.reply.split(" ");
    words.forEach((_, i) => at(start + i * 45, () => setTyped(words.slice(0, i + 1).join(" "))));
    at(start + words.length * 45 + 200, () => setPhase("done"));
  };

  const reset = () => {
    clear();
    setScenario(null);
    setPhase("idle");
    setTyped("");
    setToolsShown(0);
  };

  const header = {
    whatsapp: "bg-[#075e54]",
    web: "bg-primary",
    instagram: "bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f77737]",
  }[skin as "whatsapp" | "web" | "instagram"];

  return (
    <Section id="agents">
      <SectionHeading
        eyebrow="Try it live"
        eyebrowIcon={<Bot />}
        title={
          <>
            Watch an AI agent <span className="text-gradient">reason and act</span>
          </>
        }
        description="Pick a customer message. See the agent detect intent, call your systems and resolve it — with every step traced."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr_0.9fr]">
        {/* Scenarios */}
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fg-dim">
            1 · Choose a message
          </p>
          {scenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => run(s)}
              aria-pressed={scenario?.id === s.id}
              className={cn(
                "w-full rounded-2xl border p-4 text-left text-sm font-medium outline-none transition-all focus-visible:ring-[3px] focus-visible:ring-ring/50",
                scenario?.id === s.id
                  ? "border-primary/60 bg-accent shadow-card"
                  : "border-border bg-card hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card",
              )}
            >
              &ldquo;{s.prompt}&rdquo;
            </button>
          ))}
          <p className="pt-2 text-xs font-semibold uppercase tracking-[0.14em] text-fg-dim">
            2 · Pick a channel
          </p>
          <div className="flex flex-wrap gap-2">
            {skins.map((k) => (
              <button
                key={k.key}
                type="button"
                aria-pressed={skin === k.key}
                onClick={() => setSkin(k.key)}
                className={cn(
                  "flex items-center gap-2 rounded-full border py-1.5 pl-1.5 pr-3 text-xs font-semibold outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  skin === k.key
                    ? "border-primary bg-accent text-accent-foreground"
                    : "border-border text-fg-muted hover:text-fg",
                )}
              >
                <ChannelIcon channel={k.key} className="size-6 rounded-full" /> {k.label}
              </button>
            ))}
          </div>
        </div>

        {/* Phone */}
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-[2.2rem] border-[6px] border-[#0b0f0d] bg-card shadow-pop dark:border-[#1d2a24]">
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-white transition-colors",
                header,
              )}
            >
              <LogoMark
                className="size-8 rounded-full bg-white/90 p-0.5"
                animate={phase === "thinking" || phase === "tools" ? "spin" : "idle"}
              />
              <div className="leading-tight">
                <p className="text-sm font-semibold">Acme Assistant</p>
                <p className="text-[11px] opacity-80">
                  {phase === "idle" || phase === "done" ? "online" : "typing…"}
                </p>
              </div>
            </div>
            <div
              className={cn(
                "flex h-[380px] flex-col gap-2.5 overflow-y-auto p-4 text-[13px]",
                skin === "whatsapp" ? "bg-[#efeae2] dark:bg-[#0b141a]" : "bg-elevated",
              )}
              aria-live="polite"
            >
              {!scenario && (
                <div className="m-auto max-w-[220px] text-center text-sm text-fg-muted">
                  <Sparkles className="mx-auto mb-2 size-6 text-primary" aria-hidden />
                  Choose a customer message to start the conversation.
                </div>
              )}
              <AnimatePresence>
                {scenario && (
                  <motion.p
                    key={scenario.id + "-u"}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={cn(
                      "ml-auto max-w-[82%] rounded-2xl rounded-br-md px-3.5 py-2 shadow-sm",
                      skin === "whatsapp"
                        ? "bg-[#d9fdd3] text-[#111] dark:bg-[#005c4b] dark:text-[#e9edef]"
                        : "bg-primary text-primary-foreground",
                    )}
                  >
                    {scenario.prompt}
                  </motion.p>
                )}
                {scenario && (phase === "thinking" || phase === "tools") && (
                  <motion.div
                    key="dots"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex w-fit gap-1 rounded-2xl bg-card px-3.5 py-3 shadow-sm"
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="size-1.5 rounded-full bg-fg-dim"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </motion.div>
                )}
                {scenario && typed && (
                  <motion.p
                    key={scenario.id + "-a"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-[86%] rounded-2xl rounded-bl-md bg-card px-3.5 py-2 text-fg shadow-sm dark:bg-[#202c33]"
                  >
                    {typed}
                    {phase === "typing" && (
                      <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary align-middle" />
                    )}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Trace */}
        <div className="flex flex-col rounded-3xl border border-border bg-[#04120d] p-5 text-e100 shadow-card">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-e400">
              <span
                className={cn(
                  "size-1.5 rounded-full bg-e400",
                  phase !== "idle" && phase !== "done" && "animate-pulse",
                )}
              />{" "}
              Agent trace
            </p>
            {scenario && (
              <Button
                variant="inverse-outline"
                size="sm"
                className="h-7 px-3 text-[11px]"
                onClick={reset}
              >
                <RotateCcw className="size-3" aria-hidden /> Reset
              </Button>
            )}
          </div>
          {!scenario ? (
            <p className="mt-6 text-sm text-e100/60">
              The agent&apos;s reasoning, tool calls and outcome will appear here.
            </p>
          ) : (
            <div className="mt-5 space-y-4 font-mono text-[12px]">
              <div>
                <p className="text-e500">intent</p>
                <p className="mt-0.5 text-white">{scenario.intent}</p>
              </div>
              <div>
                <p className="text-e500">language</p>
                <p className="mt-0.5 text-white">{scenario.lang}</p>
              </div>
              <div>
                <p className="text-e500">tools</p>
                <ul className="mt-1.5 space-y-1.5">
                  {scenario.tools.slice(0, toolsShown).map((t) => (
                    <motion.li
                      key={t.label}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-e50"
                    >
                      <t.icon className="size-3.5 shrink-0 text-e400" aria-hidden /> {t.label}
                    </motion.li>
                  ))}
                </ul>
              </div>
              <AnimatePresence>
                {phase === "done" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-e700 bg-e900/50 p-3"
                  >
                    <p className="text-e400">outcome</p>
                    <p className="mt-0.5 font-sans text-sm font-semibold text-white">
                      {scenario.outcome}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
