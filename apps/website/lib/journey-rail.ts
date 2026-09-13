import {
  Radio,
  Inbox,
  Gauge,
  UserCheck,
  IndianRupee,
  type LucideIcon,
} from "lucide-react";

export type RailStage = {
  /** The section this stage corresponds to, measured live on the page. */
  id: string;
  label: string;
  /** What the platform has done by the time the reader reaches here. */
  detail: string;
  icon: LucideIcon;
};

/**
 * The stages the top rail tracks, per page.
 *
 * The rail is not a scroll percentage dressed up — each node is pinned to a
 * real section, so "you are here" means the reader has actually arrived at the
 * part of the page that explains that stage of the funnel. Pages not listed
 * here fall back to a plain fill, because inventing stages for, say, the
 * developer docs would be decoration.
 */
export const RAILS: Record<string, RailStage[]> = {
  // Anchors are chosen for where they actually sit in the scroll, not just for
  // the neatest label. Home has three pinned scrollytelling sections in its
  // middle, so anchoring to `capture`/`insights`/`trust` put four of the five
  // nodes into the last fifth of the rail — accurate, but it read as broken.
  "/": [
    {
      id: "top",
      label: "Reach",
      detail: "Ads, campaigns and cadences go out across every channel",
      icon: Radio,
    },
    {
      id: "omnichannel",
      label: "Capture",
      detail: "Eight channels resolve to one customer profile",
      icon: Inbox,
    },
    {
      id: "engage",
      label: "Qualify",
      detail: "Scored and routed while the conversation is still open",
      icon: Gauge,
    },
    {
      id: "insights",
      label: "Measure",
      detail: "Sentiment and funnel health, live rather than in tomorrow's report",
      icon: UserCheck,
    },
    {
      id: "demo",
      label: "Close",
      detail: "Revenue attributed back to the campaign that started it",
      icon: IndianRupee,
    },
  ],
  "/platform": [
    { id: "top", label: "Reach", detail: "Campaigns and cadences", icon: Radio },
    { id: "funnel", label: "Funnel", detail: "682K reached, 1,842 closed", icon: Inbox },
    { id: "surfaces", label: "Surfaces", detail: "Four surfaces, one loop", icon: Gauge },
    { id: "one-lead", label: "One lead", detail: "The loop, end to end", icon: UserCheck },
    { id: "demo", label: "Close", detail: "Book the walkthrough", icon: IndianRupee },
  ],
};
