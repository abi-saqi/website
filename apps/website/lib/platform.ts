import {
  Bot,
  CheckCircle2,
  Clock,
  GitBranch,
  Mail,
  PhoneCall,
  SplitSquareHorizontal,
  UserCheck,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon, GoogleMessagesIcon, type IconComponent } from "@/components/ui/brand-icons";

/**
 * The platform's own data, lifted from the Nexus One console rather than
 * invented for the marketing site.
 *
 * Everything here — the journey graph, the workflow triggers, the cadence
 * steps, the scoring rules, the routing table — is what the product actually
 * ships, so the site cannot drift into describing a product that does not
 * exist. When the console changes, this file is the one place to update.
 *
 * One deliberate divergence: the console still lists SMS as a channel (and a
 * DLT winback step). SMS is out of scope for saqi.ai, so those steps are
 * re-pointed to RCS or email here. Do not add SMS back when re-syncing.
 */

/* ---------------------------------------------------------------- journeys */

export type JourneyNodeKind =
  | "trigger"
  | "wait"
  | "message"
  | "condition"
  | "voice"
  | "bot"
  | "crm"
  | "exit";

export type JourneyNode = {
  id: string;
  /** Column position, 0 = centre spine, ±1 = branch. */
  col: -1 | 0 | 1;
  kind: JourneyNodeKind;
  icon: IconComponent;
  title: string;
  sub?: string;
  /** Plain-English gloss shown beside the canvas. */
  note: string;
};

/**
 * "Trial → Activation" — the console's shipped example journey, nine steps,
 * 4,210 customers enrolled.
 */
export const JOURNEY: JourneyNode[] = [
  {
    id: "n1",
    col: 0,
    kind: "trigger",
    icon: GitBranch,
    title: "Trial Day 0",
    sub: "Lifecycle · trial started",
    note: "The journey starts itself. Anyone entering a trial is enrolled — no list to upload, no one to remember.",
  },
  {
    id: "n2",
    col: 0,
    kind: "wait",
    icon: Clock,
    title: "Wait 1 day",
    note: "A deliberate pause. Messaging someone in their first hour reads as automated; a day later reads as attentive.",
  },
  {
    id: "n3",
    col: 0,
    kind: "message",
    icon: WhatsAppIcon,
    title: "WhatsApp · Welcome",
    sub: "Template: welcome_intro",
    note: "An approved template, sent on the channel they already replied on. The consent gate clears it before it leaves.",
  },
  {
    id: "n4",
    col: 0,
    kind: "condition",
    icon: SplitSquareHorizontal,
    title: "Opened the message?",
    note: "The first fork. What happens next depends on what they actually did, not on which day of the sequence it is.",
  },
  {
    id: "n5",
    col: -1,
    kind: "message",
    icon: Mail,
    title: "Email · Tutorial",
    sub: "Setting up a first campaign",
    note: "Engaged, so we teach. They opened, so the next step earns more of their attention rather than chasing it.",
  },
  {
    id: "n6",
    col: 1,
    kind: "voice",
    icon: PhoneCall,
    title: "Voice AI · Check-in",
    note: "Silent, so we call. A short AI call that asks one question and hands to a human the moment there is intent.",
  },
  {
    id: "n7",
    col: 0,
    kind: "bot",
    icon: Bot,
    title: "Bot flow · Qualification",
    note: "Both branches rejoin here. Team size, use case, timeline — asked conversationally, written to the profile.",
  },
  {
    id: "n8",
    col: 0,
    kind: "crm",
    icon: UserCheck,
    title: "Update CRM · Score +20",
    note: "The score moves and the record in your CRM moves with it. Nobody re-keys anything.",
  },
  {
    id: "n9",
    col: 0,
    kind: "exit",
    icon: CheckCircle2,
    title: "Exit · Converted",
    note: "They leave the journey the moment they convert, so no one is ever nurtured after they have already bought.",
  },
];

/** [from, to, branch label] */
export const JOURNEY_EDGES: [string, string, string?][] = [
  ["n1", "n2"],
  ["n2", "n3"],
  ["n3", "n4"],
  ["n4", "n5", "Yes"],
  ["n4", "n6", "No"],
  ["n5", "n7"],
  ["n6", "n7"],
  ["n7", "n8"],
  ["n8", "n9"],
];

