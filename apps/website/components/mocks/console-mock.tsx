import {
  Home,
  LayoutDashboard,
  Users,
  Database,
  GitBranch,
  Send,
  Bot,
  Mic,
  MessagesSquare,
  Kanban,
  BarChart3,
  ShieldCheck,
  Search,
  Sparkles,
  Megaphone,
  Bell,
} from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { ChannelIcon } from "@/components/brand/channel-icon";
import { AppFrame, AreaChart, Card, Kpi, Pill } from "./frame";
import { cn } from "@/lib/utils";

const nav = [
  { group: "Acquire", items: [{ icon: Megaphone, label: "Acquisition" }] },
  {
    group: "Workspace",
    items: [
      { icon: Home, label: "Home", active: true },
      { icon: LayoutDashboard, label: "Dashboard" },
    ],
  },
  {
    group: "Customers",
    items: [
      { icon: Users, label: "Customer Hub" },
      { icon: Database, label: "CDP" },
    ],
  },
  {
    group: "Engage",
    items: [
      { icon: GitBranch, label: "Journeys" },
      { icon: Send, label: "Campaigns" },
    ],
  },
  {
    group: "AI channels",
    items: [
      { icon: Bot, label: "Bot Studio" },
      { icon: Mic, label: "Voice AI" },
      { icon: MessagesSquare, label: "Conversations" },
    ],
  },
  { group: "Sales & ops", items: [{ icon: Kanban, label: "Pipeline" }] },
  {
    group: "Intelligence",
    items: [
      { icon: BarChart3, label: "Analytics" },
      { icon: ShieldCheck, label: "Governance" },
    ],
  },
];

const funnel = [
  { label: "Visitors", value: "1.42M", pct: 100 },
  { label: "Leads", value: "284K", pct: 62 },
  { label: "MQL", value: "128K", pct: 40 },
  { label: "SQL", value: "48.2K", pct: 22 },
  { label: "Customers", value: "18.4K", pct: 11 },
];

const campaigns = [
  {
    name: "Festive Offer",
    ch: "whatsapp" as const,
    chName: "WhatsApp",
    rev: "₹1.84 Cr",
    status: "Live",
  },
  { name: "Renewal Push", ch: "email" as const, chName: "Email", rev: "₹96.4 L", status: "Live" },
  {
    name: "Voice Reactivation",
    ch: "voice" as const,
    chName: "Voice",
    rev: "—",
    status: "Scheduled",
  },
  {
    name: "Loyalty Tier-up",
    ch: "sms" as const,
    chName: "SMS",
    rev: "₹42.2 L",
    status: "Completed",
  },
];

export function ConsoleMock({ className }: { className?: string }) {
  return (
    <AppFrame
      label="Saqi.ai console home: revenue, customers, campaigns, bot sessions and an AI Copilot insight"
      className={className}
    >
      <div className="flex h-[460px] text-[11px] sm:h-[520px]">
        <aside className="hidden w-44 shrink-0 flex-col border-r border-border bg-elevated/60 p-3 md:flex">
          <div className="flex items-center gap-2 px-1">
            <LogoMark className="size-6" />
            <div className="leading-tight">
              <p className="text-[11px] font-bold">Saqi.ai</p>
              <p className="text-[9px] text-fg-dim">Engagement OS</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-1.5 text-fg-dim">
            <Search className="size-3" /> Search…
          </div>
          <div className="mt-3 space-y-2.5 overflow-hidden">
            {nav.map((g) => (
              <div key={g.group}>
                <p className="px-2 text-[8.5px] font-semibold uppercase tracking-wider text-fg-dim">
                  {g.group}
                </p>
                {g.items.map((it) => (
                  <div
                    key={it.label}
                    className={cn(
                      "mt-0.5 flex items-center gap-2 rounded-md px-2 py-1",
                      "active" in it && it.active
                        ? "bg-primary font-semibold text-white dark:text-e900"
                        : "text-fg-muted",
                    )}
                  >
                    <it.icon className="size-3" />
                    {it.label}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <p className="text-fg-muted">
              Acme <span className="mx-1 text-fg-dim">/</span>{" "}
              <span className="font-semibold text-fg">Home</span>
            </p>
            <div className="flex items-center gap-2">
              <Bell className="size-3.5 text-fg-dim" />
              <span className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-white dark:text-e900">
                <Sparkles className="size-3" /> AI Copilot
              </span>
            </div>
          </div>

          <div className="space-y-3 p-4">
            <div>
              <p className="font-display text-[15px] font-bold">Good afternoon, Aditi</p>
              <p className="text-[10.5px] text-fg-muted">
                Here&apos;s what&apos;s happening across your customer base today.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-e200 bg-gradient-to-r from-e50 to-surface p-3 dark:border-e800 dark:from-e900/40">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-white dark:text-e900">
                <Sparkles className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold">Copilot insight</p>
                <p className="mt-0.5 leading-snug text-fg-muted">
                  Revenue is pacing <b className="text-fg">+8.4%</b> above target.{" "}
                  <b className="text-fg">312 enterprise customers</b> have health under 50 — a
                  save-play journey could recover <b className="text-fg">~₹2.4 Cr ARR</b>.
                </p>
              </div>
              <span className="hidden shrink-0 rounded-md bg-primary px-2 py-1 text-[10px] font-semibold text-white sm:inline dark:text-e900">
                Build journey
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
              <Kpi label="Revenue" value="₹2.89 Cr" delta="+8.4%" sub="vs target ₹2.66 Cr" />
              <Kpi label="Customers" value="18,420" delta="+12%" sub="248 new this week" />
              <Kpi label="Bot sessions" value="48.2K" delta="+22%" sub="78% completion" />
              <Kpi label="Conversion" value="6.84%" delta="+1.2pp" sub="Funnel improving" />
            </div>

            <div className="grid gap-2 lg:grid-cols-[1.5fr_1fr]">
              <Card
                title="Revenue performance"
                action={
                  <span className="flex items-center gap-2 text-[9px] text-fg-dim">
                    <span className="flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-e500" />
                      Revenue
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-fg-dim" />
                      Target
                    </span>
                  </span>
                }
              >
                <AreaChart
                  className="h-28"
                  max={36}
                  data={[17, 19, 21.5, 24.5, 27, 29.5, 34]}
                  target={[18, 19.5, 21, 23, 26, 29, 32]}
                  labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
                />
              </Card>
              <Card title="Conversion funnel">
                <div className="space-y-2">
                  {funnel.map((f) => (
                    <div key={f.label}>
                      <div className="flex justify-between text-[10px]">
                        <span className="text-fg-muted">{f.label}</span>
                        <span className="font-semibold tabular">{f.value}</span>
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-raised">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-e400 to-e600"
                          style={{ width: `${f.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <Card title="Recent campaigns" className="hidden sm:block">
              <div className="divide-y divide-border">
                {campaigns.map((c) => (
                  <div
                    key={c.name}
                    className="grid grid-cols-[1.4fr_1fr_0.8fr_0.8fr] items-center gap-2 py-1.5"
                  >
                    <span className="truncate font-medium">{c.name}</span>
                    <span className="flex items-center gap-1.5 text-fg-muted">
                      <ChannelIcon channel={c.ch} className="size-4 rounded" /> {c.chName}
                    </span>
                    <span className="tabular">{c.rev}</span>
                    <span>
                      <Pill
                        tone={
                          c.status === "Live"
                            ? "green"
                            : c.status === "Scheduled"
                              ? "blue"
                              : "slate"
                        }
                      >
                        {c.status}
                      </Pill>
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
