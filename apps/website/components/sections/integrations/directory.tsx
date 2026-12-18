"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, PlugZap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { DemoButton } from "@/components/ui/demo-button";
import { integrationCategories, integrations, type IntegrationCategory } from "@/lib/content";
import { cn } from "@/lib/utils";

export function IntegrationDirectory() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<IntegrationCategory | "All">("All");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return integrations.filter(
      (i) =>
        (cat === "All" || i.category === cat) &&
        (!s ||
          i.name.toLowerCase().includes(s) ||
          i.body.toLowerCase().includes(s) ||
          i.category.toLowerCase().includes(s)),
    );
  }, [q, cat]);
  const count = (c: IntegrationCategory | "All") =>
    c === "All" ? integrations.length : integrations.filter((i) => i.category === c).length;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-dim"
            aria-hidden
          />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search integrations"
            aria-label="Search integrations"
            className="rounded-full pl-10 pr-9"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-fg-dim hover:text-fg"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        <div
          role="radiogroup"
          aria-label="Category"
          className="mt-5 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible"
        >
          {(["All", ...integrationCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={cat === c}
              onClick={() => setCat(c)}
              className={cn(
                "flex shrink-0 items-center justify-between gap-3 rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 lg:rounded-xl",
                cat === c
                  ? "bg-primary text-primary-foreground"
                  : "text-fg-muted hover:bg-muted hover:text-fg",
              )}
            >
              {c}
              <span className={cn("text-xs tabular", cat === c ? "opacity-80" : "text-fg-dim")}>
                {count(c)}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <div>
        <p className="mb-4 text-sm text-fg-muted" aria-live="polite">
          Showing <b className="text-fg">{list.length}</b> integration{list.length === 1 ? "" : "s"}
          {cat !== "All" && <> in {cat}</>}
          {q && <> matching &ldquo;{q}&rdquo;</>}
        </p>
        <motion.ul layout className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((i) => (
              <motion.li
                key={i.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-colors hover:border-primary/40"
              >
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white shadow-sm transition-transform group-hover:scale-105"
                  style={{ background: i.color }}
                  aria-hidden
                >
                  {i.name.slice(0, 2)}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold">{i.name}</p>
                  <p className="mt-0.5 text-sm text-fg-muted">{i.body}</p>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-fg-dim">
                    {i.category}
                  </p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border-strong p-12 text-center">
            <PlugZap className="mx-auto size-8 text-primary" aria-hidden />
            <p className="mt-4 font-semibold">No integration found for &ldquo;{q}&rdquo;</p>
            <p className="mt-1 text-sm text-fg-muted">
              Our REST API and webhooks connect anything — or ask us to build it.
            </p>
            <DemoButton intent="sales" variant="secondary" className="mt-5">
              Request an integration
            </DemoButton>
          </div>
        )}
      </div>
    </div>
  );
}
