import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

/**
 * Chrome for the platform section.
 *
 * These pages deliberately do NOT use `ProductHero`. A platform page is
 * showing the reader a working surface, so it opens the way the console does —
 * a breadcrumb, a title, a subtitle carrying live counts, and a stat rail —
 * rather than with centred display type and two buttons. That difference is
 * the point: by the time a buyer reaches /platform they should feel they are
 * looking at software, not at more marketing.
 */
export function PlatformHeader({
  section,
  title,
  subtitle,
  lede,
  stats,
}: {
  section: string;
  title: string;
  /** The console's own status line — counts, versions, enrolment. */
  subtitle: string;
  lede: string;
  stats?: { label: string; value: string; delta?: string }[];
}) {
  return (
    <section id="top" className="ink ink-glow relative overflow-hidden pb-14 pt-32 sm:pt-36">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim"
          >
            <Link href="/platform" className="transition-colors hover:text-fg-muted">
              Platform
            </Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-fg-muted">{section}</span>
          </nav>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-3xl text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-5xl">
            {title}
          </h1>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="font-mono-tabular mt-3 flex items-center gap-2 text-xs text-fg-dim">
            <span className="relative flex h-1.5 w-1.5">
              {/* The live-signal dot — one of the three places the brand
                  reserves the accent for. */}
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            {subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-2xl text-base leading-7 text-fg-muted sm:text-lg">{lede}</p>
        </Reveal>

        {stats && (
          <Reveal delay={0.16}>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-r border border-border bg-border sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-surface px-4 py-4">
                  <dt className="text-[10px] font-medium uppercase tracking-wider text-fg-dim">
                    {s.label}
                  </dt>
                  <dd className="mt-1.5 flex items-end gap-2">
                    <span className="font-mono-tabular text-2xl font-semibold leading-none text-fg">
                      {s.value}
                    </span>
                    {s.delta && (
                      <span className="mb-0.5 rounded-full bg-primary-soft px-1.5 py-0.5 text-[10px] font-medium text-primary">
                        {s.delta}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/**
 * App-window chrome for an embedded console surface. Narrower and quieter than
 * the marketing `BrowserFrame` — a title bar and a path, nothing else, so the
 * surface inside it carries the page.
 */
export function ConsoleFrame({
  path,
  actions,
  children,
  className,
}: {
  path: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("glass-strong overflow-hidden rounded-r", className)}>
      <div className="flex items-center gap-3 border-b border-border px-3 py-2.5">
        <span aria-hidden className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </span>
        <span className="font-mono-tabular min-w-0 flex-1 truncate text-[11px] text-fg-dim">
          {path}
        </span>
        {actions}
      </div>
      {children}
    </div>
  );
}

/** A small labelled pill, matching the console's own chip. */
export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "accent" | "warn" | "muted";
  className?: string;
}) {
  const tones = {
    neutral: "border-border bg-surface text-fg-muted",
    accent: "border-transparent bg-primary-soft text-primary",
    warn: "border-transparent bg-amber/12 text-amber",
    muted: "border-border bg-raised text-fg-dim",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/** Cross-links out of a platform page, to the next surface in the loop. */
export function PlatformNext({
  links,
}: {
  links: { href: string; label: string; desc: string }[];
}) {
  return (
    <section className="border-t border-border py-16">
      <div className="mx-auto grid max-w-6xl gap-3 px-6 sm:grid-cols-3 sm:px-8">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="focus-ring group flex flex-col gap-1 rounded-r border border-border bg-surface p-5 transition-colors hover:border-border-strong"
          >
            <span className="flex items-center gap-1.5 text-sm font-semibold text-fg">
              {l.label}
              <ChevronRight className="h-3.5 w-3.5 text-fg-dim transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="text-xs leading-5 text-fg-muted">{l.desc}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
