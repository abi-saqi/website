"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Users,
  Headset,
  Megaphone,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CommandMenu } from "@/components/layout/command-menu";
import { useLeadModal } from "@/components/providers/lead-modal-provider";
import { industries, modules, pillars } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type MenuKey = "platform" | "solutions" | null;

const teams = [
  {
    label: "Marketing",
    body: "Acquire and nurture at lower CAC",
    icon: Megaphone,
    href: "/solutions/#teams",
  },
  {
    label: "Sales",
    body: "Qualify, route and close faster",
    icon: TrendingUp,
    href: "/solutions/#teams",
  },
  {
    label: "Support & CX",
    body: "Resolve on every channel, 24/7",
    icon: Headset,
    href: "/solutions/#teams",
  },
  {
    label: "Leadership",
    body: "One view of revenue and risk",
    icon: Users,
    href: "/solutions/#teams",
  },
];

const simpleLinks = [
  { href: "/integrations/", label: "Integrations" },
  { href: "/security/", label: "Security" },
  { href: "/pricing/", label: "Pricing" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();
  const { openDemo } = useLeadModal();
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenu(null);
    setMobile(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const openMenu = useCallback((key: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenu(key);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMenu(null), 140);
  }, []);

  const isActive = (href: string) => {
    const h = href.replace(/\/$/, "");
    return pathname === h || pathname.startsWith(h + "/");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || menu || mobile
          ? "glass border-border shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)]"
          : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <div
        ref={navRef}
        className="container-page flex h-16 items-center justify-between gap-6 lg:h-[72px]"
      >
        <Link href="/" aria-label="Saqi.ai home" className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden flex-1 items-center justify-center lg:flex">
          <ul className="flex items-center gap-0.5">
            {(
              [
                ["platform", "Platform", "/platform"],
                ["solutions", "Solutions", "/solutions"],
              ] as const
            ).map(([key, label, href]) => (
              <li key={key} onMouseEnter={() => openMenu(key)} onMouseLeave={scheduleClose}>
                <button
                  type="button"
                  aria-expanded={menu === key}
                  aria-controls={`menu-${key}`}
                  onClick={() => setMenu(menu === key ? null : key)}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-fg",
                    menu === key || isActive(href) ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {label}
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      menu === key && "rotate-180",
                    )}
                    aria-hidden
                  />
                </button>
              </li>
            ))}
            {simpleLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-fg",
                    isActive(l.href) ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <CommandMenu />
          <ThemeToggle />
          <a
            href={site.loginUrl}
            className="rounded-full px-4 py-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
          >
            Log in
          </a>
          <Button size="sm" onClick={openDemo}>
            Book a demo
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <CommandMenu />
          <ThemeToggle />
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-border text-fg"
            onClick={() => setMobile((v) => !v)}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            aria-label={mobile ? "Close menu" : "Open menu"}
          >
            {mobile ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Desktop mega menus */}
        <div
          className={cn(
            "absolute inset-x-0 top-full hidden lg:block",
            menu ? "pointer-events-auto" : "pointer-events-none",
          )}
          onMouseEnter={() => menu && openMenu(menu)}
          onMouseLeave={scheduleClose}
        >
          <div className="container-page">
            <div
              id="menu-platform"
              hidden={menu !== "platform"}
              className="mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-pop"
            >
              <div className="grid grid-cols-[1fr_280px]">
                <div className="grid grid-cols-3 gap-x-6 gap-y-7 p-7">
                  {pillars.map((p) => (
                    <div key={p.key}>
                      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-dim">
                        {p.label}
                      </p>
                      <ul className="space-y-0.5">
                        {modules
                          .filter((m) => m.pillar === p.key)
                          .map((m) => (
                            <li key={m.slug}>
                              <Link
                                href={`/platform/${m.slug}/`}
                                className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-raised"
                              >
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                                  <m.icon className="size-4" aria-hidden />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold text-fg group-hover:text-primary">
                                    {m.name}
                                  </span>
                                  <span className="block text-xs leading-snug text-fg-muted">
                                    {m.short}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-e700 to-e900 p-7 text-white">
                  <div
                    className="absolute -right-16 -top-16 size-56 rounded-full bg-e400/30 blur-3xl"
                    aria-hidden
                  />
                  <div className="relative">
                    <Sparkles className="size-5 text-e200" aria-hidden />
                    <p className="mt-4 font-display text-lg font-bold leading-snug">
                      One platform, one customer profile, every channel.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-e100/80">
                      See how thirteen modules work together as a single Engagement OS.
                    </p>
                  </div>
                  <Link
                    href="/platform"
                    className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:gap-2.5 hover:text-e100 transition-all"
                  >
                    Platform overview <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>

            <div
              id="menu-solutions"
              hidden={menu !== "solutions"}
              className="mx-auto mt-2 max-w-4xl overflow-hidden rounded-2xl border border-border bg-surface shadow-pop"
            >
              <div className="grid grid-cols-[1.4fr_1fr] gap-6 p-7">
                <div>
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-dim">
                    By industry
                  </p>
                  <ul className="grid grid-cols-2 gap-1">
                    {industries.map((i) => (
                      <li key={i.slug}>
                        <Link
                          href={`/solutions/${i.slug}/`}
                          className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-raised"
                        >
                          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
                            <i.icon className="size-4" aria-hidden />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-fg group-hover:text-primary">
                              {i.name}
                            </span>
                            <span className="block text-xs leading-snug text-fg-muted">
                              {i.who}
                            </span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-l border-border pl-6">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-fg-dim">
                    By team
                  </p>
                  <ul className="space-y-1">
                    {teams.map((t) => (
                      <li key={t.label}>
                        <Link
                          href={t.href}
                          className="group flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-raised"
                        >
                          <t.icon className="mt-0.5 size-4 text-primary" aria-hidden />
                          <span>
                            <span className="block text-sm font-semibold text-fg group-hover:text-primary">
                              {t.label}
                            </span>
                            <span className="block text-xs text-fg-muted">{t.body}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/solutions"
                    className="mt-4 inline-flex items-center gap-1.5 px-2 text-sm font-semibold text-primary"
                  >
                    All solutions <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!mobile}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex flex-col gap-1 py-5">
          <MobileGroup title="Platform">
            <Link
              href="/platform"
              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-primary"
            >
              Platform overview
            </Link>
            {modules.map((m) => (
              <Link
                key={m.slug}
                href={`/platform/${m.slug}/`}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-fg hover:bg-raised"
              >
                <m.icon className="size-4 text-primary" aria-hidden />
                {m.name}
              </Link>
            ))}
          </MobileGroup>
          <MobileGroup title="Solutions">
            <Link
              href="/solutions"
              className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-primary"
            >
              All solutions
            </Link>
            {industries.map((i) => (
              <Link
                key={i.slug}
                href={`/solutions/${i.slug}/`}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-fg hover:bg-raised"
              >
                <i.icon className="size-4 text-primary" aria-hidden />
                {i.name}
              </Link>
            ))}
          </MobileGroup>
          {[...simpleLinks, { href: "/contact/", label: "Contact" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-xl px-3 py-3.5 text-base font-semibold text-fg hover:bg-raised"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-4 grid gap-3 border-t border-border pt-5">
            <Button
              onClick={() => {
                setMobile(false);
                openDemo();
              }}
            >
              Book a demo
            </Button>
            <a
              href={site.loginUrl}
              className="inline-flex h-11 items-center justify-center rounded-full border border-border-strong text-sm font-semibold text-fg"
            >
              Log in
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function MobileGroup({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border pb-1">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-base font-semibold text-fg"
      >
        {title}
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open && <div className="pb-2">{children}</div>}
    </div>
  );
}
