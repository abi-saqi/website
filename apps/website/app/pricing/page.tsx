import type { Metadata } from "next";
import { Tag } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/ui/section";
import { Plans, CompareTable } from "@/components/sections/pricing/plans";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Saqi.ai plans for every stage — Launch, Growth and Enterprise. Build your plan from the products, volumes and controls you need, and get a tailored quote.",
  alternates: { canonical: "/pricing/" },
};

const faqs = [
  {
    q: "How is Saqi priced?",
    a: "Plans combine the modules you use, your monthly active customer profiles and conversation volume. You only pay for what you switch on, and you can add modules at any time.",
  },
  {
    q: "Are channel costs included?",
    a: "Channel provider fees — for example WhatsApp conversation charges from Meta or SMS carrier costs — are passed through at cost and shown transparently on your invoice.",
  },
  {
    q: "Is there a free trial or pilot?",
    a: "Yes. We run guided pilots on one use case so you can measure impact on your own customers before committing to a plan.",
  },
  {
    q: "Do you offer annual contracts in INR?",
    a: "Yes. We invoice in INR with GST for Indian entities, and in USD for international customers, on monthly or annual terms.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        center
        crumbs={[{ href: "/", label: "Home" }, { label: "Pricing" }]}
        eyebrow="Pricing"
        eyebrowIcon={<Tag />}
        title={
          <>
            Pay for the outcomes <span className="text-gradient">you switch on</span>
          </>
        }
        description="Pick your products and volumes — we'll recommend a plan instantly. Every plan includes the customer profile, inbox and security foundations."
      />
      <Section className="pt-0 sm:pt-0">
        <Plans />
      </Section>
      <Section tone="muted">
        <SectionHeading eyebrow="Compare" title="Compare plans in detail" />
        <div className="mt-12">
          <CompareTable />
        </div>
      </Section>
      <Faq items={faqs} title="Pricing questions" />
      <Cta />
    </>
  );
}
