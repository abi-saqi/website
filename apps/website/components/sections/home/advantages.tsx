import { BrainCircuit, Layers, Plug, ShieldCheck, Users, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { IconTile } from "@/components/ui/icon-tile";
import { ChannelIcon } from "@/components/brand/channel-icon";
import type { ChannelKey } from "@/lib/content";

const orbitChannels: ChannelKey[] = ["whatsapp", "rcs", "voice", "email", "instagram", "web"];

export function Advantages() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow="Why Saqi.ai"
        eyebrowIcon={<Sparkles />}
        title={
          <>
            The enterprise advantage, <span className="text-gradient">built in from day one</span>
          </>
        }
        description="Five reasons growth, sales and CX leaders consolidate their engagement stack on Saqi."
      />
      <RevealGroup className="mt-14 grid gap-4 md:grid-cols-6">
        <RevealItem className="md:col-span-4">
          <SpotlightCard className="h-full p-7 sm:p-8">
            <div className="flex h-full flex-col gap-8 sm:flex-row sm:items-center">
              <div className="flex-1">
                <IconTile icon={BrainCircuit} />
                <h3 className="mt-5 text-xl font-bold">AI that thinks, decides and acts</h3>
                <p className="mt-2 leading-relaxed text-fg-muted">
                  Agents reason through multi-step tasks — qualify a lead, check inventory in your
                  ERP, book the appointment and update the CRM — inside one conversation, with
                  guardrails on every step.
                </p>
              </div>
              <div className="w-full max-w-[260px] space-y-2 self-center rounded-2xl border border-border bg-elevated p-3 text-xs">
                {[
                  "Understand intent",
                  "Retrieve knowledge",
                  "Call CRM & ERP tools",
                  "Decide next best action",
                  "Hand off with summary",
                ].map((s, i) => (
                  <div
                    key={s}
                    className="flex items-center gap-2.5 rounded-lg bg-card px-3 py-2 shadow-sm"
                  >
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <span className="font-medium">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </RevealItem>
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <IconTile icon={Layers} />
            <h3 className="mt-5 text-xl font-bold">Omnichannel by default</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">
              Context follows the customer from an Instagram DM to a voice call to WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {orbitChannels.map((c) => (
                <ChannelIcon
                  key={c}
                  channel={c}
                  className="size-10 rounded-xl transition-transform duration-300 group-hover:-translate-y-1"
                />
              ))}
            </div>
          </SpotlightCard>
        </RevealItem>
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <IconTile icon={Plug} />
            <h3 className="mt-5 text-xl font-bold">Built on your systems</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">
              Two-way sync with Salesforce, HubSpot, Zoho and your ERP, commerce and payments —
              every answer powered by live data.
            </p>
          </SpotlightCard>
        </RevealItem>
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <IconTile icon={ShieldCheck} />
            <h3 className="mt-5 text-xl font-bold">Governed at scale</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">
              Consent, approvals, role-based access, AI guardrails and a complete audit trail — with
              India data residency.
            </p>
          </SpotlightCard>
        </RevealItem>
        <RevealItem className="md:col-span-2">
          <SpotlightCard className="h-full p-7">
            <IconTile icon={Users} />
            <h3 className="mt-5 text-xl font-bold">One digital workforce</h3>
            <p className="mt-2 leading-relaxed text-fg-muted">
              Specialised agents for sales, support, marketing and collections share one customer
              context — and one dashboard.
            </p>
          </SpotlightCard>
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
