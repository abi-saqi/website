"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { MessageCircle, BrainCircuit, GitBranch, Workflow, TrendingUp } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: MessageCircle,
    title: "Customer reaches out",
    flow: "Message → omnichannel entry",
    body: "A customer taps a Click-to-WhatsApp ad, calls your number or opens web chat. Saqi resolves who they are and loads their full profile.",
    log: ["Inbound · WhatsApp", "Identity matched · CUS-10240", "Profile loaded · 248 attributes"],
  },
  {
    icon: BrainCircuit,
    title: "AI understands",
    flow: "Intent + context",
    body: "The agent detects intent, sentiment and language — including Hinglish — and grounds itself in your knowledge and the customer's history.",
    log: ["Intent · pricing_inquiry (0.94)", "Language · hi-en", "Sentiment · positive"],
  },
  {
    icon: GitBranch,
    title: "AI decides",
    flow: "Reason → next best action",
    body: "Within your guardrails it chooses the next best action: answer, qualify, offer, schedule or escalate to a human with a written summary.",
    log: ["Policy check · passed", "Lead score · 86 → SQL", "Action · book demo"],
  },
  {
    icon: Workflow,
    title: "Work gets done",
    flow: "Execute actions automatically",
    body: "Saqi books the slot, updates the CRM, routes the deal to the right owner and enrols the customer in a follow-up journey.",
    log: [
      "Calendar · Thu 4:00 PM booked",
      "CRM · deal created ₹36 L",
      "Journey · Demo prep enrolled",
    ],
  },
  {
    icon: TrendingUp,
    title: "Outcomes are measured",
    flow: "Measure → optimise",
    body: "Every step is attributed to pipeline and revenue, so you can see which channels, agents and journeys actually move the number.",
    log: ["Attributed · Monsoon CTWA", "Pipeline · +₹36 L", "Agent eval · 94% quality"],
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const DURATION = 5000;

  useEffect(() => {
    if (!inView || paused || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => clearTimeout(t);
  }, [active, inView, paused, reduce]);

  const step = steps[active]!;

  return (
    <Section id="how" tone="muted">
      <SectionHeading
        eyebrow="How it works"
        eyebrowIcon={<Workflow />}
        title={
          <>
            From customer input to <span className="text-gradient">intelligent resolution</span>
          </>
        }
        description="A message becomes an outcome through understanding, reasoning, action and measurement."
      />
      <div
        ref={ref}
        className="mt-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          role="tablist"
          aria-label="How Saqi works"
          className="relative grid grid-cols-5 gap-2 sm:gap-4"
        >
          <div
            aria-hidden
            className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-border-strong sm:block"
          />
          <motion.div
            aria-hidden
            className="absolute left-[10%] top-7 hidden h-px origin-left bg-primary sm:block"
            animate={{ width: `${(active / (steps.length - 1)) * 80}%` }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
          {steps.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={s.title}
                role="tab"
                id={`how-tab-${i}`}
                aria-selected={on}
                aria-controls="how-panel"
                onClick={() => setActive(i)}
                className="group relative flex flex-col items-center gap-3 rounded-2xl p-1 text-center outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <span
                  className={cn(
                    "relative flex size-14 items-center justify-center rounded-2xl border bg-card shadow-card transition-all duration-300",
                    on
                      ? "scale-110 border-primary bg-primary text-primary-foreground shadow-pop"
                      : done
                        ? "border-e300 text-primary dark:border-e700"
                        : "text-fg-muted group-hover:text-primary",
                  )}
                >
                  <s.icon className="size-6" aria-hidden />
                  {on && !reduce && !paused && (
                    <svg
                      className="absolute -inset-1.5 size-[calc(100%+12px)] -rotate-90"
                      viewBox="0 0 68 68"
                      aria-hidden
                    >
                      <motion.rect
                        x="1"
                        y="1"
                        width="66"
                        height="66"
                        rx="19"
                        fill="none"
                        stroke="var(--e400)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                      />
                    </svg>
                  )}
                </span>
                <span className="hidden text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-dim sm:block">
                  Step 0{i + 1}
                </span>
                <span
                  className={cn(
                    "hidden text-sm font-bold sm:block",
                    on ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="how-panel"
          role="tabpanel"
          aria-labelledby={`how-tab-${active}`}
          className="mx-auto mt-10 max-w-4xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="grid gap-6 rounded-3xl border border-border bg-card p-6 shadow-card sm:grid-cols-[1.2fr_1fr] sm:p-8"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Step 0{active + 1} · {step.flow}
                </p>
                <h3 className="mt-3 text-2xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{step.body}</p>
              </div>
              <div className="rounded-2xl bg-[#04120d] p-4 font-mono text-[12px] leading-relaxed text-e200 shadow-inner">
                <p className="mb-2 flex items-center gap-2 text-[10px] uppercase tracking-wider text-e500">
                  <span className="size-1.5 animate-pulse rounded-full bg-e400" /> saqi.trace
                </p>
                {step.log.map((l, i) => (
                  <motion.p
                    key={l}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.35 }}
                  >
                    <span className="text-e600">›</span> {l}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
