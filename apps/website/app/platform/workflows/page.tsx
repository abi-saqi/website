import type { Metadata } from "next";
import { ArrowRight, Gauge, Pause, Play, Timer, Users, Zap } from "lucide-react";
import {
  PlatformHeader,
  PlatformNext,
  ConsoleFrame,
  Chip,
} from "@/components/platform/platform-chrome";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { WORKFLOWS, WORKFLOW_STATS, SCORING_RULES, ROUTING_RULES } from "@/lib/platform";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Workflows & routing — score the lead, assign the owner, start the clock",
  description:
    "If-this-then-that automations across every signal in your stack, transparent lead scoring where every point traces to a rule, and routing by territory, language and load.",
};

const activeScore = SCORING_RULES.filter((r) => r.active).reduce((a, r) => a + r.points, 0);

export default function WorkflowsPage() {
  return (
    <>
      <PlatformHeader
        section="Workflows & routing"
        title="Score the lead, assign the owner, start the clock."
        subtitle="42 active workflows · 18,420 runs in the last 24 hours · 99.4% success"
        lede="A journey decides what a customer sees. A workflow decides what your team does about it. Both read the same signals, and neither one needs a developer to change."
        stats={WORKFLOW_STATS}
      />

      {/* Workflow list — trigger to action chains, the console's own examples. */}
      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Automations"
            title="One trigger, a chain of actions"
            description="These five ship with the product. Every signal the platform can see — a form, a call, a cart, a ticket, a purchase — can start a chain like this."
          />

          <RevealGroup className="mt-14 flex flex-col gap-3">
            {WORKFLOWS.map((w) => (
              <RevealItem key={w.name}>
                <div className="glass grid items-start gap-4 rounded-r p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto]">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-fg">{w.name}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-1.5">
                      <Chip tone="accent">
                        <Zap className="h-3 w-3" />
                        {w.trigger}
                      </Chip>
                      {w.actions.map((a) => (
                        <span key={a} className="inline-flex items-center gap-1.5">
                          <ArrowRight className="h-3 w-3 shrink-0 text-fg-dim" />
                          <Chip>{a}</Chip>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 lg:justify-end">
                    <div className="text-right">
                      <p className="font-mono-tabular text-sm font-semibold text-fg">
                        {w.runs.toLocaleString("en-IN")}
                      </p>
                      <p className="text-[10px] uppercase tracking-wider text-fg-dim">runs · 7d</p>
                    </div>
                    <Chip tone={w.status === "Live" ? "accent" : "warn"}>
                      {w.status === "Live" ? (
                        <Play className="h-3 w-3" />
                      ) : (
                        <Pause className="h-3 w-3" />
                      )}
                      {w.status}
                    </Chip>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Scoring — a transparent ledger, not a black box. */}
      <section className="ink ink-glow relative border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Qualification"
            title="Every point traces back to a rule"
            description="A score nobody can explain is a score nobody trusts. Open any lead and this is the ledger — the signal, the rule that fired, the points it carried."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <Reveal>
              <ConsoleFrame
                path="app.saqi.ai/qualification-rules"
                actions={<Chip tone="muted">{SCORING_RULES.filter((r) => r.active).length} active</Chip>}
              >
                <table className="w-full text-left">
                  <caption className="sr-only">Lead scoring rules and their point values</caption>
                  <thead>
                    <tr className="border-b border-border">
                      <th
                        scope="col"
                        className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-fg-dim"
                      >
                        Signal
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-fg-dim"
                      >
                        Points
                      </th>
                      <th
                        scope="col"
                        className="px-5 py-3 text-right text-[10px] font-semibold uppercase tracking-wider text-fg-dim"
                      >
                        State
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {SCORING_RULES.map((r) => (
                      <tr key={r.signal} className={r.active ? "" : "opacity-45"}>
                        <th
                          scope="row"
                          className="px-5 py-3 text-left text-[13px] font-normal text-fg"
                        >
                          {r.signal}
                        </th>
                        <td className="font-mono-tabular px-5 py-3 text-right text-[13px] font-semibold text-fg">
                          +{r.points}
                        </td>
                        <td className="px-5 py-3 text-right text-[11px] text-fg-dim">
                          {r.active ? "On" : "Off"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-border-strong">
                      <th scope="row" className="px-5 py-3 text-left text-[13px] font-semibold text-fg">
                        Maximum attainable
                      </th>
                      <td className="font-mono-tabular px-5 py-3 text-right text-[13px] font-semibold text-primary">
                        {activeScore}
                      </td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </ConsoleFrame>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col gap-4">
                <div className="rounded-r border border-border bg-surface p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                    <Gauge className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-fg">
                    Thresholds you set, not a vendor
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-fg-muted">
                    Marketing-qualified at 50, sales-qualified at 70 — or wherever your team has
                    found the line. Change the number and the whole pipeline re-sorts on the next
                    signal, without a migration.
                  </p>
                </div>
                <div className="rounded-r border border-border bg-surface p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                    <Timer className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-fg">Decay is a rule too</h3>
                  <p className="mt-2 text-sm leading-6 text-fg-muted">
                    Scores fall when nothing happens. A lead who went quiet for three weeks stops
                    looking hot to the next rep who opens the queue.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Routing — the handoff. */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Routing"
            title="The right rep, while the lead is still warm"
            description="Rules are evaluated top down. The first match assigns the owner, attaches an SLA clock, and posts the whole thread to whoever picks it up."
          />

          <Reveal delay={0.1}>
            <div className="mt-14 overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-left">
                <caption className="sr-only">Lead routing rules in evaluation order</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Rule", "Channel", "Language", "Min. value", "Team", "Mode", "Matched · 7d"].map(
                      (h) => (
                        <th
                          key={h}
                          scope="col"
                          className="px-4 py-3 text-[10px] font-semibold uppercase tracking-wider text-fg-dim"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {ROUTING_RULES.map((r) => (
                    <tr key={r.name} className={r.active ? "" : "opacity-45"}>
                      <th scope="row" className="px-4 py-4 text-left text-[13px] font-semibold text-fg">
                        {r.name}
                        {!r.active && (
                          <span className="ml-2 text-[10px] font-normal uppercase tracking-wider text-fg-dim">
                            paused
                          </span>
                        )}
                      </th>
                      <td className="px-4 py-4 text-[13px] text-fg-muted">{r.channel}</td>
                      <td className="px-4 py-4 text-[13px] text-fg-muted">{r.language}</td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] text-fg-muted">
                        {r.minValue ? `₹${r.minValue.toLocaleString("en-IN")}` : "—"}
                      </td>
                      <td className="px-4 py-4 text-[13px] text-fg-muted">{r.team}</td>
                      <td className="px-4 py-4 text-[13px] text-fg-muted">{r.mode}</td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] font-semibold text-fg">
                        {r.matched}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-r border border-border bg-elevated px-5 py-4">
              <span className="flex items-center gap-2 text-sm text-fg-muted">
                <Users className="h-4 w-4 shrink-0 text-fg-dim" />
                Out-of-office and overflow reassign automatically
              </span>
              <span className="flex items-center gap-2 text-sm text-fg-muted">
                <Timer className="h-4 w-4 shrink-0 text-fg-dim" />
                Escalation fires before an SLA breaches, not after
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <PlatformNext
        links={[
          {
            href: "/platform/journeys",
            label: "Journeys",
            desc: "What the customer sees while these rules decide what your team does.",
          },
          {
            href: "/platform/ai",
            label: "AI insight",
            desc: "Where new routing conditions come from.",
          },
          {
            href: "/developers",
            label: "API & webhooks",
            desc: "Fire a workflow from your own backend with one POST.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
