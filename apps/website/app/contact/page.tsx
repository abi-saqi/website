import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, LifeBuoy, ShieldCheck, ArrowUpRight, Clock } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { LeadForm } from "@/components/forms/lead-form";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact sales",
  description:
    "Talk to the Saqi.ai team about your acquisition, engagement, AI agent and sales use cases. We reply within one business day.",
  alternates: { canonical: "/contact/" },
};

const options = [
  {
    icon: Mail,
    title: "Sales",
    body: "Pricing, pilots and procurement.",
    href: `mailto:${site.salesEmail}`,
    label: site.salesEmail,
  },
  {
    icon: MessageSquare,
    title: "General",
    body: "Partnerships, press and everything else.",
    href: `mailto:${site.email}`,
    label: site.email,
  },
  {
    icon: LifeBuoy,
    title: "Customers",
    body: "Already on Saqi? Sign in for in-app support.",
    href: site.loginUrl,
    label: "Open the console",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    body: "Questionnaires, DPAs and our security posture.",
    href: "/security/",
    label: "Visit the Trust Center",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
        eyebrow="Contact"
        eyebrowIcon={<MessageSquare />}
        title={
          <>
            Let&apos;s map your <span className="text-gradient">growth engine</span>
          </>
        }
        description="Tell us a little about your team and goals. A solutions specialist will come back with a tailored walkthrough and pilot plan."
        className="pb-0 sm:pb-0"
      />
      <Section className="pt-12 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-10">
            <LeadForm intent="sales" />
          </div>
          <aside className="flex flex-col gap-4">
            <div className="flex items-center gap-3 rounded-2xl border border-primary/30 bg-accent px-5 py-4 text-sm text-accent-foreground">
              <Clock className="size-5 shrink-0" aria-hidden />
              We reply to every enquiry within one business day.
            </div>
            {options.map((o) => {
              const external = o.href.startsWith("http") || o.href.startsWith("mailto");
              return (
                <SpotlightCard key={o.title} className="p-5">
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
                      <o.icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-bold">{o.title}</p>
                      <p className="mt-1 text-sm text-fg-muted">{o.body}</p>
                      {external ? (
                        <a
                          href={o.href}
                          className="mt-2 inline-flex items-center gap-1 break-all text-sm font-semibold text-primary hover:underline"
                        >
                          {o.label} <ArrowUpRight className="size-3.5" aria-hidden />
                        </a>
                      ) : (
                        <Link
                          href={o.href}
                          className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                          {o.label} <ArrowUpRight className="size-3.5" aria-hidden />
                        </Link>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </aside>
        </div>
      </Section>
    </>
  );
}
