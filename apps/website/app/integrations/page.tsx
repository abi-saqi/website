import type { Metadata } from "next";
import { Code2, Plug, Webhook, KeyRound, RefreshCcw } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { DemoButton } from "@/components/ui/demo-button";
import { IntegrationDirectory } from "@/components/sections/integrations/directory";
import { ApiExamples } from "@/components/sections/integrations/api-examples";
import { Cta } from "@/components/sections/cta";
import { integrations } from "@/lib/content";

export const metadata: Metadata = {
  title: "Integrations",
  description:
    "Connect Saqi.ai to WhatsApp, RCS, telephony, email, CRM, ads, commerce, payments, data warehouses and AI models — or build your own with the REST API and webhooks.",
  alternates: { canonical: "/integrations/" },
};

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        center
        crumbs={[{ href: "/", label: "Home" }, { label: "Integrations" }]}
        eyebrow={`${integrations.length}+ integrations`}
        eyebrowIcon={<Plug />}
        title={
          <>
            Plug Saqi into <span className="text-gradient">everything you run</span>
          </>
        }
        description="Messaging providers, telephony, CRM, ad networks, commerce, payments, warehouses and AI models — with two-way sync and no data silos."
        actions={
          <DemoButton intent="sales" size="lg">
            Request an integration
          </DemoButton>
        }
      />
      <Section className="pt-0 sm:pt-0">
        <IntegrationDirectory />
      </Section>
      <Section tone="muted" id="api">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Developers"
              eyebrowIcon={<Code2 />}
              title="Build anything with the API"
              description="A documented REST API, signed webhooks and SDKs for web and mobile — so your engineers can extend Saqi in hours."
            />
            <ul className="mt-8 space-y-4">
              {[
                {
                  i: KeyRound,
                  t: "Scoped API keys",
                  b: "Per-workspace keys with fine-grained scopes and rotation.",
                },
                {
                  i: Webhook,
                  t: "Signed webhooks",
                  b: "HMAC-signed events with retries and a replay log.",
                },
                {
                  i: RefreshCcw,
                  t: "Two-way sync",
                  b: "Field mapping and conflict rules for CRM and warehouses.",
                },
              ].map(({ i: I, t, b }) => (
                <li key={t} className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <I className="size-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">{t}</span>
                    <span className="block text-sm text-fg-muted">{b}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <ApiExamples />
        </div>
      </Section>
      <Cta />
    </>
  );
}
