import type { Metadata } from "next";
import { ShieldCheck, FileLock2, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { DemoButton } from "@/components/ui/demo-button";
import { GovernanceMock } from "@/components/mocks/module-mocks";
import { SecurityControls } from "@/components/sections/security-controls";
import { TrustBand } from "@/components/sections/trust-band";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Security & trust",
  description:
    "How Saqi.ai protects customer data: encryption, India data residency, SSO and RBAC, AI guardrails, DPDP-ready consent, DLT compliance and audit trails.",
  alternates: { canonical: "/security/" },
};

const faqs = [
  {
    q: "Where is our data stored?",
    a: "Workspaces can be pinned to a region. For Indian enterprises we offer storage and processing in Mumbai, so customer data stays in India.",
  },
  {
    q: "Do you use our data to train AI models?",
    a: "No. Your customer data and conversations are never used to train shared models. AI features run with zero-retention settings at model providers where available.",
  },
  {
    q: "Can we get your security documentation?",
    a: "Yes. Our security pack — architecture overview, data-flow diagrams, sub-processor list and a completed security questionnaire — is shared under NDA. Request it through the button on this page.",
  },
  {
    q: "How do you support DPDP Act compliance?",
    a: "Saqi captures purpose-specific consent, honours withdrawals instantly across channels, supports data-principal requests such as access and erasure, and keeps an audit trail you can export as evidence.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Security & trust" }]}
        eyebrow="Trust centre"
        eyebrowIcon={<ShieldCheck />}
        title={
          <>
            Security and governance, <span className="text-gradient">engineered in</span>
          </>
        }
        description="Saqi is built for banks, insurers and hospitals as much as for D2C brands. Every module inherits the same encryption, access, consent, AI-safety and audit controls."
        actions={
          <>
            <DemoButton intent="sales" size="lg">
              <FileLock2 aria-hidden /> Request the security pack
            </DemoButton>
            <DemoButton size="lg" variant="secondary">
              Talk to our team <ArrowRight aria-hidden />
            </DemoButton>
          </>
        }
        aside={<GovernanceMock />}
      />
      <Section tone="muted">
        <SectionHeading
          eyebrow="Controls"
          title={
            <>
              Explore our <span className="text-gradient">security controls</span>
            </>
          }
          description="Choose an area to see the controls that protect your customers and your brand."
        />
        <div className="mt-12">
          <SecurityControls />
        </div>
      </Section>
      <TrustBand />
      <Faq items={faqs} title="Security questions" />
      <Cta
        title="Bring your security team — we'll bring the answers"
        body="Walk through architecture, data flows and controls with a Saqi solutions engineer."
      />
    </>
  );
}
