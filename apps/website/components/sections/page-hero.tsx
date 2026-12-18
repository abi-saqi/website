import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-fg-muted">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-fg-dim" aria-hidden />}
            {it.href ? (
              <Link href={it.href} className="transition-colors hover:text-primary">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-fg">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: items.map((it, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: it.label,
              ...(it.href ? { item: `https://saqi.ai${it.href}` } : {}),
            })),
          }),
        }}
      />
    </nav>
  );
}

export function PageHero({
  crumbs,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  actions,
  aside,
  center = false,
  className,
}: {
  crumbs?: { href?: string; label: string }[];
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  center?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
        <div className="absolute left-1/2 top-[-20%] h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--hero-glow),transparent)]" />
      </div>
      <div className="container-page">
        {crumbs && (
          <Reveal className={cn("mb-8", center && "flex justify-center")}>
            <Breadcrumbs items={crumbs} />
          </Reveal>
        )}
        <div className={cn("grid items-center gap-12", aside && "lg:grid-cols-[0.95fr_1.05fr]")}>
          <Reveal
            className={cn(
              "flex flex-col gap-5",
              center && !aside && "mx-auto max-w-3xl items-center text-center",
            )}
          >
            {eyebrow && (
              <Badge className="w-fit">
                {eyebrowIcon}
                {eyebrow}
              </Badge>
            )}
            <h1 className="text-balance text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            {description && (
              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">
                {description}
              </p>
            )}
            {actions && (
              <div
                className={cn(
                  "mt-2 flex flex-col gap-3 sm:flex-row",
                  center && !aside && "justify-center",
                )}
              >
                {actions}
              </div>
            )}
          </Reveal>
          {aside && (
            <Reveal delay={0.15} className="relative min-w-0">
              <div
                aria-hidden
                className="absolute -inset-6 -z-10 rounded-[36px] bg-gradient-to-br from-e300/30 via-transparent to-teal/20 blur-2xl dark:from-e700/25"
              />
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