export const JOURNEY_PALETTE: { group: string; items: { name: string; icon: LucideIcon }[] }[] = [
  {
    group: "Triggers",
    items: [
      { name: "Entry trigger", icon: GitBranch },
      { name: "Webhook", icon: Webhook },
    ],
  },
  {
    group: "Logic",
    items: [
      { name: "Wait", icon: Clock },
      { name: "Condition", icon: SplitSquareHorizontal },
    ],
  },
  {
    group: "Actions",
    items: [
      { name: "CRM update", icon: UserCheck },
      { name: "Task", icon: CheckCircle2 },
      { name: "Webhook", icon: Webhook },
    ],
  },
];

/* --------------------------------------------------------------- workflows */

export type Workflow = {
  name: string;
  trigger: string;
  actions: string[];
  runs: number;
  status: "Live" | "Paused";
};

export const WORKFLOWS: Workflow[] = [
  {
    name: "New lead → assign + notify",
    trigger: "Lead created",
    actions: ["Assign owner", "Notify the channel", "Add to welcome journey"],
    runs: 1842,
    status: "Live",
  },
  {
    name: "Cart abandoned 24h → WhatsApp",
    trigger: "Cart abandoned",
    actions: ["Wait 24h", "Send WhatsApp", "Create task"],
    runs: 4210,
    status: "Live",
  },
  {
    name: "Voice call · negative sentiment",
    trigger: "Voice call completed",
    actions: ["Tag at-risk", "Page the CSM", "Open a ticket"],
    runs: 312,
    status: "Live",
  },
  {
    name: "Ticket closed → CSAT survey",
    trigger: "Ticket closed",
    actions: ["Send email", "Score in the CDP"],
    runs: 6420,
    status: "Paused",
  },
  {
    name: "Purchase > ₹4L → upsell",
    trigger: "Purchase completed",
    actions: ["Add to VIP segment", "Start upsell journey"],
    runs: 218,
    status: "Live",
  },
];

export const WORKFLOW_STATS = [
  { label: "Active workflows", value: "42", delta: "+6" },
  { label: "Runs, last 24h", value: "18,420", delta: "+24%" },
  { label: "Success rate", value: "99.4%" },
  { label: "Time saved", value: "412 hrs" },
];

/* ------------------------------------------------------- qualification */

export type ScoringRule = { signal: string; points: number; active: boolean };

export const SCORING_RULES: ScoringRule[] = [
  { signal: "Filled the budget field", points: 25, active: true },
  { signal: "Requested a demo on WhatsApp", points: 22, active: true },
  { signal: "Replied within the hour", points: 20, active: true },
  { signal: "Corporate email domain", points: 18, active: true },
  { signal: "Visited the pricing page", points: 15, active: true },
  { signal: "Source is Meta Ads", points: 10, active: true },
  { signal: "Opened 3+ campaign messages", points: 8, active: false },
  { signal: "City in the top eight metros", points: 6, active: true },
];

export type RoutingRule = {
  name: string;
  channel: string;
  language: string;
  minValue: number;
  team: string;
  mode: string;
  active: boolean;
  matched: number;
};

export const ROUTING_RULES: RoutingRule[] = [
  {
    name: "Hindi high-value WhatsApp",
    channel: "WhatsApp",
    language: "Hindi",
    minValue: 50000,
    team: "Enterprise Sales",
    mode: "Round robin",
    active: true,
    matched: 184,
  },
  {
    name: "Meta Ads instant forms",
    channel: "Meta Ads",
    language: "Any",
    minValue: 0,
    team: "Inside Sales",
    mode: "Least busy",
    active: true,
    matched: 421,
  },
  {
    name: "Instagram DMs · tier-2 cities",
    channel: "Instagram",
    language: "Any",
    minValue: 0,
    team: "Digital Desk",
    mode: "Round robin",
    active: true,
    matched: 268,
  },
  {
    name: "Enterprise inbound calls",
    channel: "Voice",
    language: "English",
    minValue: 200000,
    team: "Key Accounts",
    mode: "Owner priority",
    active: false,
    matched: 46,
  },
];

/* --------------------------------------------------------------- cadences */

export type CadenceStep = { day: number; channel: "WhatsApp" | "Email" | "RCS" | "Task"; action: string };

export type Cadence = {
  id: string;
  name: string;
  trigger: string;
  steps: CadenceStep[];
  active: boolean;
  inCadence: number;
  open: number;
  reply: number;
  conv: number;
};

