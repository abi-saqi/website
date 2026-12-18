import type { LucideIcon } from "lucide-react";
import {
  Megaphone,
  QrCode,
  Database,
  Users,
  GitBranch,
  Send,
  Bot,
  Mic,
  MessagesSquare,
  Kanban,
  BarChart3,
  BrainCircuit,
  ShieldCheck,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Car,
  Building2,
  GraduationCap,
} from "lucide-react";

export type MockKind =
  | "acquisition"
  | "capture"
  | "cdp"
  | "audience"
  | "journey"
  | "campaigns"
  | "bot"
  | "voice"
  | "inbox"
  | "pipeline"
  | "analytics"
  | "ai-studio"
  | "governance";

export type PillarKey = "acquire" | "customers" | "engage" | "ai" | "sales" | "intelligence";

export const pillars: { key: PillarKey; label: string; summary: string }[] = [
  {
    key: "acquire",
    label: "Acquire",
    summary: "Paid media, social and every capture point, tied to revenue.",
  },
  {
    key: "customers",
    label: "Customer data",
    summary: "One resolved profile for every customer, in real time.",
  },
  { key: "engage", label: "Engage", summary: "Journeys and campaigns across twelve channels." },
  {
    key: "ai",
    label: "AI agents",
    summary: "Chat and voice agents that reason, act and hand off.",
  },
  {
    key: "sales",
    label: "Sales & ops",
    summary: "Scoring, routing and pipeline without the spreadsheets.",
  },
  {
    key: "intelligence",
    label: "Intelligence",
    summary: "Analytics, AI Studio and governance built in.",
  },
];

export type Feature = { title: string; body: string };
export type Metric = { value: string; label: string };

export type Module = {
  slug: string;
  name: string;
  pillar: PillarKey;
  icon: LucideIcon;
  short: string;
  headline: string;
  description: string;
  mock: MockKind;
  features: Feature[];
  metrics: Metric[];
  related: string[];
};

