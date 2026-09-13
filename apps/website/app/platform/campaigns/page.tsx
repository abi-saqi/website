import type { Metadata } from "next";
import { CheckCircle2, Clock, FileCheck2, ShieldCheck, XCircle } from "lucide-react";
import { PlatformHeader, PlatformNext, Chip } from "@/components/platform/platform-chrome";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { CAMPAIGNS, CADENCES, TEMPLATES, CADENCE_CHANNEL_ICON } from "@/lib/platform";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Campaigns & cadences — reach, nurture, and the templates behind both",
  description:
    "Broadcast campaigns, multi-step nurture cadences with open, reply and conversion rates, and the approved template library every send draws from.",
};

const statusTone = {
  Running: "accent",
  Scheduled: "neutral",
  Draft: "muted",
  Paused: "warn",
  Completed: "muted",
} as const;

const templateTone = {
  Approved: "accent",
  "In review": "warn",
  Rejected: "muted",
} as const;

const templateIcon = {
  Approved: CheckCircle2,
  "In review": Clock,
  Rejected: XCircle,
} as const;

/** Longest cadence, so every timeline shares one horizontal scale. */
const maxDay = Math.max(...CADENCES.flatMap((c) => c.steps.map((s) => s.day)));

export default function CampaignsPage() {
  return (
    <>
      <PlatformHeader
        section="Campaigns & cadences"
        title="Reach is the easy half. Following up is the half that pays."
        subtitle="6 campaigns · 3,546 people mid-cadence · every send policy-checked"
        lede="A campaign goes out once. A cadence keeps going until someone replies, converts, or asks you to stop — and stops the instant any of those happen."
        stats={[
          { label: "Reached · 30d", value: "682K" },
          { label: "In cadence", value: "3,546" },
          { label: "Best reply rate", value: "42%", delta: "post-demo" },
          { label: "Attributed", value: "₹2.89 Cr" },
        ]}
      />

      {/* Campaign board */}
      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Campaigns"
            title="Every send carries its own revenue number"
            description="Not opens and clicks. The rightmost column is pipeline attributed back to the campaign that started the conversation."
          />

          <Reveal delay={0.1}>
            <div className="mt-14 overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse text-left">
                <caption className="sr-only">Campaigns with audience, delivery and attribution</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Campaign", "Channel", "Status", "Audience", "Sent", "CTR", "Attributed"].map(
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
                  {CAMPAIGNS.map((c) => (
                    <tr key={c.name}>
                      <th scope="row" className="px-4 py-4 text-left text-[13px] font-semibold text-fg">
                        {c.name}
                      </th>
                      <td className="px-4 py-4 text-[13px] text-fg-muted">{c.channel}</td>
                      <td className="px-4 py-4">
                        <Chip tone={statusTone[c.status]}>{c.status}</Chip>
                      </td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] text-fg-muted">
                        {c.audience.toLocaleString("en-IN")}
                      </td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] text-fg-muted">
                        {c.sent ? c.sent.toLocaleString("en-IN") : "—"}
                      </td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] text-fg-muted">
                        {c.ctr ? `${c.ctr}%` : "—"}
                      </td>
                      <td className="font-mono-tabular px-4 py-4 text-[13px] font-semibold text-fg">
                        {c.attributed}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cadences — a day-scale timeline per cadence. */}
      <section className="ink ink-glow relative border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Cadences"
            title="Multi-step follow-up, on a day scale"
            description="Each row is a real cadence, plotted on the same timeline so you can see how long a sequence actually runs — and what it earns."
          />

          <RevealGroup className="mt-14 flex flex-col gap-3">
            {CADENCES.map((c) => (
              <RevealItem key={c.id}>
                <div className="rounded-r border border-border bg-surface p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2.5 text-sm font-semibold text-fg">
                        {c.name}
                        {!c.active && <Chip tone="muted">Paused</Chip>}
                      </p>
                      <p className="mt-1 text-[11px] text-fg-dim">Starts when · {c.trigger}</p>
                    </div>
                    <dl className="flex shrink-0 gap-5 text-right">
                      {[
                        ["In flight", c.inCadence.toLocaleString("en-IN")],
                        ["Open", `${c.open}%`],
                        ["Reply", `${c.reply}%`],
                        ["Convert", `${c.conv}%`],
                      ].map(([k, v], i) => (
                        <div key={k}>
                          <dt className="text-[9px] uppercase tracking-wider text-fg-dim">{k}</dt>
                          <dd
                            className={`font-mono-tabular mt-0.5 text-sm font-semibold ${
                              i === 3 ? "text-primary" : "text-fg"
                            }`}
                          >
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Timeline. Steps are positioned by day on a shared scale,
                      so a 6-day cadence visibly runs longer than a 2-day one.

                      Only from `sm` up: the steps are absolutely placed and
                      128px wide, so on a phone the last one runs past the right
                      edge and takes the page into horizontal scroll. Below that
                      the same steps stack, which is also simply easier to read
                      on a narrow screen. */}
                  <div className="relative mt-6 hidden pt-8 sm:block">
                    {/* The rule sits on the icon centreline, not under the day
                        label — at 2.4rem it ran straight through the labels
                        and read as strikethrough. */}
                    <span aria-hidden className="absolute inset-x-0 top-16 h-px bg-border-strong" />
                    <ol className="relative flex">
                      {c.steps.map((s) => {
                        const Icon = CADENCE_CHANNEL_ICON[s.channel];
                        return (
                          <li
                            key={`${s.day}-${s.action}`}
                            className="absolute -translate-x-1/2"
                            style={{ left: `${(s.day / (maxDay || 1)) * 88 + 6}%`, top: 0 }}
                          >
                            <div className="flex w-32 flex-col items-center text-center">
                              <span className="font-mono-tabular mb-1.5 text-[10px] font-semibold text-fg-dim">
                                Day {s.day}
                              </span>
                              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border-strong bg-surface text-fg-muted">
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="mt-1.5 text-[10px] font-medium text-fg">
                                {s.channel}
                              </span>
                              <span className="mt-0.5 text-[10px] leading-tight text-fg-dim">
                                {s.action}
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                    {/* Reserves the height the absolutely-placed steps need. */}
                    <div aria-hidden className="h-28" />
                  </div>

                  <ol className="mt-5 flex flex-col gap-2 sm:hidden">
                    {c.steps.map((s) => {
                      const Icon = CADENCE_CHANNEL_ICON[s.channel];
                      return (
                        <li
                          key={`${s.day}-${s.action}`}
                          className="flex items-start gap-3 rounded-r-sm border border-border bg-elevated px-3 py-2.5"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface text-fg-muted">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0">
                            <span className="font-mono-tabular block text-[10px] font-semibold text-fg-dim">
                              Day {s.day} · {s.channel}
                            </span>
                            <span className="mt-0.5 block text-[12px] leading-5 text-fg">
                              {s.action}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Templates */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Templates"
            title="WhatsApp approval, managed for you"
            description="Meta has to approve a business template before it can send. Submission, category, rejection reasons and version history live here rather than in somebody's inbox."
          />

          <RevealGroup className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATES.map((t) => {
              const Icon = templateIcon[t.status];
              return (
                <RevealItem key={t.name}>
                  <div className="flex h-full flex-col rounded-r border border-border bg-surface p-5">
                    <div className="flex items-start justify-between gap-3">
                      <code className="font-mono-tabular text-[13px] font-semibold text-fg">
                        {t.name}
                      </code>
                      <Chip tone={templateTone[t.status]}>
                        <Icon className="h-3 w-3" />
                        {t.status}
                      </Chip>
                    </div>
                    <p className="mt-3 text-[11px] uppercase tracking-wider text-fg-dim">
                      {t.channel} · {t.category}
                    </p>
                    <p className="font-mono-tabular mt-auto pt-4 text-[11px] text-fg-muted">
                      {t.used ? `${t.used.toLocaleString("en-IN")} sends` : "Not yet sent"}
                    </p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-col gap-4 rounded-r border border-border bg-elevated p-6 sm:flex-row sm:items-start">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-r-sm border border-border bg-surface text-fg-muted">
                <ShieldCheck className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-fg">
                  Nothing on this page can send without clearing the gate
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-fg-muted">
                  Every campaign, every cadence step, every journey message passes one
                  non-bypassable check first: consent on this channel, suppression list, quiet
                  hours in the customer&apos;s own timezone, frequency cap, template category, and
                  spend cap. Nothing is ever dropped silently — a blocked send carries a reason
                  code you can read in the audit trail.
                </p>
                <p className="mt-3 flex items-center gap-2 text-[11px] text-fg-dim">
                  <FileCheck2 className="h-3.5 w-3.5" />
                  Hash-chained and exportable to your SIEM
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <PlatformNext
        links={[
          {
            href: "/platform/journeys",
            label: "Journeys",
            desc: "Where a campaign reply becomes a branching conversation.",
          },
          {
            href: "/platform/ai",
            label: "AI insight",
            desc: "How the post-demo cadence found its day-1 step.",
          },
          {
            href: "/platform/workflows",
            label: "Workflows & routing",
            desc: "What happens to the people who do reply.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
