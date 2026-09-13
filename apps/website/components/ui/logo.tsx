import { cn } from "@/lib/utils";

/**
 * The saqi.ai identity — "Orbit".
 *
 * An open ink arc around a solid green node: the arc is the customer journey,
 * the node is the moment a signal becomes a named opportunity.
 *
 * Geometry is transcribed from the brand guidelines and must not be re-drawn:
 * arc radius 42 on a 100 grid, stroke 12, round caps, a 40° opening at the
 * upper right; node radius 14, dead centre. Nothing else is added.
 *
 * Misuse the guidelines call out explicitly, so none of it appears here: no
 * gradients, no thinned stroke or shrunken node, no rotation of the arc, no
 * re-tracked logotype, no grey mark, no tinted node, no italics.
 */

const ARC = "M50 8a42 42 0 1 1-29.7 12.3";

export type MarkTone =
  /** Ink arc, Signal Green node. The default, on a light ground. */
  | "ink"
  /** White arc, #3ECB85 node. On a dark band — the base green is too dark there. */
  | "reversed"
  /** White arc, white node. On a Signal Green fill. */
  | "on-green"
  /** Single colour throughout, for print and partner walls. */
  | "mono";

const TONES: Record<MarkTone, { arc: string; node: string }> = {
  ink: { arc: "#201E1D", node: "#14A05B" },
  reversed: { arc: "#FFFFFF", node: "#3ECB85" },
  "on-green": { arc: "#FFFFFF", node: "#FFFFFF" },
  mono: { arc: "currentColor", node: "currentColor" },
};

/**
 * The mark alone — app bars, icons, avatars, favicons.
 *
 * `size` is honoured rather than decorative: the guidelines require the stroke
 * to thicken as the mark shrinks, so a 48px file scaled down to 16px is wrong.
 * Below 24px this switches to the heavier cut (stroke 13, node 15) that the
 * brand publishes for small sizes.
 */
export function Mark({
  size = 24,
  tone = "ink",
  className,
}: {
  size?: number;
  tone?: MarkTone;
  className?: string;
}) {
  const small = size < 24;
  const { arc, node } = TONES[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="saqi.ai"
      className={className}
    >
      <path
        d={ARC}
        stroke={arc}
        strokeWidth={small ? 13 : 12}
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r={small ? 15 : 14} fill={node} />
    </svg>
  );
}

/**
 * The primary horizontal lockup — "use this 90% of the time".
 *
 * The logotype is Archivo 600 at -0.05em, with `.ai` dropped to 400 and a
 * lighter ink. Tracking is part of the mark: do not adjust it per placement.
 */
export function Logo({
  size = 28,
  tone = "ink",
  className,
}: {
  size?: number;
  tone?: MarkTone;
  className?: string;
}) {
  return (
    <span className={cn("flex items-center", className)} style={{ gap: size * 0.31 }}>
      <Mark size={size} tone={tone} />
      <span
        aria-hidden
        className="font-semibold leading-none"
        style={{ fontSize: size * 0.86, letterSpacing: "-0.05em" }}
      >
        saqi<span className="font-normal opacity-45">.ai</span>
      </span>
    </span>
  );
}

/** Stacked lockup — narrow slots only. */
export function LogoStacked({
  size = 36,
  tone = "ink",
  className,
}: {
  size?: number;
  tone?: MarkTone;
  className?: string;
}) {
  return (
    <span className={cn("flex flex-col items-start gap-2.5", className)}>
      <Mark size={size} tone={tone} />
      <span
        aria-hidden
        className="font-semibold leading-none"
        style={{ fontSize: size * 0.67, letterSpacing: "-0.05em" }}
      >
        saqi<span className="font-normal opacity-45">.ai</span>
      </span>
    </span>
  );
}
