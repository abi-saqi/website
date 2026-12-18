import {
  Sparkles,
  Play,
  Phone,
  Check,
  Clock,
  GitBranch,
  Webhook,
  Database,
  Zap,
  UserRound,
  Filter,
  Plus,
  ShieldCheck,
  Lock,
  MapPin,
  FileCheck2,
  Bot,
  Send,
  Search,
  Copy,
} from "lucide-react";
import type { ReactNode } from "react";
import { ChannelIcon } from "@/components/brand/channel-icon";
import type { ChannelKey, MockKind } from "@/lib/content";
import { cn } from "@/lib/utils";
import { AppFrame, AreaChart, Avatar, Card, Kpi, Pill } from "./frame";
import { ConsoleMock } from "./console-mock";

function Head({ title, sub, action }: { title: string; sub: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-display text-[14px] font-bold">{title}</p>
        <p className="text-[10.5px] text-fg-muted">{sub}</p>
      </div>
      {action}
    </div>
  );
}
function Btn({ children, ghost }: { children: ReactNode; ghost?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold",
        ghost ? "border border-border text-fg-muted" : "bg-primary text-primary-foreground",
      )}
    >
      {children}
    </span>
  );
}

/* ───────── Acquisition ───────── */
export function AcquisitionMock() {
  const rows = [
    {
      name: "Monsoon Click-to-WhatsApp",
      net: "Meta Ads",
      spend: "₹8.42 L",
      leads: "6,840",
      roas: "5.20x",
    },
    {
      name: "Enterprise CRM Search",
      net: "Google Ads",
      spend: "₹6.12 L",
      leads: "1,420",
      roas: "5.16x",
    },
    { name: "CX Leaders ABM", net: "LinkedIn", spend: "₹4.88 L", leads: "386", roas: "5.08x" },
    {
      name: "D2C Growth Playbook",
      net: "Meta Ads",
      spend: "₹2.93 L",
      leads: "2,180",
      roas: "4.31x",
    },
  ];
  return (
    <AppFrame label="Acquisition Studio: media spend, captured leads, blended CPL and ROAS across ad networks">
      <div className="space-y-3 p-4 text-[11px]">
        <Head
          title="Acquisition Studio"
          sub="Paid media and lead capture connected to revenue"
          action={
            <Btn>
              <Sparkles className="size-3" /> Generate with AI
            </Btn>
          }
        />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Kpi label="Media spend" value="₹22.4 L" sub="-6.2% CAC" />
          <Kpi label="Leads" value="10,826" delta="+18%" />
          <Kpi label="Blended CPL" value="₹206" />
          <Kpi label="ROAS" value="5.05x" delta="+0.38x" />
        </div>
        <Card title="Cross-network campaigns">
          <div className="grid grid-cols-[1.8fr_1fr_0.8fr_0.7fr_0.6fr] gap-2 border-b border-border pb-1.5 text-[9px] font-semibold uppercase tracking-wider text-fg-dim">
            <span>Campaign</span>
            <span>Network</span>
            <span>Spend</span>
            <span>Leads</span>
            <span>ROAS</span>
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
              className="grid grid-cols-[1.8fr_1fr_0.8fr_0.7fr_0.6fr] items-center gap-2 border-b border-border py-1.5 last:border-0"
            >
              <span className="truncate font-medium">{r.name}</span>
              <span className="text-fg-muted">{r.net}</span>
              <span className="tabular">{r.spend}</span>
              <span className="tabular">{r.leads}</span>
              <span className="font-semibold text-primary tabular">{r.roas}</span>
            </div>
          ))}
        </Card>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Meta instant forms", "2,842", 97],
            ["Landing pages", "1,920", 43],
            ["Click-to-WhatsApp", "6,840", 68],
          ].map(([l, v, p]) => (
            <div key={l as string} className="rounded-xl border border-border p-2.5">
              <p className="text-[10px] text-fg-muted">{l}</p>
              <p className="font-display text-[13px] font-bold">{v} leads</p>
              <div className="mt-1.5 h-1 rounded-full bg-raised">
                <div className="h-full rounded-full bg-e500" style={{ width: `${p}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── Web capture ───────── */
export function CaptureMock() {
  return (
    <AppFrame label="Web Capture: chat widget configuration with embed snippet and live preview">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3">
          <Head title="Chat widget builder" sub="Every lead lands in the pipeline" />
          <Card>
            <p className="text-[10px] font-semibold text-fg-dim">WIDGET COLOR</p>
            <div className="mt-1.5 flex gap-1.5">
              {["bg-e600", "bg-[#0ea5e9]", "bg-[#8b5cf6]", "bg-[#f59e0b]", "bg-[#111827]"].map(
                (c, i) => (
                  <span
                    key={c}
                    className={cn(
                      "size-5 rounded-full",
                      c,
                      i === 0 && "ring-2 ring-e300 ring-offset-2 ring-offset-surface",
                    )}
                  />
                ),
              )}
            </div>
            <p className="mt-3 text-[10px] font-semibold text-fg-dim">GREETING</p>
            <p className="mt-1 rounded-md border border-border px-2 py-1.5">
              Namaste! 👋 How can we help you today?
            </p>
            <p className="mt-3 text-[10px] font-semibold text-fg-dim">ROUTE TO</p>
            <p className="mt-1 flex items-center justify-between rounded-md border border-border px-2 py-1.5">
              Sales Qualifier Bot <Bot className="size-3 text-primary" />
            </p>
          </Card>
          <div className="rounded-xl bg-[#0b1712] p-3 font-mono text-[9.5px] leading-relaxed text-e200">
            <div className="mb-1 flex items-center justify-between text-[9px] text-e400">
              <span>Embed snippet</span>
              <Copy className="size-3" />
            </div>
            <span className="text-[#93c5fd]">&lt;script</span>{" "}
            src=&quot;https://cdn.saqi.ai/widget.js&quot;
            <br />
            &nbsp;&nbsp;data-workspace=&quot;acme&quot; data-bot=&quot;sales&quot; async
            <span className="text-[#93c5fd]">&gt;&lt;/script&gt;</span>
          </div>
        </div>
        <div className="relative flex min-h-56 flex-col justify-end rounded-xl border border-border bg-gradient-to-b from-raised to-elevated p-3">
          <p className="absolute left-3 top-3 text-[10px] text-fg-dim">acme.in · live preview</p>
          <div className="ml-auto w-full max-w-[220px] overflow-hidden rounded-xl border border-border bg-surface shadow-card">
            <div className="bg-primary px-3 py-2 text-[11px] font-semibold text-primary-foreground">
              Chat with us
            </div>
            <div className="space-y-2 p-2.5">
              <p className="w-fit max-w-[85%] rounded-lg rounded-tl-sm bg-raised px-2 py-1.5">
                Namaste! 👋 How can we help you today?
              </p>
              <div className="flex flex-wrap gap-1">
                {["Pricing", "Book demo", "Support"].map((q) => (
                  <span
                    key={q}
                    className="rounded-full border border-primary/40 px-2 py-0.5 text-[10px] text-primary"
                  >
                    {q}
                  </span>
                ))}
              </div>
              <p className="ml-auto w-fit rounded-lg rounded-tr-sm bg-primary px-2 py-1.5 text-primary-foreground">
                Book demo
              </p>
            </div>
          </div>
          <span className="mt-2 ml-auto flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card">
            💬
          </span>
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── CDP ───────── */
export function CdpMock() {
  const events = [
    ["page_viewed", "/pricing", "2m"],
    ["bot_completed", "Sales Qualifier", "4m"],
    ["order_placed", "₹1,52,720", "8m"],
    ["email_opened", "Q4 Offer", "12m"],
    ["call_connected", "Renewal agent", "14m"],
  ];
  return (
    <AppFrame label="Customer Data Platform: unified profile with identities, computed traits and a live event stream">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <div className="flex items-center gap-2.5">
            <Avatar name="Rhea Kapoor" className="size-9 text-[11px]" />
            <div>
              <p className="font-semibold">Rhea Kapoor</p>
              <p className="text-[10px] text-fg-muted">Head of CX · Northwind Retail</p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            {[
              ["Email", "rhea@northwind.in"],
              ["Phone", "+91 98•••• 4410"],
              ["Device", "iOS · Web"],
              ["Preferred", "WhatsApp, 7–9 pm"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2">
                <span className="text-fg-dim">{k}</span>
                <span className="truncate font-medium">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center">
            {[
              ["Lead score", "86"],
              ["Health", "91"],
              ["Pred. LTV", "₹4.2L"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-primary-soft p-1.5">
                <p className="font-display text-[13px] font-bold text-primary">{v}</p>
                <p className="text-[9px] text-fg-muted">{k}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {["enterprise", "high-intent", "renewal-q1"].map((t) => (
              <Pill key={t} tone="slate">
                {t}
              </Pill>
            ))}
          </div>
        </Card>
        <Card
          title="Live event stream"
          action={
            <span className="flex items-center gap-1 text-[10px] font-semibold text-primary">
              <span className="size-1.5 animate-pulse rounded-full bg-e500" />
              Live
            </span>
          }
        >
          <div className="space-y-1.5">
            {events.map(([e, d, t]) => (
              <div
                key={e}
                className="flex items-center gap-2 rounded-lg border border-border px-2 py-1.5"
              >
                <Zap className="size-3 shrink-0 text-primary" />
                <span className="font-mono text-[10px] font-semibold">{e}</span>
                <span className="truncate text-fg-muted">{d}</span>
                <span className="ml-auto text-[9.5px] text-fg-dim">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <Kpi label="Profiles" value="184K" />
            <Kpi label="Events/day" value="2.4M" />
            <Kpi label="Match rate" value="92%" />
          </div>
        </Card>
      </div>
    </AppFrame>
  );
}

/* ───────── Audience ───────── */
function Cond({ a, op, b }: { a: string; op: string; b: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-1.5">
      <span className="rounded bg-raised px-1.5 py-0.5 font-medium">{a}</span>
      <span className="text-fg-dim">{op}</span>
      <span className="rounded bg-primary-soft px-1.5 py-0.5 font-medium text-primary">{b}</span>
    </div>
  );
}

export function AudienceMock() {
  return (
    <AppFrame label="Audience Builder: visual segment conditions with live audience size and channel reach">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-2">
          <Head
            title="High-intent renewals"
            sub="Live segment · updated just now"
            action={
              <Btn>
                <Filter className="size-3" /> Save
              </Btn>
            }
          />
          <div className="space-y-1.5 rounded-xl border border-dashed border-border-strong p-2.5">
            <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
              Include customers where
            </p>
            <Cond a="lifecycle_stage" op="is" b="Customer" />
            <p className="pl-2 text-[10px] font-semibold text-primary">AND</p>
            <Cond a="renewal_date" op="within" b="next 60 days" />
            <p className="pl-2 text-[10px] font-semibold text-primary">AND</p>
            <Cond a="health_score" op="below" b="60" />
          </div>
          <div className="space-y-1.5 rounded-xl border border-dashed border-border-strong p-2.5">
            <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
              Exclude
            </p>
            <Cond a="consent.marketing" op="is" b="withdrawn" />
          </div>
          <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-primary">
            <Plus className="size-3" /> Add condition group
          </span>
        </div>
        <div className="space-y-2">
          <Card>
            <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
              Audience size
            </p>
            <p className="mt-1 font-display text-2xl font-bold tabular">12,480</p>
            <p className="text-[10px] text-fg-muted">6.8% of all profiles</p>
          </Card>
          <Card title="Reachable on">
            {(
              [
                ["whatsapp", "WhatsApp", 88],
                ["email", "Email", 94],
                ["sms", "SMS", 71],
                ["voice", "Voice", 63],
              ] as const
            ).map(([k, n, p]) => (
              <div key={k} className="mb-1.5 flex items-center gap-2 last:mb-0">
                <ChannelIcon channel={k as ChannelKey} className="size-4 rounded" />
                <span className="w-14">{n}</span>
                <div className="h-1 flex-1 rounded-full bg-raised">
                  <div className="h-full rounded-full bg-e500" style={{ width: `${p}%` }} />
                </div>
                <span className="w-7 text-right tabular text-fg-muted">{p}%</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── Journey ───────── */
function JNode({
  icon,
  title,
  sub,
  tone = "default",
  className,
}: {
  icon: ReactNode;
  title: string;
  sub: string;
  tone?: "default" | "trigger" | "exit";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative z-10 flex w-[172px] items-center gap-2 rounded-xl border bg-surface px-2.5 py-2 shadow-card",
        tone === "trigger" && "border-e300 dark:border-e700",
        tone === "exit" && "border-dashed border-border-strong",
        className,
      )}
    >
      {icon}
      <div className="min-w-0">
        <p className="truncate text-[10.5px] font-semibold">{title}</p>
        <p className="truncate text-[9.5px] text-fg-muted">{sub}</p>
      </div>
    </div>
  );
}

function ico(c: ReactNode) {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary [&_svg]:size-3.5">
      {c}
    </span>
  );
}

export function JourneyMock() {
  return (
    <AppFrame label="Journey canvas: trigger, wait, WhatsApp message, branch on open, email or voice call, bot qualification, CRM update">
      <div className="text-[11px]">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <div>
            <p className="font-display text-[13px] font-bold">Trial → Activation</p>
            <p className="text-[10px] text-fg-muted">9 steps · 4,210 enrolled</p>
          </div>
          <div className="flex gap-1.5">
            <Btn ghost>Test</Btn>
            <Btn>Publish</Btn>
          </div>
        </div>
        <div className="relative flex flex-col items-center gap-3 bg-grid px-4 py-5">
          <JNode tone="trigger" icon={ico(<Zap />)} title="Trial started" sub="Lifecycle trigger" />
          <Line />
          <JNode icon={ico(<Clock />)} title="Wait 1 day" sub="Quiet hours respected" />
          <Line />
          <JNode
            icon={<ChannelIcon channel="whatsapp" className="size-6 rounded-md" />}
            title="WhatsApp · Welcome"
            sub="welcome_intro · hi/en"
          />
          <Line />
          <JNode icon={ico(<GitBranch />)} title="Opened message?" sub="Within 24 hours" />
          <div className="relative grid w-full max-w-[420px] grid-cols-2 gap-4">
            <svg
              className="pointer-events-none absolute -top-3 left-0 h-4 w-full"
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M50 0 V4 H25 V10 M50 4 H75 V10"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="0.6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="flex flex-col items-center gap-3 pt-2">
              <span className="text-[9.5px] font-semibold text-primary">Yes</span>
              <JNode
                icon={<ChannelIcon channel="email" className="size-6 rounded-md" />}
                title="Email · Tutorial"
                sub="Set up first campaign"
              />
              <Line />
              <JNode icon={ico(<Bot />)} title="Bot · Qualification" sub="Sales Qualifier" />
            </div>
            <div className="flex flex-col items-center gap-3 pt-2">
              <span className="text-[9.5px] font-semibold text-fg-dim">No</span>
              <JNode
                icon={<ChannelIcon channel="voice" className="size-6 rounded-md" />}
                title="Voice AI check-in"
                sub="Bilingual agent"
              />
              <Line />
              <JNode icon={ico(<Database />)} title="Update CRM" sub="Lead score +20" />
            </div>
          </div>
          <Line />
          <JNode tone="exit" icon={ico(<Check />)} title="Exit · Converted" sub="Goal: 18% · 7d" />
        </div>
      </div>
    </AppFrame>
  );
}
function Line() {
  return <span className="-my-1.5 h-4 w-px bg-border-strong" aria-hidden />;
}

/* ───────── Campaigns ───────── */
export function CampaignsMock() {
  const rows: {
    name: string;
    ch: ChannelKey;
    chn: string;
    del: string;
    ctr: string;
    rev: string;
    st: string;
    tone: "green" | "blue" | "slate" | "amber";
  }[] = [
    {
      name: "Festive Offer",
      ch: "whatsapp",
      chn: "WhatsApp",
      del: "239,800",
      ctr: "25.9%",
      rev: "₹1.84 Cr",
      st: "Live",
      tone: "green",
    },
    {
      name: "Renewal Push",
      ch: "email",
      chn: "Email",
      del: "83,900",
      ctr: "22.0%",
      rev: "₹96.4 L",
      st: "Live",
      tone: "green",
    },
    {
      name: "Voice Reactivation",
      ch: "voice",
      chn: "Voice",
      del: "—",
      ctr: "—",
      rev: "—",
      st: "Scheduled",
      tone: "blue",
    },
    {
      name: "Spring Launch",
      ch: "rcs",
      chn: "RCS",
      del: "—",
      ctr: "—",
      rev: "—",
      st: "Approval",
      tone: "amber",
    },
    {
      name: "Loyalty Tier-up",
      ch: "sms",
      chn: "SMS (DLT)",
      del: "63,900",
      ctr: "14.4%",
      rev: "₹42.2 L",
      st: "Completed",
      tone: "slate",
    },
  ];
  return (
    <AppFrame label="Campaigns list with channel, delivered, click-through rate, revenue and status">
      <div className="space-y-3 p-4 text-[11px]">
        <Head
          title="Campaigns"
          sub="5 campaigns · ₹3.22 Cr attributed"
          action={
            <Btn>
              <Plus className="size-3" /> New campaign
            </Btn>
          }
        />
        <div className="grid grid-cols-3 gap-2">
          <Kpi label="Delivery rate" value="98.6%" />
          <Kpi label="Avg CTR" value="21.4%" delta="+3.2pp" />
          <Kpi label="Revenue" value="₹3.22 Cr" delta="+14%" />
        </div>
        <Card>
          <div className="grid grid-cols-[1.5fr_1.1fr_0.8fr_0.6fr_0.8fr_0.8fr] gap-2 border-b border-border pb-1.5 text-[9px] font-semibold uppercase tracking-wider text-fg-dim">
            <span>Campaign</span>
            <span>Channel</span>
            <span>Delivered</span>
            <span>CTR</span>
            <span>Revenue</span>
            <span>Status</span>
          </div>
          {rows.map((r) => (
            <div
              key={r.name}
              className="grid grid-cols-[1.5fr_1.1fr_0.8fr_0.6fr_0.8fr_0.8fr] items-center gap-2 border-b border-border py-2 last:border-0"
            >
              <span className="truncate font-medium">{r.name}</span>
              <span className="flex items-center gap-1.5 truncate text-fg-muted">
                <ChannelIcon channel={r.ch} className="size-4 rounded" />
                {r.chn}
              </span>
              <span className="tabular">{r.del}</span>
              <span className="tabular">{r.ctr}</span>
              <span className="tabular font-medium">{r.rev}</span>
              <span>
                <Pill tone={r.tone}>{r.st}</Pill>
              </span>
            </div>
          ))}
        </Card>
      </div>
    </AppFrame>
  );
}

/* ───────── Bot ───────── */
export function BotMock() {
  const steps = [
    "Start",
    "Welcome message",
    "Quick reply · Buy / Demo / Pricing",
    "Knowledge search",
    "Collect work email",
    "Condition · Intent",
    "Transfer to agent",
  ];
  return (
    <AppFrame label="Bot Studio: sales qualifier flow next to a live WhatsApp preview">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[1fr_1fr]">
        <div>
          <Head
            title="Sales Qualifier"
            sub="WhatsApp · Live · 78% completion"
            action={<Pill>Live</Pill>}
          />
          <div className="mt-3 space-y-1.5">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold",
                    i === 3 ? "bg-primary text-primary-foreground" : "bg-raised text-fg-muted",
                  )}
                >
                  {i + 1}
                </span>
                <span
                  className={cn(
                    "flex-1 rounded-lg border px-2 py-1.5",
                    i === 3 ? "border-primary/50 bg-primary-soft font-semibold" : "border-border",
                  )}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <Kpi label="Sessions" value="124.8K" />
            <Kpi label="Handoff" value="14%" />
            <Kpi label="CSAT" value="4.6" />
          </div>
        </div>
        <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-[22px] border-4 border-[#111] bg-[#efeae2] dark:bg-[#0b141a]">
          <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2 text-white">
            <span className="flex size-6 items-center justify-center rounded-full bg-white/20 text-[9px] font-bold">
              AC
            </span>
            <div>
              <p className="text-[10.5px] font-semibold leading-none">Acme Sales</p>
              <p className="text-[8.5px] opacity-80">online</p>
            </div>
          </div>
          <div className="space-y-1.5 p-2.5 text-[10.5px] text-[#111] dark:text-[#e9edef]">
            <Bubble>Hi! I&apos;m Acme&apos;s sales assistant 👋 How can I help?</Bubble>
            <Bubble me>Pricing for 200 seats</Bubble>
            <Bubble>
              Volume pricing starts at 100+ seats. What&apos;s your use case and timeline?
            </Bubble>
            <Bubble me>Support automation, launch in 6 weeks</Bubble>
            <Bubble>
              Perfect fit. Share your work email and I&apos;ll book a 15-min walkthrough 📅
            </Bubble>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
function Bubble({ children, me }: { children: ReactNode; me?: boolean }) {
  return (
    <p
      className={cn(
        "w-fit max-w-[85%] rounded-lg px-2 py-1 shadow-sm",
        me ? "ml-auto bg-[#d9fdd3] dark:bg-[#005c4b]" : "bg-white dark:bg-[#202c33]",
      )}
    >
      {children}
    </p>
  );
}

/* ───────── Voice ───────── */
export function VoiceMock() {
  const bars = [
    4, 9, 14, 8, 18, 12, 22, 16, 10, 20, 26, 14, 9, 17, 23, 12, 7, 15, 21, 11, 6, 13, 19, 9, 5, 12,
    17, 8, 14, 10,
  ];
  return (
    <AppFrame label="Voice AI: live call with waveform, AI call summary, sentiment and next actions">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          <Head
            title="Asha — Sales Outbound"
            sub="Hindi / English · VA-01"
            action={<Pill>Live</Pill>}
          />
          <div className="rounded-xl border border-border bg-gradient-to-br from-e900 to-[#03140f] p-3 text-white">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[10.5px] font-semibold">
                <Phone className="size-3" /> On call · Vikram R.
              </span>
              <span className="font-mono text-[10px] text-e300">03:42</span>
            </div>
            <div className="mt-3 flex h-10 items-center gap-[3px]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="w-1 flex-1 rounded-full bg-e400"
                  style={{ height: `${h * 1.4}px`, opacity: 0.45 + (h / 26) * 0.55 }}
                />
              ))}
            </div>
            <p className="mt-2 text-[10px] leading-snug text-e100/90">
              &ldquo;Haan, enterprise plan ka quote bhej dijiye — 100 seats ke liye.&rdquo;
            </p>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <Kpi label="Calls 7d" value="12.4K" delta="+18%" />
            <Kpi label="Connect" value="84%" />
            <Kpi label="Conv." value="22.4%" />
          </div>
        </div>
        <Card
          title="AI call summary"
          action={
            <span className="flex items-center gap-1 text-[10px] text-fg-dim">
              <Play className="size-3" /> 4m 12s
            </span>
          }
        >
          <p className="leading-relaxed text-fg-muted">
            Customer confirmed interest in upgrading to Enterprise. Needs DPA and security pack
            before Wednesday. Wants ROI estimate for a 100-seat deployment.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1">
            <Pill>Positive · 0.81</Pill>
            <Pill tone="blue">Intent: High</Pill>
            <Pill tone="slate">Topic: Renewal</Pill>
          </div>
          <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
            Next actions
          </p>
          <div className="mt-1.5 space-y-1.5">
            {[
              "Send proposal + security pack",
              "Book QBR with account owner",
              "Update deal stage → Proposal",
            ].map((a) => (
              <p key={a} className="flex items-center gap-2">
                <span className="flex size-4 items-center justify-center rounded bg-primary text-primary-foreground">
                  <Check className="size-2.5" />
                </span>
                {a}
              </p>
            ))}
          </div>
        </Card>
      </div>
    </AppFrame>
  );
}

/* ───────── Inbox ───────── */
export function InboxMock() {
  const threads: {
    n: string;
    ch: ChannelKey;
    msg: string;
    sla: string;
    active?: boolean;
    unread?: number;
  }[] = [
    {
      n: "Arjun Mehta",
      ch: "whatsapp",
      msg: "Haan, proposal bhej dijiye please.",
      sla: "12m",
      active: true,
      unread: 2,
    },
    { n: "Sara Thomas", ch: "email", msg: "Looping in our legal team as well.", sla: "42m" },
    {
      n: "Rohan Das",
      ch: "instagram",
      msg: "Gold plan abhi available hai kya?",
      sla: "8m",
      unread: 1,
    },
    { n: "Meera Iyer", ch: "voice", msg: "Summary: wants enterprise pricing", sla: "—" },
    { n: "Kabir Singh", ch: "web", msg: "Need a duplicate GST invoice", sla: "5m", unread: 1 },
  ];
  return (
    <AppFrame label="Conversations inbox: threads from WhatsApp, email, Instagram, voice and web with an AI-suggested reply">
      <div className="flex h-[340px] text-[11px]">
        <div className="hidden w-[44%] shrink-0 border-r border-border sm:block">
          <div className="flex gap-1 border-b border-border p-2 text-[10px]">
            {["All", "Mine", "Unassigned"].map((t, i) => (
              <span
                key={t}
                className={cn(
                  "rounded-md px-2 py-1",
                  i === 0 ? "bg-primary-soft font-semibold text-primary" : "text-fg-muted",
                )}
              >
                {t}
              </span>
            ))}
          </div>
          {threads.map((t) => (
            <div
              key={t.n}
              className={cn(
                "flex gap-2 border-b border-border px-2.5 py-2",
                t.active && "bg-primary-soft/60",
              )}
            >
              <div className="relative">
                <Avatar name={t.n} />
                <ChannelIcon
                  channel={t.ch}
                  className="absolute -bottom-1 -right-1 size-3.5 rounded ring-2 ring-surface"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex justify-between">
                  <span className="truncate font-semibold">{t.n}</span>
                  <span className="text-[9px] text-fg-dim">SLA {t.sla}</span>
                </div>
                <p className="truncate text-[10px] text-fg-muted">{t.msg}</p>
              </div>
              {t.unread && (
                <span className="mt-1 flex size-4 items-center justify-center rounded-full bg-primary text-[8.5px] font-bold text-primary-foreground">
                  {t.unread}
                </span>
              )}
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="flex items-center gap-2 font-semibold">
              <Avatar name="Arjun Mehta" />
              Arjun Mehta <ChannelIcon channel="whatsapp" className="size-4 rounded" />
            </span>
            <Pill tone="amber">SLA 12m</Pill>
          </div>
          <div className="flex-1 space-y-2 p-3">
            <p className="w-fit max-w-[80%] rounded-lg rounded-tl-sm bg-raised px-2.5 py-1.5">
              Hi, I need the renewal proposal for our hotels group.
            </p>
            <p className="ml-auto w-fit max-w-[80%] rounded-lg rounded-tr-sm bg-primary px-2.5 py-1.5 text-primary-foreground">
              Sharing it in 5 minutes with India-region pricing.
            </p>
            <p className="w-fit max-w-[80%] rounded-lg rounded-tl-sm bg-raised px-2.5 py-1.5">
              Haan, proposal bhej dijiye please.
            </p>
          </div>
          <div className="m-3 rounded-xl border border-e200 bg-primary-soft p-2.5 dark:border-e800">
            <p className="flex items-center gap-1 text-[10px] font-semibold text-primary">
              <Sparkles className="size-3" /> Suggested reply
            </p>
            <p className="mt-1 text-fg-muted">
              Ji bilkul! Attaching the proposal with 10% multi-property pricing. Shall I book a call
              for Thursday?
            </p>
            <div className="mt-2 flex gap-1.5">
              <Btn>
                <Send className="size-3" /> Send
              </Btn>
              <Btn ghost>Edit</Btn>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── Pipeline ───────── */
export function PipelineMock() {
  const cols: {
    name: string;
    total: string;
    deals: { n: string; v: string; o: string; risk?: "At risk" | "Stalled" }[];
  }[] = [
    {
      name: "Qualified",
      total: "₹54 L",
      deals: [
        { n: "Voice AI Pilot", v: "₹36 L", o: "KN", risk: "At risk" },
        { n: "Trial Expansion", v: "₹18 L", o: "PP" },
      ],
    },
    {
      name: "Proposal",
      total: "₹79 L",
      deals: [
        { n: "Pro Upgrade", v: "₹48 L", o: "PP" },
        { n: "Bank Migration", v: "₹31 L", o: "VR" },
      ],
    },
    {
      name: "Negotiation",
      total: "₹1.80 Cr",
      deals: [
        { n: "Enterprise Suite", v: "₹1.24 Cr", o: "AS" },
        { n: "Bot Studio", v: "₹56 L", o: "AS", risk: "Stalled" },
      ],
    },
    { name: "Won", total: "₹22 L", deals: [{ n: "Renewal", v: "₹22 L", o: "AI" }] },
  ];
  return (
    <AppFrame label="Sales pipeline board with deals by stage, values, owners and risk flags">
      <div className="space-y-3 p-4 text-[11px]">
        <Head
          title="Sales pipeline"
          sub="9 deals · ₹4.83 Cr weighted"
          action={
            <Btn>
              <Plus className="size-3" /> New deal
            </Btn>
          }
        />
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {cols.map((c) => (
            <div key={c.name} className="rounded-xl bg-raised/70 p-2">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-semibold">{c.name}</span>
                <span className="text-[10px] text-fg-muted tabular">{c.total}</span>
              </div>
              <div className="space-y-1.5">
                {c.deals.map((d) => (
                  <div
                    key={d.n}
                    className="rounded-lg border border-border bg-surface p-2 shadow-sm"
                  >
                    <p className="truncate font-semibold">{d.n}</p>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="font-display text-[12px] font-bold tabular">{d.v}</span>
                      <Avatar name={d.o} className="size-5 text-[8px]" />
                    </div>
                    <div className="mt-1.5">
                      {d.risk ? (
                        <Pill tone={d.risk === "Stalled" ? "rose" : "amber"}>{d.risk}</Pill>
                      ) : (
                        <Pill>Healthy</Pill>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── Analytics ───────── */
export function AnalyticsMock() {
  const cohort = [
    [92, 84, 76, 68, 60, 52],
    [86, 79, 72, 65, 53],
    [80, 74, 63, 57],
    [74, 64, 59],
    [68, 59],
  ];
  const bars = [38, 52, 47, 61, 58, 72, 69, 84, 78, 91, 88, 100];
  return (
    <AppFrame label="Executive analytics: MRR, ARR, NRR, CAC, revenue trend and cohort retention">
      <div className="space-y-3 p-4 text-[11px]">
        <Head
          title="Executive analytics"
          sub="Revenue, retention and acquisition efficiency"
          action={<Btn ghost>Last 12 months</Btn>}
        />
        <div className="grid grid-cols-3 gap-2 lg:grid-cols-6">
          <Kpi label="MRR" value="₹23.6 L" delta="+9%" />
          <Kpi label="ARR" value="₹2.83 Cr" delta="+11%" />
          <Kpi label="NRR" value="118%" />
          <Kpi label="GRR" value="94%" />
          <Kpi label="CAC" value="₹20.6K" />
          <Kpi label="Payback" value="6.2 mo" />
        </div>
        <div className="grid gap-2 lg:grid-cols-[1.2fr_1fr]">
          <Card title="New customers / month">
            <div className="flex h-28 items-end gap-1.5">
              {bars.map((b, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-[3px] bg-gradient-to-t from-e600 to-e400"
                  style={{ height: `${b}%` }}
                />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[9px] text-fg-dim">
              {"JFMAMJJASOND".split("").map((m, i) => (
                <span key={i}>{m}</span>
              ))}
            </div>
          </Card>
          <Card title="Cohort retention">
            <div className="space-y-1">
              {cohort.map((row, r) => (
                <div key={r} className="flex items-center gap-1">
                  <span className="w-5 text-[9px] text-fg-dim">M{r}</span>
                  {Array.from({ length: 6 }).map((_, c) => {
                    const v = row[c];
                    return (
                      <span
                        key={c}
                        className="flex h-5 flex-1 items-center justify-center rounded-[3px] text-[8.5px] font-semibold tabular"
                        style={
                          v
                            ? {
                                background: `color-mix(in oklab, var(--e500) ${v}%, transparent)`,
                                color: v > 62 ? "#fff" : "var(--fg)",
                              }
                            : { background: "var(--raised)" }
                        }
                      >
                        {v ? `${v}%` : ""}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppFrame>
  );
}

/* ───────── AI Studio ───────── */
export function AiStudioMock() {
  const evals = [
    ["Tone consistency", 94],
    ["Intent accuracy", 91],
    ["Handover precision", 88],
  ] as const;
  return (
    <AppFrame label="AI Studio: model settings, knowledge bases, evaluation scores and sandbox conversation">
      <div className="grid gap-3 p-4 text-[11px] sm:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-2.5">
          <Card>
            <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">Model</p>
            <p className="mt-1 flex items-center justify-between rounded-md border border-border px-2 py-1.5 font-medium">
              Frontier model (recommended) <span className="text-fg-dim">▾</span>
            </p>
            <div className="mt-2.5 flex justify-between text-[10px]">
              <span className="text-fg-muted">Temperature</span>
              <span className="font-semibold">0.4</span>
            </div>
            <div className="mt-1 h-1 rounded-full bg-raised">
              <div className="h-full w-[40%] rounded-full bg-e500" />
            </div>
            <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
              Knowledge base
            </p>
            <div className="mt-1.5 space-y-1">
              {[
                "Product docs · 1,240 pages",
                "Pricing FAQ · 84 items",
                "Support transcripts · 12K",
              ].map((k) => (
                <p key={k} className="flex items-center gap-1.5">
                  <FileCheck2 className="size-3 text-primary" />
                  {k}
                </p>
              ))}
            </div>
          </Card>
          <Card title="Evaluations">
            {evals.map(([k, v]) => (
              <div key={k} className="mb-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-fg-muted">{k}</span>
                  <span className="font-semibold tabular">{v}%</span>
                </div>
                <div className="mt-1 h-1 rounded-full bg-raised">
                  <div className="h-full rounded-full bg-e500" style={{ width: `${v}%` }} />
                </div>
              </div>
            ))}
            <div className="flex justify-between text-[10px]">
              <span className="text-fg-muted">Hallucination rate</span>
              <span className="font-semibold text-primary">0.8%</span>
            </div>
          </Card>
        </div>
        <Card title="Sandbox · Sales Qualifier v12" action={<Pill tone="slate">412 ms</Pill>}>
          <div className="space-y-2">
            <p className="w-fit max-w-[85%] rounded-lg bg-raised px-2.5 py-1.5">
              <b>User:</b> Looking for pricing for 200 seats.
            </p>
            <p className="ml-auto w-fit max-w-[85%] rounded-lg bg-primary-soft px-2.5 py-1.5">
              <b className="text-primary">AI:</b> Volume pricing applies from 100+. What&apos;s your
              use case and timeline?
            </p>
            <p className="w-fit max-w-[85%] rounded-lg bg-raised px-2.5 py-1.5">
              <b>User:</b> Support automation, launch in 6 weeks.
            </p>
            <div className="ml-auto max-w-[85%] rounded-lg border border-dashed border-border-strong px-2.5 py-1.5 font-mono text-[9.5px] text-fg-muted">
              <p className="flex items-center gap-1">
                <Search className="size-3" /> kb.search(&quot;support bot pricing&quot;)
              </p>
              <p className="flex items-center gap-1">
                <Webhook className="size-3" /> crm.create_lead(score: 82)
              </p>
            </div>
            <p className="ml-auto w-fit max-w-[85%] rounded-lg bg-primary-soft px-2.5 py-1.5">
              <b className="text-primary">AI:</b> Great fit for our Support agent. Can I send a
              tailored proposal to your work email?
            </p>
          </div>
        </Card>
      </div>
    </AppFrame>
  );
}

/* ───────── Governance ───────── */
export function GovernanceMock() {
  const rows = [
    {
      r: "Monsoon CTWA · ₹12L budget",
      t: "Ad budget",
      o: "Priya P.",
      risk: "Medium",
      tone: "amber" as const,
    },
    {
      r: "Festive template · hi_IN",
      t: "Template",
      o: "Rohan M.",
      risk: "Low",
      tone: "green" as const,
    },
    {
      r: "Export 42,100 profiles",
      t: "Data export",
      o: "Ananya I.",
      risk: "High",
      tone: "rose" as const,
    },
  ];
  return (
    <AppFrame label="Governance: pending approvals by risk, consent coverage, AI policy coverage and India data residency">
      <div className="space-y-3 p-4 text-[11px]">
        <Head
          title="Governance"
          sub="Consent, approvals, AI guardrails and audit"
          action={
            <Btn ghost>
              <FileCheck2 className="size-3" /> Export evidence
            </Btn>
          }
        />
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <Kpi label="Pending approvals" value="3" />
          <Kpi label="Valid consent" value="98.7%" delta="+0.4%" />
          <Kpi label="AI policy coverage" value="100%" />
          <div className="rounded-xl border border-border p-3">
            <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">
              Data residency
            </p>
            <p className="mt-1.5 flex items-center gap-1 font-display text-lg font-bold">
              <MapPin className="size-4 text-primary" />
              Mumbai
            </p>
          </div>
        </div>
        <Card title="Approvals queue">
          {rows.map((x) => (
            <div
              key={x.r}
              className="grid grid-cols-[1.8fr_0.9fr_0.8fr_0.6fr_auto] items-center gap-2 border-b border-border py-2 last:border-0"
            >
              <span className="truncate font-medium">{x.r}</span>
              <span className="text-fg-muted">{x.t}</span>
              <span className="flex items-center gap-1.5">
                <Avatar name={x.o} className="size-5 text-[8px]" />
                {x.o}
              </span>
              <Pill tone={x.tone}>{x.risk}</Pill>
              <span className="flex gap-1">
                <Btn ghost>Reject</Btn>
                <Btn>Approve</Btn>
              </span>
            </div>
          ))}
        </Card>
        <div className="grid grid-cols-3 gap-2">
          {[
            [ShieldCheck, "PII guardrail", "Masked 1,204 fields"],
            [Lock, "SSO enforced", "SAML · SCIM"],
            [UserRound, "Audit trail", "Immutable · 365d"],
          ].map(([I, a, b]) => {
            const Icon = I as typeof ShieldCheck;
            return (
              <div
                key={a as string}
                className="flex items-center gap-2 rounded-xl border border-border p-2.5"
              >
                <Icon className="size-4 text-primary" />
                <div>
                  <p className="font-semibold">{a as string}</p>
                  <p className="text-[9.5px] text-fg-muted">{b as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppFrame>
  );
}

export function ModuleMock({ kind }: { kind: MockKind }) {
  switch (kind) {
    case "acquisition":
      return <AcquisitionMock />;
    case "capture":
      return <CaptureMock />;
    case "cdp":
      return <CdpMock />;
    case "audience":
      return <AudienceMock />;
    case "journey":
      return <JourneyMock />;
    case "campaigns":
      return <CampaignsMock />;
    case "bot":
      return <BotMock />;
    case "voice":
      return <VoiceMock />;
    case "inbox":
      return <InboxMock />;
    case "pipeline":
      return <PipelineMock />;
    case "analytics":
      return <AnalyticsMock />;
    case "ai-studio":
      return <AiStudioMock />;
    case "governance":
      return <GovernanceMock />;
    default:
      return <ConsoleMock />;
  }
}

export { AreaChart };
