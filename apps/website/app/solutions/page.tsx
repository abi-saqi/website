import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Users } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { DemoButton } from "@/components/ui/demo-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Teams } from "@/components/sections/solutions/teams";
import { Cta } from "@/components/sections/cta";
import { industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Solutions by industry and team",
  description:
    "Saqi.ai solutions for BFSI, healthcare, retail, automotive, real estate and education — and for marketing, sales, support and leadership teams.",
  alternates: { canonical: "/solutions/" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        center
        crumbs={[{ href: "/", label: "Home" }, { label: "Solutions" }]}
        eyebrow="Solutions"
        eyebrowIcon={<Building2 />}
        title={
          <>
            Purpose-built for <span className="text-gradient">your industry and your team</span>
          </>
        }
        description="Agents, journeys and workflows that already speak your customers' language and your regulator's rules."
        actions={
          <DemoButton size="lg">
            Talk to a solutions expert <ArrowRight aria-hidden />
          </DemoButton>
        }
      />
      <Section className="pt-0 sm:pt-0">
        <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <RevealItem key={i.slug}>
              <Link href={`/solutions/${i.slug}/`} className="block h-full">
                <SpotlightCard tilt className="h-full p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                      <i.icon className="size-6" aria-hidden />
                    </span>
                    <ArrowRight
                      className="size-5 -translate-x-2 text-primary opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-fg-dim">
                    {i.who}
                  </p>
                  <p className="mt-2 text-xl font-bold">{i.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{i.headline}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {i.useCases.slice(0, 3).map((u) => (
                      <span
                        key={u.title}
                        className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-fg-muted"
                      >
                        {u.title}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>
      <Section id="teams" tone="muted">
        <SectionHeading
          eyebrow="By team"
          eyebrowIcon={<Users />}
          title={
            <>
              One platform, <span className="text-gradient">every team</span>
            </>
          }
          description="See what Saqi changes for each team that touches the customer."
        />
        <div className="mt-12">
          <Teams />
        </div>
      </Section>
      <Cta />
    </>
  );
}