export const modules: Module[] = [
  {
    slug: "acquisition-studio",
    name: "Acquisition Studio",
    pillar: "acquire",
    icon: Megaphone,
    short: "Ads, social and lead capture connected to revenue",
    headline: "Every rupee of media spend, traced to revenue",
    description:
      "Run Google, Meta and LinkedIn campaigns, schedule social posts and sync instant-form and Click-to-WhatsApp leads — with CRM-grade attribution that tells you which spend actually closes.",
    mock: "acquisition",
    features: [
      {
        title: "Cross-network campaigns",
        body: "Plan and monitor Google Ads, Meta Ads and LinkedIn side by side with blended CPL and ROAS.",
      },
      {
        title: "Click-to-WhatsApp ads",
        body: "Send ad clicks straight into a qualifying bot conversation instead of a form that leaks.",
      },
      {
        title: "Instant-form sync",
        body: "Meta and LinkedIn lead forms land in the pipeline in seconds, de-duplicated and scored.",
      },
      {
        title: "Social calendar",
        body: "Schedule posts across brands with approval workflows for regulated content.",
      },
      {
        title: "Closed-loop attribution",
        body: "First-touch, last-touch and multi-touch models fed by won deals, not just clicks.",
      },
      {
        title: "AI creative assist",
        body: "Generate ad copy variants on-brand and in-language, then test them against each other.",
      },
    ],
    metrics: [
      { value: "3", label: "ad networks in one view" },
      { value: "< 60s", label: "lead form to pipeline" },
      { value: "ROAS", label: "attributed to won revenue" },
    ],
    related: ["web-capture", "audience-builder", "analytics"],
  },
  {
    slug: "web-capture",
    name: "Web Capture",
    pillar: "acquire",
    icon: QrCode,
    short: "Chat widgets, forms and offline QR capture",
    headline: "Capture every lead, online and off",
    description:
      "A brandable chat widget, a no-code form builder and QR capture for events and stores. Every lead lands in the pipeline with its source, consent and context attached.",
    mock: "capture",
    features: [
      {
        title: "Chat widget builder",
        body: "Match your brand, pick a greeting and route visitors to the right bot — one script tag to install.",
      },
      {
        title: "Form builder",
        body: "Progressive, multi-step forms with validation, hidden UTM fields and consent capture.",
      },
      {
        title: "QR & offline capture",
        body: "Event booths, showrooms and print — every QR scan opens a tracked conversation.",
      },
      {
        title: "Source tracking",
        body: "UTMs, referrer and landing page are stored on the profile from the first touch.",
      },
      {
        title: "Consent by default",
        body: "Purpose-specific consent is recorded with every capture for DPDP-ready audits.",
      },
      {
        title: "Instant routing",
        body: "Qualified leads are assigned to the right owner the moment they submit.",
      },
    ],
    metrics: [
      { value: "1 line", label: "of code to install" },
      { value: "100%", label: "of captures carry consent" },
      { value: "0", label: "leads lost to inboxes" },
    ],
    related: ["acquisition-studio", "bot-studio", "pipeline"],
  },
  {
    slug: "customer-data-platform",
    name: "Customer Data Platform",
    pillar: "customers",
    icon: Database,
    short: "Identity resolution and unified profiles",
    headline: "One customer. One profile. Every source.",
    description:
      "Stream events from web, apps, commerce, payments and CRM. Saqi resolves identities across email, phone and device into a single, real-time profile every team works from.",
    mock: "cdp",
    features: [
      {
        title: "Identity resolution",
        body: "Deterministic and probabilistic matching across email, phone, device and CRM IDs.",
      },
      {
        title: "Real-time event stream",
        body: "Page views, orders, bot completions and calls arrive on the profile as they happen.",
      },
      {
        title: "SDKs & connectors",
        body: "Web, iOS and Android SDKs plus Shopify, Stripe, HubSpot and more out of the box.",
      },
      {
        title: "Computed traits",
        body: "Lead score, health score, predicted LTV and churn risk — recalculated continuously.",
      },
      {
        title: "Flexible schema",
        body: "Add custom attributes and events without a migration or an engineering ticket.",
      },
      {
        title: "Privacy controls",
        body: "Field-level masking, retention policies and right-to-erasure built into the data layer.",
      },
    ],
    metrics: [
      { value: "Real-time", label: "profile updates" },
      { value: "250+", label: "attributes per profile" },
      { value: "Web · iOS · Android", label: "first-party SDKs" },
    ],
    related: ["audience-builder", "journeys", "analytics"],
  },
  {
    slug: "audience-builder",
    name: "Audience Builder",
    pillar: "customers",
    icon: Users,
    short: "Live segments from any attribute or behaviour",
    headline: "Segments that stay true, second by second",
    description:
      "Build audiences from profile traits, events and AI scores with a visual builder. Segments update live and sync to journeys, campaigns and ad networks.",
    mock: "audience",
    features: [
      {
        title: "Visual segment builder",
        body: "AND/OR groups over traits, events, frequency and recency — no SQL required.",
      },
      {
        title: "Live audience size",
        body: "See reach update as you build, with channel reachability per segment.",
      },
      {
        title: "Predictive segments",
        body: "Target likely churners or high-LTV prospects using built-in models.",
      },
      {
        title: "Ad audience sync",
        body: "Push segments to Meta and Google as custom audiences and keep them in sync.",
      },
      {
        title: "Suppression lists",
        body: "Respect DND, consent and frequency caps globally before any send.",
      },
      {
        title: "Reusable building blocks",
        body: "Save conditions once and reuse them across teams and brands.",
      },
    ],
    metrics: [
      { value: "Live", label: "segment membership" },
      { value: "Meta · Google", label: "audience sync" },
      { value: "Global", label: "suppression & DND" },
    ],
    related: ["customer-data-platform", "campaigns", "journeys"],
  },
  {
    slug: "journeys",
    name: "Journeys",
    pillar: "engage",
    icon: GitBranch,
    short: "Visual multi-channel orchestration",
    headline: "Orchestrate the whole lifecycle on one canvas",
    description:
      "Drag triggers, waits, conditions, channels, bot flows and CRM actions onto a canvas. Journeys react to what each customer does and pick the next best channel automatically.",
    mock: "journey",
    features: [
      {
        title: "Drag-and-drop canvas",
        body: "Triggers, waits, branches, channels and actions — versioned, testable and reviewable.",
      },
      {
        title: "Every channel in one flow",
        body: "WhatsApp, RCS, SMS, email, voice calls, push and bot flows in a single journey.",
      },
      {
        title: "Behavioural branching",
        body: "Branch on opens, replies, clicks, purchases or any event in the profile.",
      },
      {
        title: "AI next-best-channel",
        body: "Let Saqi choose the channel and send time each customer is most likely to answer.",
      },
      {
        title: "Goals & exits",
        body: "Define conversion goals and exit customers the moment they convert.",
      },
      {
        title: "Approvals & versions",
        body: "Draft, compare, approve and publish with a full change history.",
      },
    ],
    metrics: [
      { value: "7", label: "channels in one canvas" },
      { value: "Versioned", label: "drafts & approvals" },
      { value: "Per-step", label: "performance analytics" },
    ],
    related: ["campaigns", "bot-studio", "voice-ai"],
  },
  {
    slug: "campaigns",
    name: "Campaigns",
    pillar: "engage",
    icon: Send,
    short: "Broadcasts, templates, cadences and surveys",
    headline: "Campaigns that reach people, not spam folders",
    description:
      "Launch WhatsApp, RCS, SMS (DLT), email, voice and push campaigns from approved templates, with throttling, quiet hours and revenue attribution on every send.",
    mock: "campaigns",
    features: [
      {
        title: "Template library",
        body: "WhatsApp, RCS and DLT templates managed with multilingual variants and approval status.",
      },
      {
        title: "Smart delivery",
        body: "Throttling, quiet hours, frequency caps and fallback channels on failure.",
      },
      {
        title: "A/B and multivariate",
        body: "Test content, channel and timing — winners roll out automatically.",
      },
      {
        title: "Sales cadences",
        body: "Multi-step outreach sequences for SDRs that pause the moment a prospect replies.",
      },
      {
        title: "Surveys & NPS",
        body: "In-channel CSAT and NPS that write straight back to the customer profile.",
      },
      {
        title: "Revenue per campaign",
        body: "Delivered, read, clicked — and the revenue each campaign actually drove.",
      },
    ],
    metrics: [
      { value: "6", label: "outbound channels" },
      { value: "DLT", label: "compliant SMS" },
      { value: "₹", label: "revenue per send" },
    ],
    related: ["journeys", "audience-builder", "analytics"],
  },
  {
    slug: "bot-studio",
    name: "Bot Studio",
    pillar: "ai",
    icon: Bot,
    short: "Agentic chat across every messaging channel",
    headline: "AI agents that qualify, answer and act",
    description:
      "Design agents for WhatsApp, web, Instagram, Messenger, Telegram and in-app. They search your knowledge, call your APIs, qualify leads and hand off to humans with full context.",
    mock: "bot",
    features: [
      {
        title: "Visual flow builder",
        body: "Combine deterministic steps with LLM reasoning where it helps — and guardrails where it matters.",
      },
      {
        title: "Knowledge search",
        body: "Ground answers in your docs, FAQs and catalogues with source citations.",
      },
      {
        title: "Tools & actions",
        body: "Check inventory, book appointments, create tickets and update CRM from the conversation.",
      },
      {
        title: "Multilingual & Hinglish",
        body: "Understand and reply in English, Hindi, Hinglish and regional languages.",
      },
      {
        title: "Human handoff",
        body: "Escalate on intent, sentiment or value, with the summary already written for the agent.",
      },
      {
        title: "Live preview",
        body: "Test every change on a real channel preview before it goes live.",
      },
    ],
    metrics: [
      { value: "7", label: "messaging channels" },
      { value: "24/7", label: "qualification & support" },
      { value: "Context", label: "carried into handoff" },
    ],
    related: ["voice-ai", "ai-studio", "conversations"],
  },
  {
    slug: "voice-ai",
    name: "Voice AI",
    pillar: "ai",
    icon: Mic,
    short: "Inbound, outbound and campaign voice agents",
    headline: "Voice agents that sound human and close loops",
    description:
      "Natural, low-latency voice agents for sales, support, appointments and collections — with call summaries, sentiment and CRM actions written automatically after every call.",
    mock: "voice",
    features: [
      {
        title: "Inbound & outbound",
        body: "Answer support lines, call back leads and run voice campaigns at scale.",
      },
      {
        title: "Bilingual by design",
        body: "Agents switch between Hindi and English mid-call, the way customers actually speak.",
      },
      {
        title: "Call summaries",
        body: "Every call is transcribed, summarised and tagged with intent, topic and next step.",
      },
      {
        title: "Speech analytics",
        body: "Sentiment, talk-ratio and objection tracking across every conversation.",
      },
      {
        title: "Warm transfer",
        body: "Hand live calls to a human with the transcript and summary on their screen.",
      },
      {
        title: "Telephony choice",
        body: "Bring your own carrier — Exotel, Twilio, Knowlarity and more.",
      },
    ],
    metrics: [
      { value: "Hi + En", label: "code-switching agents" },
      { value: "Auto", label: "summaries & CRM updates" },
      { value: "BYO", label: "telephony provider" },
    ],
    related: ["bot-studio", "conversations", "journeys"],
  },
  {
    slug: "conversations",
    name: "Conversations",
    pillar: "ai",
    icon: MessagesSquare,
    short: "Unified live inbox for every channel",
    headline: "One inbox for every conversation, with AI at your side",
    description:
      "WhatsApp, email, Instagram, voice, SMS and web chat in one shared inbox — with SLAs, assignment rules, AI-drafted replies and the full customer profile beside every thread.",
    mock: "inbox",
    features: [
      {
        title: "Omnichannel inbox",
        body: "Every channel, one thread per customer, with history that never gets lost between tools.",
      },
      {
        title: "SLA tracking",
        body: "First-response and resolution timers with breach alerts and escalation rules.",
      },
      {
        title: "Smart assignment",
        body: "Round-robin, skills, language and load-based routing with concurrency limits.",
      },
      {
        title: "AI reply assist",
        body: "Suggested replies, tone rewrite and translation, grounded in the conversation.",
      },
      {
        title: "Profile sidebar",
        body: "Orders, deals, journeys and lifetime value next to every message.",
      },
      { title: "Supervisor view", body: "Live queues, agent status and CSAT for team managers." },
    ],
    metrics: [
      { value: "6", label: "channels, one thread" },
      { value: "SLA", label: "timers & escalation" },
      { value: "AI", label: "drafted replies" },
    ],
    related: ["bot-studio", "voice-ai", "pipeline"],
  },
  {
    slug: "pipeline",
    name: "Pipeline & Routing",
    pillar: "sales",
    icon: Kanban,
    short: "Qualification rules, lead routing, tasks and workflows",
    headline: "From hand-raise to closed-won, without a single lost lead",
    description:
      "Score leads with rules and AI, route them to the right owner instantly and manage deals on a visual pipeline — with tasks and workflows that keep every opportunity moving.",
    mock: "pipeline",
    features: [
      {
        title: "Qualification rules",
        body: "Combine BANT-style rules with AI intent scoring to define MQL and SQL precisely.",
      },
      {
        title: "Lead routing",
        body: "Territory, round-robin, account-based and capacity-aware assignment in real time.",
      },
      {
        title: "Visual pipeline",
        body: "Drag deals across stages, with weighted value, stage age and risk flags.",
      },
      {
        title: "Tasks & reminders",
        body: "Follow-ups created automatically from calls, chats and journey steps.",
      },
      {
        title: "No-code workflows",
        body: "If-this-then-that automation across CRM, channels and internal tools.",
      },
      {
        title: "Two-way CRM sync",
        body: "Keep Salesforce, HubSpot or Zoho CRM in sync — or use Saqi as your CRM.",
      },
    ],
    metrics: [
      { value: "Instant", label: "lead assignment" },
      { value: "Weighted", label: "pipeline forecasting" },
      { value: "2-way", label: "CRM sync" },
    ],
    related: ["conversations", "web-capture", "analytics"],
  },
  {
    slug: "analytics",
    name: "Analytics & Reports",
    pillar: "intelligence",
    icon: BarChart3,
    short: "Executive analytics across revenue and engagement",
    headline: "The numbers your board asks for, already built",
    description:
      "MRR, ARR, NRR, CAC and payback alongside campaign, journey, bot and voice performance — with cohort retention, attribution and scheduled reports for every stakeholder.",
    mock: "analytics",
    features: [
      {
        title: "Executive dashboards",
        body: "Revenue, retention and acquisition efficiency in one board-ready view.",
      },
      {
        title: "Channel attribution",
        body: "See which channels and campaigns drive revenue, not just engagement.",
      },
      {
        title: "Cohort retention",
        body: "Track how each acquisition cohort retains and expands over time.",
      },
      {
        title: "Funnel analytics",
        body: "Visitor to lead to MQL to SQL to customer, with drop-off by source.",
      },
      {
        title: "Scheduled reports",
        body: "Send PDF and CSV reports to inboxes and Slack on any schedule.",
      },
      {
        title: "Ask Copilot",
        body: "Ask questions in plain language and get charts and answers back.",
      },
    ],
    metrics: [
      { value: "MRR · NRR · CAC", label: "out of the box" },
      { value: "Cohorts", label: "& attribution models" },
      { value: "Natural", label: "language questions" },
    ],
    related: ["ai-studio", "campaigns", "pipeline"],
  },
  {
    slug: "ai-studio",
    name: "AI Studio",
    pillar: "intelligence",
    icon: BrainCircuit,
    short: "Prompts, knowledge, intents, sandbox and evals",
    headline: "Ship AI you can measure, test and trust",
    description:
      "Choose your model, manage prompts with versions, curate knowledge bases and intent libraries, and run evaluations for tone, accuracy and hallucination before anything reaches a customer.",
    mock: "ai-studio",
    features: [
      {
        title: "Model choice",
        body: "Use leading frontier models or Saqi's own — switch per agent without rebuilding.",
      },
      {
        title: "Prompt versioning",
        body: "Edit, diff and roll back prompts with every change attributed and reviewable.",
      },
      {
        title: "Knowledge bases",
        body: "Sync docs, FAQs, catalogues and transcripts with automatic refresh.",
      },
      {
        title: "Intent library",
        body: "Shared intents like pricing, demo request or refund, reused across agents.",
      },
      {
        title: "Sandbox testing",
        body: "Chat with any agent version before publishing, with traces of every step.",
      },
      {
        title: "Continuous evals",
        body: "Tone, intent accuracy, handover precision and hallucination rate, tracked over time.",
      },
    ],
    metrics: [
      { value: "Multi-model", label: "per-agent choice" },
      { value: "Versioned", label: "prompts & rollbacks" },
      { value: "Evals", label: "before every release" },
    ],
    related: ["bot-studio", "voice-ai", "governance"],
  },
  {
    slug: "governance",
    name: "Governance & Security",
    pillar: "intelligence",
    icon: ShieldCheck,
    short: "Consent, approvals, AI guardrails and audit",
    headline: "Enterprise control without slowing anyone down",
    description:
      "DPDP-ready consent and DND, approval workflows for budgets, templates and exports, AI guardrails, granular roles and an immutable audit trail — with India data residency.",
    mock: "governance",
    features: [
      {
        title: "Consent & DND",
        body: "Purpose-level consent, DND registry checks and preference centres across channels.",
      },
      {
        title: "Approval workflows",
        body: "Route ad budgets, templates and data exports to the right approver by risk.",
      },
      {
        title: "AI guardrails",
        body: "Topic, tone and PII policies enforced on every AI response, with violations logged.",
      },
      {
        title: "Roles & access",
        body: "Eight built-in roles plus custom roles, SSO and SCIM provisioning.",
      },
      {
        title: "Audit trail",
        body: "Every change, export and login recorded and exportable as audit evidence.",
      },
      {
        title: "Data residency",
        body: "Host workspace data in India (Mumbai) with region-pinned processing.",
      },
    ],
    metrics: [
      { value: "DPDP", label: "-ready consent" },
      { value: "8", label: "built-in roles + custom" },
      { value: "Mumbai", label: "data residency" },
    ],
    related: ["ai-studio", "customer-data-platform", "conversations"],
  },
];

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug);

