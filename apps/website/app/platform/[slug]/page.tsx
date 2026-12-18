import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Layers } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { DemoButton } from "@/components/ui/demo-button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ModuleMock } from "@/components/mocks/module-mocks";
import { FeatureExplorer } from "@/components/sections/platform/feature-explorer";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { industries, moduleBySlug, modules, pillars } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/platform/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) return {};
  return {
    title: `${m.name} — ${m.short}`,
    description: m.description,
    alternates: { canonical: `/platform/${m.slug}/` },
    openGraph: { title: `${m.name} · Saqi.ai`, description: m.description },
  };
}

export default async function ModulePage({ params }: PageProps<"/platform/[slug]">) {
  const { slug } = await params;
  const m = moduleBySlug(slug);
  if (!m) notFound();
  const pillar = pillars.find((p) => p.key === m.pillar)!;
  const related = m.related.map(moduleBySlug).filter((x) => x !== undefined);
  const usedBy = industries.filter((i) => i.modules.includes(m.slug));
  const faqs = [
    {
      q: `Can I use ${m.name} on its own?`,
      a: `Yes. ${m.name} can be licensed as a standalone module and works with your existing tools through Saqi's integrations and API. Most teams add more modules over time because they share the same customer profile.`,
    },
    {
      q: `How long does it take to roll out ${m.name}?`,
      a: "A first use case typically goes live within days. Larger rollouts are planned in phases with a Saqi solutions engineer, including integration, data migration and governance setup.",
    },
    {
      q: "Is our data secure?",
      a: "Every module inherits Saqi's platform controls: role-based access, SSO, encryption, consent management, audit trails and optional India data residency.",
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/platform/", label: "Platform" },
          { label: m.name },
        ]}
        eyebrow={`${pillar.label} · ${m.name}`}
        eyebrowIcon={<m.icon />}
        title={m.headline}
        description={m.description}
        actions={
          <>
            <DemoButton size="lg">
              See {m.name} live <ArrowRight aria-hidden />
            </DemoButton>
            <Button size="lg" variant="secondary" href="/platform/">
              <Layers aria-hidden /> All products
            </Button>
          </>
        }
        aside={
          <SpotlightCard tilt className="rounded-2xl border-0 bg-transparent shadow-none">
            <ModuleMock kind={m.mock} />
          </SpotlightCard>
        }
      />

      <section
        aria-label={`${m.name} at a glance`}
        className="border-y border-border bg-elevated/60"
      >
        <div className="container-page grid divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {m.metrics.map((x) => (
            <div key={x.label} className="px-4 py-8 text-center">
              <p className="font-display text-3xl font-extrabold text-gradient">{x.value}</p>
              <p className="mt-1 text-sm text-fg-muted">{x.label}</p>
            </div>
          ))}
        </div>
      </section>

      <Section id="capabilities">
        <SectionHeading
          eyebrow="Capabilities"
          title={`Everything ${m.name} can do`}
          description="Select a capability to learn more."
        />
        <div className="mt-12">
          <FeatureExplorer features={m.features} moduleName={m.name} />
        </div>
      </Section>

      {usedBy.length > 0 && (
        <Section tone="muted">
          <SectionHeading eyebrow="Industries" title={`How industries use ${m.name}`} />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {usedBy.map((i) => (
              <RevealItem key={i.slug}>
                <Link href={`/solutions/${i.slug}/`} className="block h-full">
                  <SpotlightCard className="h-full p-6">
                    <i.icon className="size-6 text-primary" aria-hidden />
                    <p className="mt-4 font-bold">{i.name}</p>
                    <p className="mt-1 text-sm text-fg-muted">{i.useCases[0]!.title}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Explore{" "}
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
        </Section>
      )}

      <Section>
        <SectionHeading
          eyebrow="Works together"
          title="Better with the rest of the platform"
          description="Every module shares one customer profile, one permission model and one analytics layer."
        />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <RevealItem key={r.slug}>
              <Link href={`/platform/${r.slug}/`} className="block h-full">
                <SpotlightCard tilt className="h-full p-7">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-primary">
                    <r.icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-5 text-lg font-bold">{r.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{r.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    Learn more{" "}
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
      </Section>

      <Faq items={faqs} title={`${m.name} FAQ`} />
      <Cta title={`Put ${m.name} to work this quarter`} />
    </>
  );
}
