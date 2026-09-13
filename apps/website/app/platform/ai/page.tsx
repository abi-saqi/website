import type { Metadata } from "next";
import { ArrowRight, BookOpen, Quote, ShieldAlert, Sparkles, TrendingUp } from "lucide-react";
import {
  PlatformHeader,
  PlatformNext,
  ConsoleFrame,
  Chip,
} from "@/components/platform/platform-chrome";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { AI_INSIGHTS, AI_INTENTS, AI_KNOWLEDGE, AI_TRANSCRIPT } from "@/lib/platform";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "AI insight — findings that change what runs next",
  description:
    "The model reads every call and thread, grounds its answers in your own documents, and turns what it finds into a changed cadence, a new routing condition, or a re-scored lead.",
};

const GUARDRAILS = [
  {
    title: "Grounded, or it does not answer",
    body: "Replies are drawn from your own documents and must cite the passage they came from. With no supporting source, the bot hands to a human instead of inventing an answer.",
  },
  {
    title: "PII is redacted before the model sees it",
    body: "Numbers, addresses and identifiers are stripped on the way in and restored on the way out, so a transcript can be analysed without shipping a customer's details to a model provider.",
  },
  {
    title: "Handoff is a confidence threshold",
    body: "Low confidence, a detected escalation intent, or sentiment falling mid-conversation all route to a person — with the whole thread attached, so nobody asks the customer to start again.",
  },
  {
    title: "Every change is testable",
    body: "Prompts are versioned and run against a regression set before they go live. A change that reads better but converts worse shows up before your customers see it.",
  },
];

export default function AiPage() {
  return (
    <>
      <PlatformHeader
        section="AI insight"
        title="A finding is only useful if it changes the next run."
        subtitle="48.2K prompt requests · 7 days · v12 live · grounded on 5 sources"
        lede="Most AI features end at a summary. The point of this one is the loop: the model reads what happened, and the thing it notices rewrites a cadence, a routing rule, or a score — automatically, and with the evidence attached."
        stats={[
          { label: "Prompts · 7d", value: "48.2K", delta: "+22%" },
          { label: "Deflection", value: "64%" },
          { label: "Handoff accuracy", value: "97.1%" },
          { label: "Live findings", value: String(AI_INSIGHTS.length) },
        ]}
      />

      {/* The loop — the argument of the whole page. */}
      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Insight → action"
            title="What the model noticed, and what changed because of it"
            description="Each row is a real finding from the console, the evidence behind it, and the change it made somewhere else in the platform. This is the part that compounds."
          />

          <RevealGroup className="mt-14 flex flex-col gap-3">
            {AI_INSIGHTS.map((ins) => (
              <RevealItem key={ins.finding}>
                <div className="grid gap-5 rounded-r border border-border bg-surface p-5 sm:p-6 lg:grid-cols-[1.15fr_auto_1fr]">
                  <div className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
                      <Sparkles className="h-3 w-3" />
                      Finding
                    </span>
                    <p className="mt-2 text-sm font-semibold leading-6 text-fg">{ins.finding}</p>
                    <p className="font-mono-tabular mt-2 text-[11px] text-fg-dim">{ins.evidence}</p>
                  </div>

                  <span
                    aria-hidden
                    className="hidden items-center justify-center text-fg-dim lg:flex"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>

                  <div className="min-w-0 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
                      Change applied
                    </span>
                    <p className="mt-2 text-sm leading-6 text-fg-muted">{ins.action}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
                      <TrendingUp className="h-3 w-3" />
                      {ins.lift}
                    </span>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* The agent itself. */}
      <section className="ink ink-glow relative border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="The agent"
            title="Qualification, in the customer's own words"
            description="The sales qualifier asks three things — team size, use case, timeline — then captures the email and books the call. Everything it learns is written to the profile, not left in a chat log."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <ConsoleFrame
                path="app.saqi.ai/ai-studio · sandbox"
                actions={<Chip tone="muted">v12</Chip>}
              >
                <ol className="flex flex-col gap-3 p-5">
                  {AI_TRANSCRIPT.map((t, i) => (
                    <li
                      key={i}
                      className={t.who === "ai" ? "flex justify-start" : "flex justify-end"}
                    >
                      <div
                        className={`max-w-[85%] rounded-r px-3.5 py-2.5 text-[13px] leading-6 ${
                          t.who === "ai"
                            ? "border border-border bg-elevated text-fg"
                            : "bg-raised text-fg-muted"
                        }`}
                      >
                        <span className="mb-1 block text-[9px] font-semibold uppercase tracking-wider text-fg-dim">
                          {t.who === "ai" ? "Assistant" : "Customer"}
                        </span>
                        {t.text}
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-2 border-t border-border px-5 py-3">
                  <Chip tone="accent">
                    <Quote className="h-3 w-3" />
                    Intent · pricing_inquiry
                  </Chip>
                  <Chip>Seats · 200</Chip>
                  <Chip>Timeline · 6 weeks</Chip>
                  <Chip>Score +42</Chip>
                </div>
              </ConsoleFrame>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col gap-4">
                <div className="rounded-r border border-border bg-surface p-5">
                  <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
                    <BookOpen className="h-3 w-3" />
                    Grounded on
                  </p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {AI_KNOWLEDGE.map((k) => (
                      <li
                        key={k}
                        className="rounded-r-sm border border-border bg-elevated px-2.5 py-2 text-[12px] text-fg-muted"
                      >
                        {k}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-r border border-border bg-surface p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
                    Intent library
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {AI_INTENTS.map((i) => (
                      <code
                        key={i}
                        className="font-mono-tabular rounded-full border border-border px-2 py-0.5 text-[10px] text-fg-muted"
                      >
                        {i}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Guardrails */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Guardrails"
            title="What stops it saying something you would have to apologise for"
            description="An assistant that talks to customers is a liability surface. These four are not settings — they are how the thing is built."
          />

          <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2">
            {GUARDRAILS.map((g) => (
              <RevealItem key={g.title}>
                <div className="flex h-full gap-4 rounded-r border border-border bg-surface p-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                    <ShieldAlert className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-fg">{g.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-fg-muted">{g.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <PlatformNext
        links={[
          {
            href: "/platform/campaigns",
            label: "Campaigns & cadences",
            desc: "The cadence the day-1 finding rewrote.",
          },
          {
            href: "/platform/workflows",
            label: "Workflows & routing",
            desc: "Where the competitor-mention condition now lives.",
          },
          {
            href: "/platform",
            label: "The whole loop",
            desc: "How reach, qualify, assign and improve fit together.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