export const CADENCES: Cadence[] = [
  {
    id: "C1",
    name: "Cold lead re-engagement",
    trigger: "No reply for 7 days",
    active: true,
    inCadence: 1842,
    open: 62,
    reply: 18,
    conv: 4.2,
    steps: [
      { day: 0, channel: "WhatsApp", action: "Utility nudge — offer a callback" },
      { day: 2, channel: "Email", action: "Case study — Reliance Retail" },
      { day: 5, channel: "Task", action: "Agent call attempt" },
    ],
  },
  {
    id: "C2",
    name: "Post-demo follow-up",
    trigger: "Demo marked complete",
    active: true,
    inCadence: 428,
    open: 81,
    reply: 42,
    conv: 21.6,
    steps: [
      { day: 0, channel: "WhatsApp", action: "Thanks, plus the recording" },
      { day: 1, channel: "Email", action: "Proposal and pricing (₹)" },
      { day: 3, channel: "Task", action: "AE follow-up call" },
      // Console ships this step on SMS; SMS is out of scope, so it runs on RCS.
      { day: 6, channel: "RCS", action: "Offer expiry reminder" },
    ],
  },
  {
    id: "C3",
    name: "Abandoned pricing page",
    trigger: "Visited /pricing, no form fill",
    active: true,
    inCadence: 964,
    open: 58,
    reply: 12,
    conv: 6.8,
    steps: [
      { day: 0, channel: "WhatsApp", action: "Plan comparison carousel" },
      { day: 2, channel: "Email", action: "ROI calculator" },
    ],
  },
  {
    id: "C4",
    name: "Festive winback — Diwali",
    trigger: "Lapsed 90+ days",
    active: false,
    inCadence: 312,
    open: 47,
    reply: 9,
    conv: 3.1,
    steps: [
      { day: 0, channel: "WhatsApp", action: "Diwali offer template" },
      { day: 3, channel: "RCS", action: "Rich card winback" },
    ],
  },
];

export const CADENCE_CHANNEL_ICON: Record<CadenceStep["channel"], IconComponent> = {
  WhatsApp: WhatsAppIcon,
  Email: Mail,
  RCS: GoogleMessagesIcon,
  Task: CheckCircle2,
};

/* -------------------------------------------------------------- campaigns */

export type Campaign = {
  name: string;
  channel: string;
  status: "Running" | "Scheduled" | "Draft" | "Paused" | "Completed";
  audience: number;
  sent: number;
  ctr: number;
  attributed: string;
};

export const CAMPAIGNS: Campaign[] = [
  {
    name: "Winter range · launch",
    channel: "WhatsApp",
    status: "Running",
    audience: 84200,
    sent: 61400,
    ctr: 24.2,
    attributed: "₹1.42 Cr",
  },
  {
    name: "Pricing page retarget",
    channel: "Meta Ads",
    status: "Running",
    audience: 21800,
    sent: 21800,
    ctr: 9.8,
    attributed: "₹38.4 L",
  },
  {
    name: "Diwali · tier-2 cities",
    channel: "RCS",
    status: "Scheduled",
    audience: 46000,
    sent: 0,
    ctr: 0,
    attributed: "—",
  },
  {
    name: "Renewal reminder · 30d",
    channel: "Email",
    status: "Running",
    audience: 12400,
    sent: 11960,
    ctr: 31.4,
    attributed: "₹64.2 L",
  },
  {
    name: "Lapsed winback Q2",
    channel: "WhatsApp",
    status: "Completed",
    audience: 38200,
    sent: 38200,
    ctr: 16.1,
    attributed: "₹22.8 L",
  },
  {
    name: "Enterprise webinar",
    channel: "Email",
    status: "Draft",
    audience: 3400,
    sent: 0,
    ctr: 0,
    attributed: "—",
  },
];

export type Template = {
  name: string;
  channel: "WhatsApp" | "RCS" | "Email";
  category: string;
  status: "Approved" | "In review" | "Rejected";
  used: number;
};

export const TEMPLATES: Template[] = [
  { name: "welcome_intro", channel: "WhatsApp", category: "Utility", status: "Approved", used: 84210 },
  { name: "cart_recovery_v3", channel: "WhatsApp", category: "Marketing", status: "Approved", used: 41280 },
  { name: "order_shipped", channel: "WhatsApp", category: "Utility", status: "Approved", used: 128400 },
  { name: "diwali_offer_2026", channel: "RCS", category: "Marketing", status: "In review", used: 0 },
  { name: "demo_recap", channel: "Email", category: "Sales", status: "Approved", used: 6420 },
  { name: "price_drop_alert", channel: "WhatsApp", category: "Marketing", status: "Rejected", used: 0 },
];

