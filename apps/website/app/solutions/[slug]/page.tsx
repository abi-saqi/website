import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Route } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { DemoButton } from "@/components/ui/demo-button";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { JourneyFlow } from "@/components/sections/solutions/journey-flow";
import { ModuleMock } from "@/components/mocks/module-mocks";
import { Cta } from "@/components/sections/cta";
import { industries, industryBySlug, moduleBySlug } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = industryBySlug(slug);
  if (!i) return {};
  return {
    title: `${i.name} — ${i.headline}`,
    description: i.description,
    alternates: { canonical: `/solutions/${i.slug}/` },
  };
}

export default async function IndustryPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();
  const mods = ind.modules.map(moduleBySlug).filter((m) => m !== undefined);
  const others = industries.filter((x) => x.slug !== ind.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/solutions/", label: "Solutions" },
          { label: ind.name },
        ]}
        eyebrow={ind.who}
        eyebrowIcon={<ind.icon />}
        title={ind.headline}
        description={ind.description}
        actions={
          <>
            <DemoButton size="lg">
              Book an {ind.name} demo <ArrowRight aria-hidden />
            </DemoButton>
            <Button size="lg" variant="secondary" href="/solutions/">
              All industries
            </Button>
          </>
        }
        aside={
          <SpotlightCard tilt className="rounded-2xl border-0 bg-transparent shadow-none">
            <ModuleMock kind={mods[0]!.mock} />
          </SpotlightCard>
        }
      />

      <section className="relative overflow-hidden bg-[#04120d] py-20 text-white">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.12]" />
        <div className="container-page relative">
          <div className="mb-12 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-e700 bg-e900/50 px-3 py-1 text-xs font-semibold text-e300">
              <Route className="size-3.5" aria-hidden /> A typical journey
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              From first touch to outcome — automatically
            </h2>
          </div>
          <JourneyFlow steps={ind.journey} />
        </div>
      </section>

      <Section>
        <SectionHeading eyebrow="Use cases" title={`What ${ind.name} teams run on Saqi`} />
        <RevealGroup className="mt-12 grid gap-4 md:grid-cols-2">
          {ind.useCases.map((u, k) => (
            <RevealItem key={u.title}>
              <SpotlightCard className="h-full p-7">
                <div className="flex items-start gap-4">
                  <span className="font-display text-3xl font-extrabold text-gradient">
                    0{k + 1}
                  </span>
                  <div>
                    <p className="text-lg font-bold">{u.title}</p>
                    <p className="mt-2 leading-relaxed text-fg-muted">{u.body}</p>
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="muted">
        <SectionHeading
          eyebrow="Recommended products"
          title={`The ${ind.name} stack`}
          description="The modules most teams in your industry start with."
        />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mods.map((m) => (
            <RevealItem key={m.slug}>
              <Link href={`/platform/${m.slug}/`} className="block h-full">
                <SpotlightCard tilt className="h-full p-6">
                  <m.icon className="size-6 text-primary" aria-hidden />
                  <p className="mt-4 font-bold">{m.name}</p>
                  <p className="mt-1 text-sm text-fg-muted">{m.short}</p>
                  <ul className="mt-4 space-y-1.5">
                    {m.features.slice(0, 2).map((f) => (
                      <li key={f.title} className="flex items-center gap-2 text-xs">
                        <Check className="size-3.5 text-primary" aria-hidden /> {f.title}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section>
        <SectionHeading eyebrow="More industries" title="Explore other industries" />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/solutions/${o.slug}/`}
              className="group flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/50"
            >
              <o.icon className="size-4 text-primary" aria-hidden /> {o.name}
              <ArrowRight
                className="size-3.5 text-primary transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      </Section>

      <Cta title={`Transform ${ind.name} customer engagement`} />
    </>
  );
}