export type Industry = {
  slug: string;
  name: string;
  icon: LucideIcon;
  who: string;
  headline: string;
  description: string;
  useCases: Feature[];
  journey: string[];
  modules: string[];
};

export const industries: Industry[] = [
  {
    slug: "bfsi",
    name: "BFSI",
    icon: Landmark,
    who: "Banks, NBFCs, insurers and wealth platforms",
    headline: "Compliance-ready engagement for regulated finance",
    description:
      "Automate KYC nudges, lending journeys, renewals and collections across WhatsApp and voice — with consent, approvals and audit trails your compliance team will sign off on.",
    useCases: [
      {
        title: "Digital lending journeys",
        body: "Pre-qualify applicants on WhatsApp, collect documents and hand qualified cases to RMs.",
      },
      {
        title: "KYC & re-KYC nudges",
        body: "Multi-channel reminders that stop the moment the customer completes verification.",
      },
      {
        title: "Collections with empathy",
        body: "Voice AI and WhatsApp reminders with payment links, tuned by risk segment.",
      },
      {
        title: "Policy renewals",
        body: "Renewal journeys that pick the right channel and time for each policyholder.",
      },
    ],
    journey: [
      "Click-to-WhatsApp ad",
      "Eligibility bot",
      "Document upload",
      "RM callback",
      "Disbursal",
    ],
    modules: ["bot-studio", "voice-ai", "governance", "journeys"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    who: "Hospitals, diagnostics and pharma",
    headline: "Patient engagement from first query to follow-up",
    description:
      "Book appointments, triage symptoms, share reports and run post-care follow-ups across voice and chat — with sensitive data masked and access tightly controlled.",
    useCases: [
      {
        title: "Appointment booking",
        body: "Book, reschedule and remind across WhatsApp, voice and web, synced with your HIS.",
      },
      {
        title: "Symptom triage",
        body: "Route patients to the right department or escalate urgent cases to a human.",
      },
      {
        title: "Reports & results",
        body: "Deliver lab reports securely with consent and identity verification.",
      },
      {
        title: "Post-care follow-ups",
        body: "Medication reminders, feedback and re-visit journeys after discharge.",
      },
    ],
    journey: ["Website chat", "Triage bot", "Slot booking", "Reminder", "Follow-up survey"],
    modules: ["bot-studio", "voice-ai", "journeys", "governance"],
  },
  {
    slug: "retail",
    name: "Retail & D2C",
    icon: ShoppingBag,
    who: "D2C brands, retailers and marketplaces",
    headline: "Conversational commerce that grows repeat revenue",
    description:
      "Product discovery, cart recovery, order tracking and loyalty journeys across WhatsApp, RCS and web — connected to Shopify and your payments stack.",
    useCases: [
      {
        title: "Cart & browse recovery",
        body: "Recover abandoned carts on WhatsApp with dynamic product cards and pay links.",
      },
      {
        title: "Guided discovery",
        body: "Bots that recommend products from your live catalogue and inventory.",
      },
      {
        title: "Order updates & WISMO",
        body: "Proactive shipping updates that cut 'where is my order' tickets.",
      },
      {
        title: "Loyalty & reorder",
        body: "Predict replenishment and trigger reorder nudges at the right moment.",
      },
    ],
    journey: ["Instagram ad", "Discovery bot", "Cart", "WhatsApp recovery", "Reorder"],
    modules: ["campaigns", "journeys", "bot-studio", "customer-data-platform"],
  },
  {
    slug: "automotive",
    name: "Automotive",
    icon: Car,
    who: "OEMs, dealer groups and mobility",
    headline: "Turn high-intent buyers into test drives",
    description:
      "Capture, qualify and route buyers from ads and showrooms to the right dealer, then keep owners engaged with service reminders and upgrade offers.",
    useCases: [
      {
        title: "Test-drive booking",
        body: "Qualify model, budget and location, then book a slot at the nearest dealer.",
      },
      {
        title: "Dealer routing",
        body: "Assign leads by pincode and dealer capacity with SLA tracking.",
      },
      {
        title: "Service reminders",
        body: "Voice and WhatsApp reminders tied to vehicle age and service history.",
      },
      {
        title: "Exchange & upgrade",
        body: "Identify upgrade-ready owners and run trade-in journeys.",
      },
    ],
    journey: ["Meta lead form", "Qualifier bot", "Dealer assignment", "Test drive", "Booking"],
    modules: ["acquisition-studio", "pipeline", "voice-ai", "journeys"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: Building2,
    who: "Developers, brokers and proptech",
    headline: "From enquiry to site visit, automatically",
    description:
      "Qualify site-visit leads in minutes, share brochures and walkthroughs, and nurture buyers with multilingual campaigns that convert intent into walk-ins.",
    useCases: [
      {
        title: "Instant lead qualification",
        body: "Budget, configuration and timeline captured by bot within minutes of the enquiry.",
      },
      {
        title: "Site-visit scheduling",
        body: "Book visits, send directions and remind buyers the day before.",
      },
      {
        title: "Collateral on demand",
        body: "Brochures, floor plans and videos shared in-chat and tracked.",
      },
      {
        title: "Channel partner leads",
        body: "Route and de-duplicate broker-sourced leads with attribution.",
      },
    ],
    journey: ["Portal enquiry", "Qualifier bot", "Brochure", "Site visit", "Booking"],
    modules: ["web-capture", "bot-studio", "pipeline", "campaigns"],
  },
  {
    slug: "education",
    name: "Education",
    icon: GraduationCap,
    who: "Universities, edtech and test prep",
    headline: "Admissions journeys that never sleep",
    description:
      "Counsel prospective students 24/7, run application and fee journeys, and re-engage learners — in the language each family prefers.",
    useCases: [
      {
        title: "Counselling at scale",
        body: "Answer programme, fee and eligibility questions instantly, any hour.",
      },
      {
        title: "Application journeys",
        body: "Nudge applicants through each step with document and fee reminders.",
      },
      {
        title: "Counsellor routing",
        body: "Route hot leads to counsellors by programme, language and region.",
      },
      {
        title: "Learner re-engagement",
        body: "Win back inactive learners with personalised course nudges.",
      },
    ],
    journey: ["Search ad", "Counsellor bot", "Application", "Fee reminder", "Enrolment"],
    modules: ["bot-studio", "journeys", "pipeline", "voice-ai"],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);

export type ChannelKey =
  | "whatsapp"
  | "rcs"
  | "voice"
  | "sms"
  | "email"
  | "instagram"
  | "messenger"
  | "web"
  | "push"
  | "telegram"
  | "ios"
  | "android";

export const channels: { key: ChannelKey; name: string }[] = [
  { key: "whatsapp", name: "WhatsApp" },
  { key: "rcs", name: "RCS" },
  { key: "voice", name: "Voice" },
  { key: "sms", name: "SMS (DLT)" },
  { key: "email", name: "Email" },
  { key: "instagram", name: "Instagram" },
  { key: "messenger", name: "Messenger" },
  { key: "web", name: "Web chat" },
  { key: "push", name: "Push" },
  { key: "telegram", name: "Telegram" },
  { key: "ios", name: "iOS" },
  { key: "android", name: "Android" },
];

export type IntegrationCategory =
  | "Messaging"
  | "SMS & Voice"
  | "Email"
  | "CRM"
  | "Ads & Social"
  | "Commerce & Payments"
  | "Data & Analytics"
  | "AI & Cloud";

export const integrationCategories: IntegrationCategory[] = [
  "Messaging",
  "SMS & Voice",
  "Email",
  "CRM",
  "Ads & Social",
  "Commerce & Payments",
  "Data & Analytics",
  "AI & Cloud",
];

export const integrations: {
  name: string;
  category: IntegrationCategory;
  body: string;
  color: string;
}[] = [
  {
    name: "WhatsApp Cloud API",
    category: "Messaging",
    body: "Official WhatsApp Business messaging",
    color: "#25D366",
  },
  {
    name: "Google RCS",
    category: "Messaging",
    body: "Rich, verified business messaging",
    color: "#4285F4",
  },
  {
    name: "Gupshup",
    category: "Messaging",
    body: "Conversational messaging BSP",
    color: "#E65100",
  },
  { name: "Karix", category: "Messaging", body: "WhatsApp and SMS for India", color: "#1E88E5" },
  { name: "Telegram", category: "Messaging", body: "Bots and channels", color: "#229ED9" },
  {
    name: "MSG91",
    category: "SMS & Voice",
    body: "Bulk SMS and OTP, DLT compliant",
    color: "#1A73E8",
  },
  { name: "Kaleyra", category: "SMS & Voice", body: "Enterprise communications", color: "#5E35B1" },
  { name: "Exotel", category: "SMS & Voice", body: "Cloud telephony and IVR", color: "#0097A7" },
  {
    name: "Knowlarity",
    category: "SMS & Voice",
    body: "Virtual numbers and IVR",
    color: "#D81B60",
  },
  {
    name: "Twilio",
    category: "SMS & Voice",
    body: "Programmable SMS, voice and RCS",
    color: "#F22F46",
  },
  { name: "SendGrid", category: "Email", body: "Email API and marketing", color: "#1A82E2" },
  {
    name: "Netcore",
    category: "Email",
    body: "Marketing and transactional email",
    color: "#00A79D",
  },
  { name: "Amazon SES", category: "Email", body: "High-volume email delivery", color: "#FF9900" },
  {
    name: "Salesforce",
    category: "CRM",
    body: "Accounts, opportunities and contacts",
    color: "#00A1E0",
  },
  { name: "HubSpot", category: "CRM", body: "Two-way CRM sync", color: "#FF7A59" },
  { name: "Zoho CRM", category: "CRM", body: "CRM and Desk sync", color: "#E42527" },
  { name: "Freshworks", category: "CRM", body: "Freshsales and Freshdesk", color: "#25C16F" },
  { name: "LeadSquared", category: "CRM", body: "Lead and sales execution sync", color: "#1565C0" },
  {
    name: "Meta Ads",
    category: "Ads & Social",
    body: "Lead forms, CTWA and audiences",
    color: "#0866FF",
  },
  {
    name: "Google Ads",
    category: "Ads & Social",
    body: "Campaigns, conversions, audiences",
    color: "#34A853",
  },
  {
    name: "LinkedIn Ads",
    category: "Ads & Social",
    body: "Lead Gen Forms and ABM",
    color: "#0A66C2",
  },
  {
    name: "Instagram",
    category: "Ads & Social",
    body: "DMs, comments and story replies",
    color: "#E1306C",
  },
  {
    name: "Shopify",
    category: "Commerce & Payments",
    body: "Orders, carts and catalogue",
    color: "#5E8E3E",
  },
  {
    name: "WooCommerce",
    category: "Commerce & Payments",
    body: "Store events and orders",
    color: "#7F54B3",
  },
  {
    name: "Razorpay",
    category: "Commerce & Payments",
    body: "Payment links and status",
    color: "#0C6CF2",
  },
  {
    name: "Stripe",
    category: "Commerce & Payments",
    body: "Payments and subscriptions",
    color: "#635BFF",
  },
  {
    name: "Google Analytics",
    category: "Data & Analytics",
    body: "Web analytics events",
    color: "#F9AB00",
  },
  { name: "Segment", category: "Data & Analytics", body: "Customer data events", color: "#52BD94" },
  {
    name: "Snowflake",
    category: "Data & Analytics",
    body: "Warehouse sync, both ways",
    color: "#29B5E8",
  },
  {
    name: "BigQuery",
    category: "Data & Analytics",
    body: "Warehouse export and reverse-ETL",
    color: "#4285F4",
  },
  {
    name: "Google Sheets",
    category: "Data & Analytics",
    body: "Read and write rows from flows",
    color: "#0F9D58",
  },
  { name: "OpenAI", category: "AI & Cloud", body: "Frontier language models", color: "#10A37F" },
  { name: "Anthropic", category: "AI & Cloud", body: "Claude models for agents", color: "#D97757" },
  { name: "Google Gemini", category: "AI & Cloud", body: "Multimodal models", color: "#8E75B2" },
  { name: "AWS", category: "AI & Cloud", body: "S3, Lambda and Bedrock", color: "#FF9900" },
  {
    name: "Webhooks & API",
    category: "AI & Cloud",
    body: "REST API and signed webhooks",
    color: "#059669",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is Saqi.ai?",
    a: "Saqi.ai is an engagement operating system for enterprise growth teams. It brings acquisition, a customer data platform, journeys and campaigns, AI chat and voice agents, a shared inbox, pipeline and analytics into one platform — so marketing, sales and support work from the same customer profile.",
  },
  {
    q: "How is Saqi different from a chatbot or a marketing automation tool?",
    a: "Chatbots answer questions and automation tools send messages. Saqi connects both to the outcome: a lead is captured, resolved into a profile, qualified by an AI agent, routed to an owner, nurtured through a journey and tracked to revenue — all in one system with one data model.",
  },
  {
    q: "Which channels does Saqi support?",
    a: "WhatsApp, Google RCS, voice, SMS (DLT compliant), email, Instagram, Messenger, Telegram, web chat, push notifications and in-app on iOS and Android — all in the same journeys, inbox and analytics.",
  },
  {
    q: "Can Saqi work with our existing CRM and data stack?",
    a: "Yes. Saqi offers two-way sync with Salesforce, HubSpot, Zoho CRM, Freshworks and LeadSquared, connectors for commerce, payments and warehouses, plus a REST API and signed webhooks. You can also use Saqi's built-in pipeline as your CRM.",
  },
  {
    q: "How do you keep AI agents safe and on-brand?",
    a: "Every agent runs inside guardrails for topics, tone and PII. Prompts are versioned and reviewed, answers are grounded in your approved knowledge, and evaluations for accuracy and hallucination run before each release. Agents hand off to humans on intent, sentiment or value.",
  },
  {
    q: "Is Saqi compliant with India's DPDP Act and DLT rules?",
    a: "Saqi is built for it: purpose-level consent capture, DND checks, preference centres, data-export approvals and audit trails are part of the platform, SMS runs through DLT-registered templates, and workspace data can be hosted in India.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most teams launch their first channel and AI agent within days. Enterprise rollouts with CRM integration, data migration and governance setup are typically planned in phases with a dedicated solutions team.",
  },
  {
    q: "How is Saqi priced?",
    a: "Plans are based on the modules you use, monthly active profiles and conversation volume. Channel costs from providers such as Meta are passed through at cost. Talk to our team for a quote tailored to your volumes.",
  },
];
