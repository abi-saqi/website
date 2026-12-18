"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/components/providers/lead-modal-provider";

function inr(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
}

function Slider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  format: (n: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-display text-lg font-bold tabular text-primary">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3 w-full"
        style={{ "--pct": `${pct}%` } as React.CSSProperties}
      />
    </div>
  );
}

export function RoiCalculator() {
  const { openSales } = useLeadModal();
  const [leads, setLeads] = useState(20000);
  const [conv, setConv] = useState(2.5);
  const [deal, setDeal] = useState(25000);
  const [agents, setAgents] = useState(40);

  // Planning assumptions, shown to the visitor below the result.
  const r = useMemo(() => {
    const convLift = 0.3; // faster response + qualification
    const automation = 0.45; // share of conversations resolved by AI
    const agentCost = 45000; // monthly fully-loaded cost per agent
    const baseRevenue = leads * (conv / 100) * deal;
    const extraRevenue = baseRevenue * convLift;
    const savedCost = agents * agentCost * automation * 0.6;
    return {
      baseRevenue,
      extraRevenue,
      savedCost,
      annual: (extraRevenue + savedCost) * 12,
      newConv: conv * (1 + convLift),
    };
  }, [leads, conv, deal, agents]);

  return (
    <Section id="roi" tone="muted">
      <SectionHeading
        eyebrow="ROI estimator"
        eyebrowIcon={<Calculator />}
        title={
          <>
            What could Saqi be <span className="text-gradient">worth to you?</span>
          </>
        }
        description="Move the sliders to model the impact of faster responses, AI qualification and automated resolution."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8 rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
          <Slider
            id="roi-leads"
            label="Monthly inbound leads"
            value={leads}
            min={1000}
            max={200000}
            step={1000}
            onChange={setLeads}
            format={(n) => n.toLocaleString("en-IN")}
          />
          <Slider
            id="roi-conv"
            label="Current lead-to-customer conversion"
            value={conv}
            min={0.5}
            max={10}
            step={0.1}
            onChange={setConv}
            format={(n) => `${n.toFixed(1)}%`}
          />
          <Slider
            id="roi-deal"
            label="Average order or deal value"
            value={deal}
            min={1000}
            max={500000}
            step={1000}
            onChange={setDeal}
            format={inr}
          />
          <Slider
            id="roi-agents"
            label="Support & sales agents"
            value={agents}
            min={5}
            max={500}
            step={5}
            onChange={setAgents}
            format={(n) => `${n}`}
          />
        </div>
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-e700 via-e800 to-e900 p-6 text-white shadow-pop sm:p-8">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 size-72 rounded-full bg-e400/25 blur-3xl"
          />
          <p className="relative text-sm font-semibold text-e200">Estimated annual impact</p>
          <motion.p
            key={Math.round(r.annual / 1e5)}
            initial={{ opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative mt-2 font-display text-5xl font-extrabold tracking-tight tabular sm:text-6xl"
            aria-live="polite"
          >
            {inr(r.annual)}
          </motion.p>
          <dl className="relative mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white/10 p-4">
              <dt className="text-xs text-e100/80">Added revenue / month</dt>
              <dd className="mt-1 font-display text-2xl font-bold tabular">
                {inr(r.extraRevenue)}
              </dd>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <dt className="text-xs text-e100/80">Service cost saved / month</dt>
              <dd className="mt-1 font-display text-2xl font-bold tabular">{inr(r.savedCost)}</dd>
            </div>
            <div className="rounded-2xl bg-white/10 p-4 sm:col-span-2">
              <dt className="text-xs text-e100/80">Conversion rate</dt>
              <dd className="mt-1 flex items-center gap-3 font-display text-2xl font-bold tabular">
                {conv.toFixed(1)}% <ArrowRight className="size-5 text-e300" aria-hidden />{" "}
                {r.newConv.toFixed(1)}%
              </dd>
            </div>
          </dl>
          <p className="relative mt-6 text-xs leading-relaxed text-e100/70">
            Illustrative model assuming a 30% conversion lift from instant response and AI
            qualification, 45% of conversations resolved by AI and ₹45,000 monthly cost per agent.
            Your solutions engineer will build a detailed business case.
          </p>
          <Button
            variant="inverse"
            size="lg"
            className="relative mt-6 w-full sm:w-fit"
            onClick={openSales}
          >
            Get my business case <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </Section>
  );
}
