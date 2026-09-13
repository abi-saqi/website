"use client";

import * as React from "react";

/**
 * The saqi.ai loaders — the mark in motion.
 *
 * Built from the locked Orbit mark rather than from a generic spinner, and
 * governed by the brand's own motion rules:
 *
 *   - The node never orbits. Only the arc rotates; the green centre pulses or
 *     fades. Never spin the whole logo as one unit.
 *   - Easing is cubic-bezier(.5,.1,.4,.9) at 24px and above, and linear below
 *     20px — at that size eased rotation reads as stutter.
 *   - 1.0-1.6s per loop.
 *   - Stroke compensates as the mark shrinks (12 at 48px, 14 at 24px, 16-17 at
 *     14px), the same optical rule as the static mark. Never scale one file.
 *   - Below 20px the node is dropped entirely: the arc alone.
 *
 * Keyframes live in the shared token stylesheet so the console uses the same
 * six loaders.
 */

/**
 * Reduced motion, without pulling framer-motion into the shared package, and
 * without the global `prefers-reduced-motion` CSS override — that one freezes
 * an animation at its first frame, which for a spinner means a stuck arc. The
 * loaders opt out in JS instead and render their resolved static state.
 */
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useReducedMotion() {
  // useSyncExternalStore rather than an effect that calls setState: matchMedia
  // is an external store, and reading it in an effect both triggers a
  // cascading render and renders one frame of motion before it corrects.
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

const join = (...c: (string | undefined | false)[]) => c.filter(Boolean).join(" ");

const ARC = "M50 8a42 42 0 1 1-29.7 12.3";
const EASE_ARC = "cubic-bezier(.5,.1,.4,.9)";

/** Stroke weight for a given rendered size, per the brand's compensation table. */
function strokeFor(size: number) {
  if (size <= 15) return 17;
  if (size < 20) return 16;
  if (size < 32) return 14;
  return 12;
}

type Tone = "ink" | "reversed" | "current";

const TONES: Record<Tone, { arc: string; node: string }> = {
  ink: { arc: "#201E1D", node: "#14A05B" },
  reversed: { arc: "#FFFFFF", node: "#3ECB85" },
  /** Inherits from the button or row it sits in — used on a green fill. */
  current: { arc: "currentColor", node: "currentColor" },
};

/**
 * 6a · Arc sweep — the primary spinner.
 * 6d · Inline — the same component below 20px, where the node is dropped and
 *      the easing goes linear.
 */
export function Loader({
  size = 24,
  tone = "ink",
  label = "Loading",
  className,
}: {
  size?: number;
  tone?: Tone;
  /** Announced to assistive tech. Say what is loading where you can. */
  label?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const small = size < 20;
  const { arc, node } = TONES[tone];
  const duration = small ? "1s" : "1.15s";

  return (
    <span role="status" aria-live="polite" className={join("inline-flex", className)}>
      <span className="sr-only">{label}</span>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden>
        <g
          style={
            reduced
              ? undefined
              : {
                  transformOrigin: "50px 50px",
                  animation: `sq-spin ${duration} ${small ? "linear" : EASE_ARC} infinite`,
                }
          }
        >
          <path d={ARC} stroke={arc} strokeWidth={strokeFor(size)} strokeLinecap="round" />
        </g>
        {/* Below 20px the node is dropped — the arc alone. */}
        {!small && (
          <circle
            cx="50"
            cy="50"
            r="14"
            fill={node}
            style={
              reduced
                ? undefined
                : {
                    transformOrigin: "50px 50px",
                    animation: `sq-pulse ${duration} ease-in-out infinite`,
                  }
            }
          />
        )}
      </svg>
    </span>
  );
}

/**
 * 6b · Trace — the arc draws itself around a full track.
 *
 * For anything over three seconds, where the track makes an indeterminate wait
 * feel bounded. Two clocks on purpose: the group turns slowly while the dash
 * traces on a faster one.
 */
export function LoaderTrace({
  size = 48,
  tone = "ink",
  label = "Working",
  className,
}: {
  size?: number;
  tone?: Tone;
  label?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const { arc, node } = TONES[tone];

  return (
    <span role="status" aria-live="polite" className={join("inline-flex", className)}>
      <span className="sr-only">{label}</span>
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle cx="50" cy="50" r="42" stroke="var(--border)" strokeWidth="12" />
        <g
          style={
            reduced
              ? undefined
              : { transformOrigin: "50px 50px", animation: "sq-spin 2.4s linear infinite" }
          }
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke={arc}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="88 176"
            style={reduced ? undefined : { animation: "sq-trace 1.5s ease-in-out infinite" }}
          />
        </g>
        <circle
          cx="50"
          cy="50"
          r="12"
          fill={node}
          style={reduced ? undefined : { animation: "sq-fade 1.5s ease-in-out infinite" }}
        />
      </svg>
    </span>
  );
}

/**
 * 6f · The top rule — a green bar running across the head of the shell.
 *
 * Used where the page frame has already painted and a full-screen blocker
 * would be wrong.
 */
export function LoaderRule({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span
      role="status"
      aria-live="polite"
      className={join("block h-[2px] w-full overflow-hidden bg-raised", className)}
    >
      <span className="sr-only">Loading</span>
      <span
        aria-hidden
        className="block h-full w-1/3 bg-primary"
        style={
          reduced
            ? { width: "100%", opacity: 0.5 }
            : { animation: `sq-bar 1.4s ${EASE_ARC} infinite` }
        }
      />
    </span>
  );
}

/**
 * The brand's "under 150ms of expected wait, show nothing" rule.
 *
 * A spinner that appears and vanishes inside a couple of frames reads as a
 * glitch, not as feedback — so this holds back the loader until the wait has
 * actually proved itself slow.
 */
export function useDelayedPending(pending: boolean, delayMs = 150) {
  const [elapsed, setElapsed] = React.useState(false);

  // Reset during render when the wait ends, not from inside the effect —
  // setting state synchronously in an effect triggers a cascading render, and
  // this is the documented way to adjust state when an input changes.
  const [prev, setPrev] = React.useState(pending);
  if (pending !== prev) {
    setPrev(pending);
    if (!pending) setElapsed(false);
  }

  React.useEffect(() => {
    if (!pending) return;
    const t = setTimeout(() => setElapsed(true), delayMs);
    return () => clearTimeout(t);
  }, [pending, delayMs]);

  return pending && elapsed;
}
