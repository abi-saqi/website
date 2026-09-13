"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { RAILS, type RailStage } from "@/lib/journey-rail";
import { cn } from "@/lib/utils";

/**
 * The journey rail.
 *
 * This replaces a plain scroll-percentage line. A percentage tells a reader how
 * much page is left, which nobody asked for; this tells them where they are in
 * the funnel — reach, capture, qualify, assign, close — and fills the
 * connection between stages as they travel it. For a marketer, that is the
 * product's whole argument rendered as the page's own chrome.
 *
 * Nodes are pinned to real sections, measured from the DOM, so "reached" means
 * the reader is genuinely at the part of the page that explains that stage. If
 * a section named in the rail is not on the page, that node is dropped rather
 * than left pointing at nothing.
 */
export function JourneyRail() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 280, damping: 40, restDelta: 0.001 });

  const stages = RAILS[pathname];
  const [points, setPoints] = useState<{ stage: RailStage; pct: number }[]>([]);
  const [reachedCount, setReachedCount] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  /** Measure where each stage's section sits, as a share of total scroll. */
  const measure = useCallback(() => {
    if (!stages) {
      setPoints([]);
      return;
    }
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const next: { stage: RailStage; pct: number }[] = [];
    for (const stage of stages) {
      const el = document.getElementById(stage.id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      next.push({ stage, pct: Math.min(1, Math.max(0, top / max)) });
    }
    setPoints(next);

    // Seed the reached count too. `scrollY` only emits on change, so on a
    // fresh load at the top nothing fired and the first node stayed unlit.
    const p = window.scrollY / max;
    setReachedCount(next.filter((pt) => p >= pt.pct - 0.02).length);
  }, [stages]);

  useEffect(() => {
    // Measured on the next frame rather than synchronously here: the effect
    // runs before fonts and the hero image have settled, so an immediate read
    // pins the nodes to positions that are about to move. It also keeps the
    // setState out of the effect body, where it would cascade a render.
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, pathname]);

  // How many stages the reader has passed. Derived from scroll rather than
  // from an observer per section, so the count can never disagree with the
  // fill that is drawn from the same value.
  useMotionValueEvent(scrollY, "change", (y) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const p = y / max;
    let n = 0;
    for (const pt of points) if (p >= pt.pct - 0.02) n++;
    setReachedCount(n);
  });

  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }

  const hasStages = points.length > 1;

  return (
    <div ref={railRef} className="fixed inset-x-0 top-0 z-[60]">
      {/* The connection. Always present, on every page. */}
      <div className="relative h-[2px] w-full bg-border/60">
        <motion.div
          style={{ scaleX: fill }}
          className="h-full w-full origin-left bg-primary"
        />

        {/* Stage nodes, only where the page has a journey to show. Hidden below
            `md`: at phone width five nodes and their labels cannot be hit
            accurately, and the fill alone still communicates progress. */}
        {hasStages && (
          <ul className="pointer-events-none absolute inset-x-0 top-0 hidden md:block">
            {points.map((pt, i) => {
              const reached = i < reachedCount;
              const current = i === reachedCount - 1;
              const Icon = pt.stage.icon;
              return (
                <li
                  key={pt.stage.id}
                  className="pointer-events-auto absolute top-0 -translate-x-1/2"
                  style={{ left: `${pt.pct * 100}%` }}
                >
                  <button
                    type="button"
                    onClick={() => jump(pt.stage.id)}
                    onMouseEnter={() => setHover(i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                    aria-current={current ? "step" : undefined}
                    className="focus-ring group flex translate-y-[-3px] items-center justify-center rounded-full p-1"
                  >
                    <span className="sr-only">
                      Jump to {pt.stage.label}
                      {reached ? " (reached)" : ""}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "block h-2 w-2 rounded-full border transition-all duration-300",
                        reached
                          ? "border-primary bg-primary"
                          : "border-border-strong bg-background",
                        current && "scale-150",
                        "group-hover:scale-150"
                      )}
                    />
                  </button>

                  {/* Label appears on hover/focus only, so five permanent
                      labels do not sit across the top of every page. Dropped
                      clear of the navbar rather than sitting at top-4, where
                      it covered the logo. */}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-18 w-44 -translate-x-1/2 rounded-r border border-border bg-surface px-3 py-2 text-left shadow-lg transition-all duration-200",
                      hover === i
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    )}
                  >
                    <span className="flex items-center gap-1.5 text-[11px] font-semibold text-fg">
                      <Icon className="h-3 w-3 shrink-0 text-primary" />
                      {pt.stage.label}
                    </span>
                    <span className="mt-1 block text-[10px] leading-4 text-fg-muted">
                      {pt.stage.detail}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
