"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useLeadModal } from "@/components/providers/lead-modal-provider";
import { NAV_COLUMNS, PRODUCTS, NAV_LINKS } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { EASE } from "@/lib/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const { openDemo } = useLeadModal();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Any navigation closes both menus — without this the panel stays open over
  // the page you just moved to. Adjusted during render rather than in an
  // effect, which is the documented way to reset state when a prop changes.
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
    setProducts(false);
    setMobileProducts(false);
  }

  useEffect(() => {
    if (!products) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProducts(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!productsRef.current?.contains(e.target as Node)) setProducts(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [products]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5",
        // Every page opens on a dark hero band, so at the top of the page the
        // transparent bar has to read against ink rather than against the
        // light body it gets its tokens from. Once it lifts onto `glass` —
        // scrolled, or with the Products panel open — the page behind it is
        // light again and the normal theme applies.
        !scrolled && !products && "on-ink"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-r px-4 py-2.5 transition-all duration-300 sm:px-5",
          scrolled || products ? "glass" : "border border-transparent bg-transparent"
        )}
      >
        <Link href="/#top" aria-label="saqi.ai home" className="focus-ring rounded-r-sm">
          {/* The lockup reverses over the ink hero and returns to the ink cut
              once the bar lifts onto glass, per the brand's two ground cuts. */}
          <Logo size={26} tone={scrolled || products ? "ink" : "reversed"} className="text-fg" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {/* Click-to-toggle rather than hover-to-open: hover-open fights the
              click handler (the pointer opens it, then the click closes it
              again) and leaves touch users with no way in. One interaction
              model covers mouse, touch, and keyboard. */}
          <div ref={productsRef} className="relative">
            <button
              onClick={() => setProducts((v) => !v)}
              aria-expanded={products}
              aria-haspopup="true"
              className={cn(
                "flex items-center gap-1 rounded-r-sm px-3.5 py-2 text-sm font-medium transition-colors",
                products ? "text-fg" : "text-fg-muted hover:text-fg"
              )}
            >
              Products
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  products && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {products && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.18, ease: EASE }}
                  // Solid, not glass: page content showing through a navigation
                  // menu reads as a rendering fault rather than a material.
                  className="absolute left-0 top-full mt-2 w-[40rem] rounded-r border border-border-strong bg-surface p-3 shadow-[0_16px_48px_-16px_rgba(32,30,29,0.28)]"
                >
                  <div className="grid grid-cols-2 gap-5">
                    {NAV_COLUMNS.map((col) => (
                      <div key={col.heading}>
                        <p className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-dim">
                          {col.heading}
                        </p>
                        <ul className="flex flex-col">
                          {col.items.map((p) => (
                            <li key={p.href}>
                              <Link
                                href={p.href}
                                className="group flex items-start gap-2.5 rounded-r-sm p-2.5 transition-colors hover:bg-raised"
                              >
                                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-r-sm border border-border bg-elevated text-fg-muted">
                                  <p.icon className="h-3.5 w-3.5" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-[13px] font-semibold text-fg">
                                    {p.name}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] leading-5 text-fg-muted">
                                    {p.summary}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {col.more && (
                          <Link
                            href={col.more.href}
                            className="mt-1 inline-flex items-center gap-1 px-2.5 text-[11px] font-semibold text-primary-text hover:text-primary"
                          >
                            {col.more.label} →
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-r-sm px-3.5 py-2 text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button href="https://app.saqi.ai" variant="ghost" size="sm">
            Sign in
          </Button>
          <Button onClick={openDemo} size="sm">
            Book a demo
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="flex h-9 w-9 items-center justify-center rounded-r-sm text-fg"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass mx-4 mt-2 flex max-h-[calc(100vh-7rem)] flex-col gap-1 overflow-y-auto rounded-r p-3 md:hidden"
          >
            <button
              onClick={() => setMobileProducts((v) => !v)}
              aria-expanded={mobileProducts}
              className="flex items-center justify-between rounded-r-sm px-3.5 py-2.5 text-sm font-medium text-fg-muted hover:bg-raised hover:text-fg"
            >
              Products
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  mobileProducts && "rotate-180"
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {mobileProducts && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-1 pb-1 pl-2">
                    {PRODUCTS.map((p) => (
                      <Link
                        key={p.href}
                        href={p.href}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2.5 rounded-r-sm px-3.5 py-2.5 hover:bg-raised"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-r-sm bg-primary-soft text-primary">
                          <p.icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-medium text-fg">{p.name}</span>
                          <span className="block text-[11px] leading-4 text-fg-dim">
                            {p.summary}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-r-sm px-3.5 py-2.5 text-sm font-medium text-fg-muted hover:bg-raised hover:text-fg"
              >
                {l.label}
              </Link>
            ))}

            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
              <Button href="https://app.saqi.ai" variant="outline" size="sm">
                Sign in
              </Button>
              <Button
                onClick={() => {
                  setOpen(false);
                  openDemo();
                }}
                size="sm"
              >
                Book a demo
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
