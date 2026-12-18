import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/platform/", label: "Platform" },
  { href: "/solutions/", label: "Solutions" },
  { href: "/integrations/", label: "Integrations" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/contact/", label: "Contact" },
];

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden px-6 pt-28 pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-radial opacity-70"
      />
      <div className="flex max-w-xl flex-col items-center text-center">
        <LogoMark animate="spin" className="size-24" />
        <p className="mt-8 font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
          Error 404
        </p>
        <h1 className="mt-3 text-balance text-4xl font-bold sm:text-5xl">
          This conversation went off-script
        </h1>
        <p className="mt-4 text-fg-muted">
          The page you&apos;re looking for has moved or never existed. Let&apos;s route you
          somewhere useful.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">
            <ArrowLeft aria-hidden /> Back to home
          </Button>
          <Button href="/contact/" size="lg" variant="outline">
            <Search aria-hidden /> Talk to us
          </Button>
        </div>
        <nav
          aria-label="Popular pages"
          className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-fg-muted transition-colors hover:text-primary"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
