import Link from "next/link";
import { ArrowRight, Plug } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Marquee } from "@/components/ui/marquee";
import { integrations } from "@/lib/content";

function Chip({ name, color, body }: { name: string; color: string; body: string }) {
  return (
    <span className="flex w-64 shrink-0 items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-card">
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold text-white"
        style={{ background: color }}
        aria-hidden
      >
        {name.slice(0, 2)}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold">{name}</span>
        <span className="block truncate text-xs text-fg-muted">{body}</span>
      </span>
    </span>
  );
}

export function IntegrationsCloud() {
  const half = Math.ceil(integrations.length / 2);
  return (
    <Section id="integrations">
      <SectionHeading
        eyebrow="Integrations"
        eyebrowIcon={<Plug />}
        title={
          <>
            Connects to the stack <span className="text-gradient">you already run</span>
          </>
        }
        description="CRM, messaging providers, telephony, commerce, payments, warehouses and AI models — plus a REST API and signed webhooks."
      />
      <div className="mt-12 space-y-4">
        <Marquee>
          {integrations.slice(0, half).map((i) => (
            <Chip key={i.name} {...i} />
          ))}
        </Marquee>
        <Marquee reverse>
          {integrations.slice(half).map((i) => (
            <Chip key={i.name} {...i} />
          ))}
        </Marquee>
      </div>
      <div className="mt-10 text-center">
        <Link
          href="/integrations"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
        >
          Browse all {integrations.length} integrations{" "}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden
          />
        </Link>
      </div>
    </Section>
  );
}
