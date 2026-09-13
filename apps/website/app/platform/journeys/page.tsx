import type { Metadata } from "next";
import { Clock, RotateCcw, ShieldCheck, SplitSquareHorizontal } from "lucide-react";
import { PlatformHeader, PlatformNext, ConsoleFrame, Chip } from "@/components/platform/platform-chrome";
import { JourneyCanvas } from "@/components/platform/journey-canvas";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Journeys — branch on what the customer actually did",
  description:
    "A visual journey builder: triggers, waits, conditions and channel steps that branch on opens, replies, score or silence — and rejoin when the customer acts.",
};

const PRINCIPLES = [
  {
    icon: SplitSquareHorizontal,
    title: "Branch on behaviour, not on day number",
    body: "A sequence that sends step three on Wednesday regardless is a mail-merge. A journey asks what happened first — opened, replied, went quiet, crossed a score — and takes the branch that fits.",
  },
  {
    icon: Clock,
    title: "Waits respect the person, not the server",
    body: "Every wait resolves in the customer's own timezone and defers to quiet hours. A step scheduled for 2am in Pune does not fire at 2am in Pune.",
  },
  {
    icon: RotateCcw,
    title: "Branches rejoin",
    body: "Both sides of a fork come back to the same qualification step, so you are maintaining one journey with two paths rather than two journeys that slowly diverge.",
  },
  {
    icon: ShieldCheck,
    title: "Exit the moment they convert",
    body: "Nobody is nurtured after they have already bought. Conversion removes them from the journey, and from every cadence that would otherwise pick them up.",
  },
];

export default function JourneysPage() {
  return (
    <>
      <PlatformHeader
        section="Journeys"
        title="Branch on what the customer actually did."
        subtitle="Trial → Activation · auto-saved · 9 steps · 4,210 enrolled"
        lede="Journeys are where a lead's path stops being a schedule and starts being a response. Build the graph once; every enrolled customer walks their own route through it."
        stats={[
          { label: "Enrolled", value: "4,210" },
          { label: "Steps", value: "9" },
          { label: "Completion", value: "38.2%", delta: "+4.1pp" },
          { label: "Median time", value: "6d 4h" },
        ]}
      />

      <section className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="The builder"
            title="This is the journey, not a picture of one"
            description="The graph below is the console's shipped Trial → Activation journey. Select any step to see what it decides and why it sits where it does."
          />
          <Reveal delay={0.1}>
            <div className="mt-14">
              <JourneyCanvas />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ink ink-glow relative border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Why it is built this way"
            title="Four rules that separate a journey from a blast"
          />
          <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <RevealItem key={p.title}>
                <div className="flex h-full gap-4 rounded-r border border-border bg-surface p-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                    <p.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-fg">{p.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-fg-muted">{p.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Before it goes live"
            title="Test against last week's traffic"
            description="A journey is a program that messages people. It gets the same treatment as any other program — a dry run, a diff, and a version you can roll back to."
          />
          <Reveal delay={0.1}>
            <ConsoleFrame
              path="app.saqi.ai/journeys/trial-activation"
              actions={
                <span className="flex gap-1.5">
                  <Chip tone="muted">Test</Chip>
                  <Chip tone="muted">Versions</Chip>
                  <Chip tone="accent">Publish</Chip>
                </span>
              }
              className="mt-12"
            >
              <div className="divide-y divide-border">
                {[
                  {
                    v: "v14",
                    when: "Dry run · 3 minutes ago",
                    body: "Replayed against 7 days of real traffic. 1,204 would enrol, 38 would hit quiet hours and defer, 0 would breach a frequency cap.",
                    tone: "accent" as const,
                    tag: "Passed",
                  },
                  {
                    v: "v13",
                    when: "Published · 2 days ago",
                    body: "Moved the voice check-in from day 4 to day 2 after the AI flagged faster cooling on silent leads.",
                    tone: "muted" as const,
                    tag: "Live",
                  },
                  {
                    v: "v12",
                    when: "Rolled back · 6 days ago",
                    body: "Added a second email before the fork. Reply rate fell 4.1pp, so it was reverted the same afternoon.",
                    tone: "warn" as const,
                    tag: "Reverted",
                  },
                ].map((r) => (
                  <div key={r.v} className="flex flex-wrap items-start gap-x-4 gap-y-2 px-5 py-4">
                    <span className="font-mono-tabular w-10 shrink-0 text-xs font-semibold text-fg">
                      {r.v}
                    </span>
                    <div className="min-w-[12rem] flex-1">
                      <p className="text-sm leading-6 text-fg-muted">{r.body}</p>
                      <p className="font-mono-tabular mt-1 text-[11px] text-fg-dim">{r.when}</p>
                    </div>
                    <Chip tone={r.tone}>{r.tag}</Chip>
                  </div>
                ))}
              </div>
            </ConsoleFrame>
          </Reveal>
        </div>
      </section>

      <PlatformNext
        links={[
          {
            href: "/platform/workflows",
            label: "Workflows & routing",
            desc: "What scores the lead the journey just qualified, and who it lands on.",
          },
          {
            href: "/platform/campaigns",
            label: "Campaigns & cadences",
            desc: "How people get enrolled into a journey in the first place.",
          },
          {
            href: "/platform/ai",
            label: "AI insight",
            desc: "Why the voice step moved from day 4 to day 2.",
          },
        ]}
      />

      <CTA />
    </>
  );
}
