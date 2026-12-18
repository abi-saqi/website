"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarCheck,
  Moon,
  Plug,
  ShieldCheck,
  Tag,
  Layers,
  Mail,
  Search,
  Home,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useLeadModal } from "@/components/providers/lead-modal-provider";
import { industries, modules } from "@/lib/content";
import { cn } from "@/lib/utils";

const pages = [
  { href: "/", label: "Home", icon: Home },
  { href: "/platform/", label: "Platform overview", icon: Layers },
  { href: "/integrations/", label: "Integrations", icon: Plug },
  { href: "/security/", label: "Security & trust", icon: ShieldCheck },
  { href: "/pricing/", label: "Pricing", icon: Tag },
  { href: "/contact/", label: "Contact sales", icon: Mail },
];

export function CommandMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { openDemo } = useLeadModal();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (fn: () => void) => {
    setOpen(false);
    fn();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className={cn(
          "flex h-10 items-center gap-2 rounded-full border border-border bg-card/60 pl-3 pr-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground",
          className,
        )}
      >
        <Search className="size-4" aria-hidden />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden rounded-md border border-border bg-muted px-1.5 py-0.5 font-sans text-[10px] font-semibold xl:inline">
          ⌘K
        </kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[18%] max-w-xl translate-y-0 p-0" showCloseButton={false}>
          <DialogTitle className="sr-only">Search Saqi.ai</DialogTitle>
          <DialogDescription className="sr-only">
            Find products, solutions and pages
          </DialogDescription>
          <Command loop>
            <CommandInput placeholder="Search products, industries, pages…" />
            <CommandList>
              <CommandEmpty>No results. Try “voice”, “journeys” or “BFSI”.</CommandEmpty>
              <CommandGroup heading="Actions">
                <CommandItem onSelect={() => go(openDemo)}>
                  <CalendarCheck className="text-primary" /> Book a demo
                </CommandItem>
                <CommandItem
                  onSelect={() =>
                    go(() => {
                      const r = document.documentElement;
                      const dark =
                        r.getAttribute("data-theme") === "dark" ||
                        (!r.getAttribute("data-theme") &&
                          matchMedia("(prefers-color-scheme: dark)").matches);
                      r.setAttribute("data-theme", dark ? "light" : "dark");
                      try {
                        localStorage.setItem("theme", dark ? "light" : "dark");
                      } catch {}
                    })
                  }
                >
                  <Moon className="text-primary" /> Toggle light / dark theme
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading="Products">
                {modules.map((m) => (
                  <CommandItem
                    key={m.slug}
                    value={`${m.name} ${m.short}`}
                    onSelect={() => go(() => router.push(`/platform/${m.slug}/`))}
                  >
                    <m.icon className="text-primary" />
                    <span className="flex-1">{m.name}</span>
                    <span className="hidden truncate text-xs text-muted-foreground sm:block">
                      {m.short}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Industries">
                {industries.map((i) => (
                  <CommandItem
                    key={i.slug}
                    value={`${i.name} ${i.who}`}
                    onSelect={() => go(() => router.push(`/solutions/${i.slug}/`))}
                  >
                    <i.icon className="text-primary" /> {i.name}
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Pages">
                {pages.map((p) => (
                  <CommandItem key={p.href} onSelect={() => go(() => router.push(p.href))}>
                    <p.icon className="text-primary" /> {p.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
