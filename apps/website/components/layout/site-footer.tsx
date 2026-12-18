import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { industries, modules } from "@/lib/content";
import { site } from "@/lib/site";
import { ShieldCheck, MapPin, Lock } from "lucide-react";

const cols = [
  {
    title: "Platform",
    links: [
      { href: "/platform/", label: "Overview" },
      ...modules.slice(0, 7).map((m) => ({ href: `/platform/${m.slug}/`, label: m.name })),
    ],
  },
  {
    title: "More products",
    links: modules.slice(7).map((m) => ({ href: `/platform/${m.slug}/`, label: m.name })),
  },
  {
    title: "Solutions",
    links: [
      { href: "/solutions/", label: "All solutions" },
      ...industries.map((i) => ({ href: `/solutions/${i.slug}/`, label: i.name })),
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/integrations/", label: "Integrations" },
      { href: "/security/", label: "Security & trust" },
      { href: "/pricing/", label: "Pricing" },
      { href: "/contact/", label: "Contact sales" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-elevated">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_3fr]">
          <div className="max-w-sm">
            <Link href="/" aria-label="Saqi.ai home" className="inline-block rounded-lg">
              <Logo />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-fg-muted">{site.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, label: "DPDP-ready" },
                { icon: MapPin, label: "India data residency" },
                { icon: Lock, label: "SSO & SCIM" },
              ].map((b) => (
                <li
                  key={b.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted"
                >
                  <b.icon className="size-3.5 text-primary" aria-hidden />
                  {b.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-fg-muted transition-colors hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-8 text-sm text-fg-dim sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Saqi.ai. All rights reserved.</p>
          <p>
            Questions? Write to{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-fg-muted hover:text-primary"
            >
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
