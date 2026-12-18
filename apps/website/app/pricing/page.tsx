import type { Metadata } from "next";
import { Tag, Layers, Users, MessagesSquare, ShieldCheck, Check } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { LeadForm } from "@/components/forms/lead-form";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Saqi.ai pricing is tailored to the products, volumes and controls you need. Share your requirements and get a custom proposal within one business day.",
  alternates: { canonical: "/pricing/" },
};

const factors = [
  {
    icon: Layers,
    title: "Products you switch on",
    body: "Start with one module or the full platform.",
  },
  {
    icon: Users,
    title: "Customer volume",
    body: "Based on the customer profiles you engage each month.",
  },
  {
    icon: MessagesSquare,
    title: "Channels & conversations",
    body: "The channels you run and how much traffic they carry.",
  },
  {
    icon: ShieldCheck,
    title: "Security & support",
    body: "SSO, data residency, SLAs and dedicated success.",
  },
];

const steps = [
  "Tell us about your goals and channels",
  "A 30-minute scoping call with a solutions specialist",
  "A tailored proposal — and a pilot on your own use case",
];

const faqs = [
  {
    q: "Why isn't pricing listed publicly?",
    a: "Every team uses a different mix of products, channels and volumes. A short conversation lets us price exactly what you need instead of pushing you into a fixed tier.",
  },
  {
    q: "Are channel costs included?",
    a: "Channel provider fees — for example WhatsApp conversation charges from Meta or SMS carrier costs — are passed through at cost and shown transparently on your invoice.",
  },
  {
    q: "Can we start with a pilot?",
    a: "Yes. We run guided pilots on one use case so you can measure impact on your own customers before committing.",
  },
  {
    q: "Do you invoice in INR?",
    a: "Yes. We invoice in INR with GST for Indian entities, and in USD for international customers, on monthly or annual terms.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Pricing" }]}
        eyebrow="Pricing"
        eyebrowIcon={<Tag />}
        title={
          <>
            Pricing built around <span className="text-gradient">your business</span>
          </>
        }
        description="No fixed tiers, no paying for what you don't use. Share a few details and we'll come back with a tailored proposal within one business day."
        className="pb-0 sm:pb-0"
      />
      <Section className="pt-12 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
          <aside className="order-2 flex flex-col gap-8 lg:order-1">
            <div>
              <p className="font-display text-lg font-bold">What shapes your quote</p>
              <ul className="mt-5 space-y-5">
                {factors.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                      <f.icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold">{f.title}</p>
                      <p className="mt-0.5 text-sm text-fg-muted">{f.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-primary/30 bg-accent p-6">
              <p className="font-display text-lg font-bold text-accent-foreground">How it works</p>
              <ol className="mt-4 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-accent-foreground">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
            <ul className="space-y-2.5 text-sm">
              {[
                "Unified customer profile included as standard",
                "Enterprise-grade security as standard",
                "Onboarding and migration support",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </aside>
          <div className="order-1 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10 lg:order-2">
            <h2 className="font-display text-2xl font-bold">Get your tailored quote</h2>
            <p className="mt-2 mb-8 text-sm text-fg-muted">
              It takes under a minute. We reply within one business day.
            </p>
            <LeadForm intent="sales" />
          </div>
        </div>
      </Section>
      <Faq items={faqs} title="Pricing questions" />
    </>
  );
}
