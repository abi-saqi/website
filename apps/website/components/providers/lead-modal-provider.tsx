"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { LeadForm, type LeadIntent } from "@/components/forms/lead-form";
import { LogoMark } from "@/components/brand/logo";

const Ctx = createContext<{ openDemo: () => void; openSales: () => void } | null>(null);

const points = [
  "A 30-minute walkthrough tailored to your channels",
  "Architecture and integration review with a solutions engineer",
  "A rollout plan with clear milestones and ROI targets",
];

export function LeadModalProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<LeadIntent | null>(null);
  // Keep the last mode while the close animation runs.
  const [shown, setShown] = useState<LeadIntent>("demo");
  const openDemo = useCallback(() => {
    setShown("demo");
    setMode("demo");
  }, []);
  const openSales = useCallback(() => {
    setShown("sales");
    setMode("sales");
  }, []);
  const value = useMemo(() => ({ openDemo, openSales }), [openDemo, openSales]);
  const title = shown === "sales" ? "Contact sales" : "Book a demo";

  return (
    <Ctx.Provider value={value}>
      {children}
      <Dialog open={mode !== null} onOpenChange={(o) => !o && setMode(null)}>
        <DialogContent className="max-w-4xl p-0">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative hidden overflow-hidden bg-gradient-to-br from-e700 via-e800 to-e900 p-8 text-white md:block">
              <div
                className="absolute -left-20 -top-20 size-64 rounded-full bg-e400/25 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <LogoMark className="size-12" />
                <p className="mt-8 font-display text-2xl font-bold leading-tight">
                  {shown === "sales" ? "Let's plan your rollout" : "See Saqi.ai on your use case"}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-e100/85">
                  Turn every customer conversation into a measurable business outcome — across every
                  channel your customers use.
                </p>
                <ul className="mt-8 space-y-4">
                  {points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-e50">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <Check className="size-3" aria-hidden />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-6 sm:p-8">
              <DialogTitle className="pr-10">{title}</DialogTitle>
              <DialogDescription className="mb-6 mt-1.5 pr-10">
                A specialist will get back to you within one business day.
              </DialogDescription>
              <LeadForm key={shown} intent={shown} compact />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}

export function useLeadModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLeadModal must be used within LeadModalProvider");
  return ctx;
}
