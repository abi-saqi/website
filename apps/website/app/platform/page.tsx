import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Boxes, Network } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { DemoButton } from "@/components/ui/demo-button";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ConsoleMock } from "@/components/mocks/console-mock";
import { Architecture } from "@/components/sections/platform/architecture";
import { TrustBand } from "@/components/sections/trust-band";
import { Cta } from "@/components/sections/cta";
import { modules, pillars } from "@/lib/content";

export const metadata: Metadata = {
  title: "Platform — the Engagement OS",
  description:
    "Thirteen modules on one data model: acquisition, web capture, CDP, audiences, journeys, campaigns, bot studio, voice AI, conversations, pipeline, analytics, AI Studio and governance.",
  alternates: { canonical: "/platform/" },
};

export default function PlatformPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Platform" }]}
        eyebrow="The Saqi platform"
        eyebrowIcon={<Boxes />}
        title={
          <>
            One Engagement OS. <span className="text-gradient">Thirteen products.</span> Zero silos.
          </>
        }
        description="Acquire, understand, engage and convert customers from one platform — with AI agents, journeys and analytics that all read from the same real-time customer profile."
        actions={
          <>
            <DemoButton size="lg">
              Book a demo <ArrowRight aria-hidden />
            </DemoButton>
            <Button size="lg" variant="secondary" href="/pricing/">
              Get pricing
            </Button>
          </>
        }
        aside={<ConsoleMock />}
      />

      <Section id="architecture" tone="muted">
        <SectionHeading
          eyebrow="Architecture"
          eyebrowIcon={<Network />}
          title={
            <>
              Built as layers that <span className="text-gradient">work as one</span>
            </>
          }
          description="Hover a layer to see what it does. Every layer shares one data model, one permission system and one audit trail."
        />
        <div className="mt-14">
          <Architecture />
        </div>
      </Section>

      {pillars.map((p, idx) => (
        <Section key={p.key} id={p.key} tone={idx % 2 === 1 ? "muted" : "default"}>
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <SectionHeading
              align="left"
              eyebrow={p.label}
              title={p.summary}
              className="lg:sticky lg:top-28 lg:self-start"
            />
            <RevealGroup className="grid gap-4 sm:grid-cols-2">
              {modules
                .filter((m) => m.pillar === p.key)
                .map((m) => (
                  <RevealItem key={m.slug}>
                    <Link href={`/platform/${m.slug}/`} className="block h-full">
                      <SpotlightCard tilt className="h-full p-7">
                        <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                          <m.icon className="size-5" aria-hidden />
                        </span>
                        <p className="mt-5 text-lg font-bold">{m.name}</p>
                        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                          {m.description}
                        </p>
                        <ul className="mt-5 space-y-1.5">
                          {m.features.slice(0, 3).map((f) => (
                            <li key={f.title} className="flex items-center gap-2 text-sm">
                              <span className="size-1.5 rounded-full bg-e500" aria-hidden />{" "}
                              {f.title}
                            </li>
                          ))}
                        </ul>
                        <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                          Explore {m.name}{" "}
                          <ArrowRight
                            className="size-4 transition-transform group-hover:translate-x-1"
                            aria-hidden
                          />
                        </span>
                      </SpotlightCard>
                    </Link>
                  </RevealItem>
                ))}
            </RevealGroup>
          </div>
        </Section>
      ))}

      <TrustBand />
      <Cta />
    </>
  );
}
