import { Bot, GitBranch, Megaphone, Workflow, type LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  name: string;
  icon: LucideIcon;
  /** One line, buyer-facing. Says who it is for and what it does. */
  summary: string;
};

export type NavColumn = {
  heading: string;
  items: NavItem[];
  /** Optional link at the foot of the column. */
  more?: { href: string; label: string };
};

/**
 * Product IA. Single source of truth for the navbar panel, the mobile menu,
 * and the footer, so the three never drift. Add a page here, not in a
 * component.
 *
 * Two columns, because the site now answers two different questions. "By team"
 * is who it is for; "By surface" is what you would actually be working in. A
 * buyer arrives with one of those questions, rarely both.
 */
export const NAV_COLUMNS: NavColumn[] = [
  {
    heading: "By team",
    items: [
      {
        href: "/products/sales",
        name: "Sales",
        icon: Workflow,
        summary: "Pipeline, deal automation, and routing for the revenue team.",
      },
      {
        href: "/products/marketing",
        name: "Marketing",
        icon: Megaphone,
        summary: "Campaigns, nudges, bots, and ad audiences on one profile.",
      },
    ],
  },
  {
    heading: "By surface",
    items: [
      {
        href: "/platform/journeys",
        name: "Journeys",
        icon: GitBranch,
        summary: "Branch on what the customer actually did.",
      },
      {
        href: "/platform/workflows",
        name: "Workflows & routing",
        icon: Workflow,
        summary: "Score the lead, assign the owner, start the clock.",
      },
      {
        href: "/platform/campaigns",
        name: "Campaigns & cadences",
        icon: Megaphone,
        summary: "Reach, nurture, and the approved templates behind both.",
      },
      {
        href: "/platform/ai",
        name: "AI insight",
        icon: Bot,
        summary: "Findings that change what runs next.",
      },
    ],
    more: { href: "/platform", label: "See the whole loop" },
  },
];

/** Kept for anything that wants a flat list of every product page. */
export const PRODUCTS: NavItem[] = NAV_COLUMNS.flatMap((c) => c.items);

/** Flat links that sit beside the Products menu. */
export const NAV_LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/developers", label: "Developers" },
];
