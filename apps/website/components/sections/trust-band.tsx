import Link from "next/link";
import {
  ShieldCheck,
  KeyRound,
  ScrollText,
  MapPin,
  Fingerprint,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";
import { RevealGroup, RevealItem, Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";

const items = [
  {
    icon: ShieldCheck,
    title: "DPDP-ready consent",
    body: "Purpose-level consent, DND checks and preference centres.",
  },
  {
    icon: KeyRound,
    title: "SSO, SCIM & RBAC",
    body: "SAML SSO, automated provisioning and 8 built-in roles.",
  },
  {
    icon: ScrollText,
    title: "Immutable audit trail",
    body: "Every change, export and login — exportable as evidence.",
  },
  {
    icon: MapPin,
    title: "India data residency",
    body: "Region-pinned storage and processing in Mumbai.",
  },
  {
    icon: Fingerprint,
    title: "PII protection",
    body: "Field-level masking and encryption at rest and in transit.",
  },
  {
    icon: BadgeCheck,
    title: "AI guardrails",
    body: "Topic, tone and PII policies on every AI response.",
  },
];

export function TrustBand() {
  return (
    <section id="trust" className="relative overflow-hidden bg-[#04120d] py-20 text-white sm:py-28">
      <div aria-hidden className="absolute inset-0 bg-grid opacity-[0.15] mask-radial" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-80 w-[900px] -translate-x-1/2 rounded-full bg-e500/20 blur-3xl"
      />
      <div className="container-page relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <Eyebrow className="border-e700 bg-e900/50 text-e300" icon={<ShieldCheck />}>
              Security & governance
            </Eyebrow>
            <h2 className="mt-5 text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
              Enterprise-grade control,{" "}
              <span className="text-e400">without slowing anyone down</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-e100/75">
              Saqi is built for regulated industries: consent, approvals, guardrails and audit are
              part of the platform — not a bolt-on.
            </p>
            <Link
              href="/security"
              className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-e300 hover:text-e200"
            >
              Visit the trust centre{" "}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
          <RevealGroup className="grid gap-3 sm:grid-cols-2">
            {items.map((it) => (
              <RevealItem key={it.title}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-e600/60 hover:bg-white/[0.07]">
                  <it.icon
                    className="size-5 text-e400 transition-transform group-hover:scale-110"
                    aria-hidden
                  />
                  <p className="mt-3 font-semibold">{it.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-e100/65">{it.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
