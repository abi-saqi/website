import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, GitBranch, Megaphone, Workflow } from "lucide-react";
import { PlatformHeader, Chip } from "@/components/platform/platform-chrome";
import { Funnel } from "@/components/platform/funnel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { FUNNEL_HEADLINE, WORKFLOWS, CADENCES, JOURNEY, AI_INSIGHTS } from "@/lib/platform";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Platform — how a marketing signal becomes closed revenue",
  description:
    "Campaigns, journeys, workflows and AI insight, shown as one loop: 682K reached, 28,420 captured, 4,820 sales-qualified, 1,842 closed — and the surface that owns each step.",
};

/**
 * The hub. Its job is the shape of the whole system in one screen, and a way
 * into each surface — so it leads with the funnel and the loop, and leaves the
 * detail to the four pages below it.
 */
const SURFACES = [
  {
    href: "/platform/campaigns",
    icon: Megaphone,
    name: "Campaigns & cadences",
    role: "Reach",
    body: "Broadcasts, multi-step nurture, and the approved templates they run on. Every send clears consent, quiet hours and frequency caps before it leaves.",
    proof: `${CADENCES.length} cadences · ${CADENCES.reduce((a, c) => a + c.inCadence, 0).toLocaleString("en-IN")} people in flight`,
  },
  {
    href: "/platform/journeys",
    icon: GitBranch,
    name: "Journeys",
    role: "Qualify",
    body: "A visual builder where a lead's next step depends on what they actually did — branch on opens, replies, score or silence, and rejoin when they act.",
    proof: `${JOURNEY.length}-step example · 4,210 enrolled`,
  },
  {
    href: "/platform/workflows",
    icon: Workflow,
    name: "Workflows & routing",
    role: "Assign",
    body: "If-this-then-that across every signal in the stack: score the lead, assign the owner, start the clock, write it back to your CRM.",
    proof: `${WORKFLOWS.length} shipped examples · 18,420 runs a day`,
  },
  {
    href: "/platform/ai",
    icon: Bot,
    name: "AI insight",
    role: "Improve",
    body: "The model reads every call and thread, then the thing it notices changes what runs next — a cadence moves a day earlier, a routing rule gains a condition.",
    proof: `${AI_INSIGHTS.length} live findings · 48.2K prompts a week`,
  },
];

export default function PlatformPage() {
  return (
    <>
      <PlatformHeader
        section="Overview"
        title="Every marketing signal becomes a named opportunity."
        subtitle="Trailing 30 days · all channels · live"
        lede="Most stacks can tell you what was sent and, separately, what was sold. The gap between those two numbers is where the budget goes. This is the loop that closes it — reach, capture, qualify, assign, close, and the model that rewrites the next run."
        stats={FUNNEL_HEADLINE}
      />

      <section id="funnel" className="border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="The funnel"
            title="682,000 reached. 1,842 closed."
            description="The same figures the console reports, in the same order. Select a stage to see what the platform does there — and which surface you would be working in."
          />
          <div className="mt-14">
            <Funnel />
          </div>
        </div>
      </section>

      <section id="surfaces" className="ink ink-glow relative border-t border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="Four surfaces, one loop"
            title="Each one hands off to the next"
            description="Nothing here is a standalone module you buy separately. A campaign enrols into a journey, the journey writes a score, the score picks a routing rule, and the AI reads the outcome and moves the campaign."
          />

          <RevealGroup className="mt-14 grid gap-4 md:grid-cols-2">
            {SURFACES.map((s) => (
              <RevealItem key={s.href}>
                <Link
                  href={s.href}
                  className="focus-ring group flex h-full flex-col rounded-r border border-border bg-surface p-6 transition-colors hover:border-border-strong"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                      <s.icon className="h-4.5 w-4.5" />
                    </span>
                    <span>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-dim">
                        {s.role}
                      </span>
                      <span className="block text-base font-semibold text-fg">{s.name}</span>
                    </span>
                  </span>

                  <p className="mt-4 flex-1 text-sm leading-6 text-fg-muted">{s.body}</p>

                  <span className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="font-mono-tabular text-[11px] text-fg-dim">{s.proof}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-text">
                      Open
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="one-lead" className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <SectionHeading
            eyebrow="One lead, end to end"
            title="What the loop looks like for a single person"
            description="Priya taps an Instagram ad on a Tuesday night. Here is every surface she touches, in order, and what each one decided."
          />

          <ol className="mt-14 flex flex-col">
            {[
              {
                surface: "Campaigns",
                t: "11:04 pm",
                what: "She taps a Click-to-WhatsApp ad from the winter-range campaign and sends a message.",
                decided: "The campaign is credited with the touch; attribution starts here, not at the form.",
              },
              {
                surface: "Journeys",
                t: "11:04 pm",
                what: "The bot flow answers the stock question, confirms her size and asks for her city.",
                decided: "She is not messaged again overnight — quiet hours hold the next step.",
              },
              {
                surface: "Workflows",
                t: "11:06 pm",
                what: "Scoring fires: asked about stock (+22), replied within the hour (+20), tier-2 city (+6).",
                decided: "Score 88. Above the sales-qualified threshold, so a routing rule takes over.",
              },
              {
                surface: "Workflows",
                t: "9:30 am",
                what: "Routing assigns her to the digital desk on the Hindi rule, least-busy mode, SLA clock running.",
                decided: "Arjun opens his queue and she is at the top, with the whole thread attached.",
              },
              {
                surface: "AI insight",
                t: "10:12 am",
                what: "She buys. The model logs the path and notices tier-2 leads answer Hindi templates more often.",
                decided: "The Hindi variant becomes the default on that routing rule for the next run.",
              },
            ].map((s, i, arr) => (
              <Reveal key={`${s.surface}-${s.t}`} delay={i * 0.05}>
                <li className="relative flex gap-5 pb-8 last:pb-0">
                  {i < arr.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute left-[7px] top-4 h-[calc(100%-1rem)] w-px bg-border-strong"
                    />
                  )}
                  <span
                    aria-hidden
                    className="mt-1 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-border-strong bg-surface"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Chip tone="muted">{s.surface}</Chip>
                      <span className="font-mono-tabular text-[11px] text-fg-dim">{s.t}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-fg">{s.what}</p>
                    <p className="mt-1 text-sm leading-6 text-fg-muted">{s.decided}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </>
  );
}
