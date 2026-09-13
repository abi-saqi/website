"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import {
  SalesforceIcon,
  SlackIcon,
  HubSpotIcon,
  ZohoIcon,
  ShopifyIcon,
  WooCommerceIcon,
  GoogleAdsIcon,
  MetaIcon,
  ZapierIcon,
  ZendeskIcon,
  IntercomIcon,
  MailchimpIcon,
  ATTRIBUTION,
  type IconComponent,
} from "@/components/ui/brand-icons";

type Connector = { icon: IconComponent; name: string; category: string };

/**
 * The connector wall.
 *
 * Rendered as a wall of real marks rather than a grid of captioned cards: a
 * buyer scans this for a logo they recognise, and identical outline shapes
 * with labels under them answer nothing. Marks sit in ink and take their brand
 * colour on hover, which keeps the wall calm — the brand allows one green
 * element per screen, so twelve saturated logos competing at rest would fight
 * both it and the page.
 */
const CONNECTORS: Connector[] = [
  { icon: SalesforceIcon, name: "Salesforce", category: "CRM" },
  { icon: HubSpotIcon, name: "HubSpot", category: "CRM" },
  { icon: ZohoIcon, name: "Zoho", category: "CRM" },
  { icon: ShopifyIcon, name: "Shopify", category: "Commerce" },
  { icon: WooCommerceIcon, name: "WooCommerce", category: "Commerce" },
  { icon: GoogleAdsIcon, name: "Google Ads", category: "Ads" },
  { icon: MetaIcon, name: "Meta Ads", category: "Ads" },
  { icon: SlackIcon, name: "Slack", category: "Collaboration" },
  { icon: ZendeskIcon, name: "Zendesk", category: "Support" },
  { icon: IntercomIcon, name: "Intercom", category: "Support" },
  { icon: MailchimpIcon, name: "Mailchimp", category: "Marketing" },
  { icon: ZapierIcon, name: "Zapier", category: "Automation" },
];

const facts = [
  {
    stat: "Two-way sync",
    desc: "Contact, deal, and pipeline updates flow both directions in near real time.",
  },
  {
    stat: "No migration",
    desc: "Keep your CRM as the system of record — saqi.ai enriches it, it does not replace it.",
  },
  {
    stat: "REST + GraphQL",
    desc: "Anything without a native connector goes through the public API.",
  },
];

export function Integrations() {
  return (
    <section id="integrations" className="wash-warm py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Integrations"
          title="Plugs into the stack you already run"
          description="Contacts and pipeline sync both ways. saqi.ai does not ask you to rip out your CRM or your ad stack — only to stop reconciling them by hand."
        />

        <RevealGroup className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-r border border-border bg-border sm:grid-cols-3 lg:grid-cols-4">
          {CONNECTORS.map((c) => (
            <RevealItem key={c.name}>
              <div className="group flex h-full flex-col items-center justify-center gap-3 bg-surface px-4 py-9 text-center transition-colors hover:bg-elevated">
                {/* A fixed box, not `h-7 w-auto`: these marks come from two
                    sets with per-icon viewBoxes, so a square glyph and a wide
                    wordmark sized by height alone read at wildly different
                    optical weights. Letterboxing each into the same box is
                    what makes a logo wall look aligned. */}
                <c.icon className="h-9 w-28 text-fg-muted transition-colors duration-200 group-hover:text-fg" />
                <span>
                  <span className="block text-[13px] font-semibold text-fg">{c.name}</span>
                  <span className="block text-[10px] uppercase tracking-wider text-fg-dim">
                    {c.category}
                  </span>
                </span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-6 text-center text-sm text-fg-muted">
            Plus Segment, Twilio, Freshdesk, Razorpay and{" "}
            <span className="font-semibold text-fg">40 more</span> —{" "}
            <Link href="/developers" className="font-semibold text-primary-text hover:text-primary">
              and anything else through the API
            </Link>
            .
          </p>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-3">
          {facts.map((f) => (
            <RevealItem key={f.stat}>
              <div className="glass h-full rounded-r p-5">
                <p className="text-sm font-semibold text-fg">{f.stat}</p>
                <p className="mt-1.5 text-sm leading-6 text-fg-muted">{f.desc}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <p className="mt-10 text-center text-[11px] text-fg-dim">{ATTRIBUTION}</p>
      </div>
    </section>
  );
}