/* --------------------------------------------------------------------- AI */

export const AI_INTENTS = [
  "pricing_inquiry",
  "demo_request",
  "cancel_request",
  "tech_issue",
  "upgrade",
  "reschedule",
  "refund",
  "feature_request",
  "escalate",
];

export const AI_KNOWLEDGE = [
  "Product docs · 1,240 pages",
  "Pricing FAQ · 84 items",
  "Onboarding guides",
  "Support transcripts · 12K",
  "Sales playbook",
];

export const AI_TRANSCRIPT: { who: "customer" | "ai"; text: string }[] = [
  { who: "customer", text: "Hey, looking for pricing for 200 seats." },
  {
    who: "ai",
    text: "200 seats — got it. Volume pricing starts at 100+. What's the use case and the timeline?",
  },
  { who: "customer", text: "Customer support automation, want to launch in 6 weeks." },
  {
    who: "ai",
    text: "That's a fit for the support bot. Share your work email and I'll send a tailored proposal and book a 15-minute walkthrough.",
  },
];

export type AiInsight = {
  finding: string;
  evidence: string;
  action: string;
  lift: string;
};

/**
 * The loop the platform is actually for: a model notices something, and the
 * thing it notices changes what runs next. Each of these maps to a journey,
 * cadence or routing rule elsewhere in this file.
 */
export const AI_INSIGHTS: AiInsight[] = [
  {
    finding: "Demo follow-ups sent on day 1 convert 3.4× better than day 3",
    evidence: "428 post-demo cadences, last 90 days",
    action: "Post-demo follow-up cadence moved to day 1",
    lift: "+9.2pp conversion",
  },
  {
    finding: "Leads mentioning a competitor go cold 2.1× faster",
    evidence: "Voice transcripts, 12K calls",
    action: "Competitor mention now adds a routing rule to Key Accounts",
    lift: "−38% time to first touch",
  },
  {
    finding: "Pricing-page visitors who do not fill a form still reply on WhatsApp",
    evidence: "964 in the abandoned-pricing cadence",
    action: "Plan comparison carousel added as step one",
    lift: "+6.8% cadence conversion",
  },
  {
    finding: "Tier-2 city leads answer Hindi templates 1.8× more often",
    evidence: "268 Instagram DMs routed to the digital desk",
    action: "Hindi variant made the default for those routing rules",
    lift: "+18% reply rate",
  },
];

/* ------------------------------------------------------------ the funnel */

export type FunnelStage = {
  key: string;
  label: string;
  /** Count at this stage over the trailing 30 days. */
  value: number;
  /** What the platform does here. */
  does: string;
  /** Which platform surface owns it. */
  owner: string;
  href: string;
};

/**
 * The marketing-to-sales funnel, as the console reports it. Values are the
 * dashboard's own trailing-30-day figures, so the conversion rates a reader
 * derives from them are the ones the product would show.
 */
export const FUNNEL: FunnelStage[] = [
  {
    key: "reach",
    label: "Reached",
    value: 682000,
    does: "Ads, campaigns and cadences go out across WhatsApp, RCS, email and voice — every send cleared by the policy gate first.",
    owner: "Campaigns",
    href: "/platform/campaigns",
  },
  {
    key: "leads",
    label: "Leads captured",
    value: 28420,
    does: "Replies, form fills, DMs and calls all resolve to one profile, so the same person never enters twice.",
    owner: "Capture",
    href: "/use-cases",
  },
  {
    key: "mql",
    label: "Marketing qualified",
    value: 12840,
    does: "Behavioural scoring runs on every signal — budget field, pricing visit, reply speed — and the score is traceable to the rule that set it.",
    owner: "Workflows",
    href: "/platform/workflows",
  },
  {
    key: "sql",
    label: "Sales qualified",
    value: 4820,
    does: "A bot flow asks team size, use case and timeline, then routing assigns by territory, language and load with an SLA clock attached.",
    owner: "Journeys",
    href: "/platform/journeys",
  },
  {
    key: "customers",
    label: "Closed",
    value: 1842,
    does: "The deal is tied back to the campaign and the ad that started it, so marketing spend is measured in revenue rather than clicks.",
    owner: "AI insights",
    href: "/platform/ai",
  },
];

export const FUNNEL_HEADLINE = [
  { label: "Cost per qualified lead", value: "−34%" },
  { label: "Median first response", value: "2.2s" },
  { label: "MQL → SQL", value: "37.5%" },
  { label: "Attributed pipeline", value: "₹2.89 Cr" },
];
