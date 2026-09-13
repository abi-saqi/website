"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY, JOURNEY_EDGES, JOURNEY_PALETTE } from "@/lib/platform";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/* Layout maths. One coordinate space for the SVG and the HTML overlay, so the
   edges land on the nodes instead of near them. */
const NODE_W = 208;
const NODE_H = 62;
const ROW_H = 118;
const COL_DX = 128;
const VB_W = 560;

/** Row index per node, collapsing the two branch nodes onto one row. */
const ROW: Record<string, number> = {};
JOURNEY.forEach((n, i) => {
  ROW[n.id] = i;
});
// The Yes/No pair sits side by side, so the second shares the first's row and
// everything after it shifts up one.
ROW.n6 = ROW.n5!;
for (const id of ["n7", "n8", "n9"]) ROW[id] = ROW[id]! - 1;

// Height comes from the rows actually used, not from the node count — the
// collapsed branch means there is one fewer row than there are nodes, and
// assuming otherwise left an empty row of canvas at the bottom.
const ROWS = Math.max(...Object.values(ROW)) + 1;
const VB_H = ROWS * ROW_H + 24;

const cx = (col: number) => VB_W / 2 + col * COL_DX;
const cy = (id: string) => 24 + ROW[id]! * ROW_H + NODE_H / 2;

function edgePath(a: string, b: string) {
  const A = JOURNEY.find((n) => n.id === a)!;
  const B = JOURNEY.find((n) => n.id === b)!;
  const x1 = cx(A.col);
  const y1 = cy(a) + NODE_H / 2;
  const x2 = cx(B.col);
  const y2 = cy(b) - NODE_H / 2;
  const m = (y1 + y2) / 2;
  return `M${x1},${y1} C${x1},${m} ${x2},${m} ${x2},${y2}`;
}

/**
 * The journey builder, as a readable static canvas.
 *
 * This is the console's shipped "Trial → Activation" journey, not a diagram
 * drawn for the website — same nine nodes, same branch, same rejoin. Selecting
 * a node swaps the explanation beside it, which is how a reader gets from
 * "boxes and arrows" to "here is what this step decides".
 */
export function JourneyCanvas() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState("n4");
  const node = JOURNEY.find((n) => n.id === active)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[13rem_minmax(0,1fr)_18rem]">
      {/* Palette — the real node types, so the canvas reads as editable. */}
      <aside className="hidden rounded-r border border-border bg-elevated p-3 lg:block">
        {JOURNEY_PALETTE.map((g) => (
          <div key={g.group} className="mb-4 last:mb-0">
            <p className="px-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-fg-dim">
              {g.group}
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {g.items.map((it) => (
                <li
                  key={it.name}
                  className="flex items-center gap-2 rounded-r-sm border border-border bg-surface px-2.5 py-2 text-xs text-fg-muted"
                >
                  <it.icon className="h-3.5 w-3.5 shrink-0" />
                  {it.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 border-t border-border pt-3 text-[11px] leading-5 text-fg-dim">
          Channels come from your connected accounts — WhatsApp, RCS, email, voice and bot flows.
        </p>
      </aside>

      {/* Canvas */}
      <div className="relative overflow-hidden rounded-r border border-border bg-elevated">
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.5] [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <div className="relative mx-auto" style={{ maxWidth: VB_W, aspectRatio: `${VB_W}/${VB_H}` }}>
          <svg
            aria-hidden
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            className="absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <marker id="jc-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                <polygon points="0 0, 7 3, 0 6" fill="var(--border-strong)" />
              </marker>
            </defs>
            {JOURNEY_EDGES.map(([a, b, label]) => {
              const lit = a === active || b === active;
              return (
                <g key={`${a}-${b}`}>
                  <path
                    d={edgePath(a, b)}
                    stroke={lit ? "var(--primary)" : "var(--border-strong)"}
                    strokeWidth={lit ? 2 : 1.25}
                    markerEnd="url(#jc-arrow)"
                  />
                  {label && (
                    <>
                      <rect
                        x={(cx(JOURNEY.find((n) => n.id === a)!.col) +
                          cx(JOURNEY.find((n) => n.id === b)!.col)) /
                          2 -
                          16}
                        y={(cy(a) + NODE_H / 2 + cy(b) - NODE_H / 2) / 2 - 9}
                        width="32"
                        height="18"
                        rx="9"
                        fill="var(--surface)"
                        stroke="var(--border)"
                      />
                      <text
                        x={(cx(JOURNEY.find((n) => n.id === a)!.col) +
                          cx(JOURNEY.find((n) => n.id === b)!.col)) /
                          2}
                        y={(cy(a) + NODE_H / 2 + cy(b) - NODE_H / 2) / 2 + 4}
                        textAnchor="middle"
                        className="fill-[var(--fg-dim)] text-[10px]"
                      >
                        {label}
                      </text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>

          {JOURNEY.map((n, i) => {
            const on = n.id === active;
            return (
              <motion.button
                key={n.id}
                type="button"
                onClick={() => setActive(n.id)}
                onFocus={() => setActive(n.id)}
                aria-pressed={on}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }}
                className={cn(
                  "focus-ring absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-r-sm border px-3 text-left transition-colors",
                  on
                    ? "z-10 border-primary bg-surface shadow-lg"
                    : "border-border bg-surface hover:border-border-strong"
                )}
                style={{
                  left: `${(cx(n.col) / VB_W) * 100}%`,
                  top: `${(cy(n.id) / VB_H) * 100}%`,
                  width: `${(NODE_W / VB_W) * 100}%`,
                  height: `${(NODE_H / VB_H) * 100}%`,
                }}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-r-sm",
                    on ? "bg-primary-soft text-primary" : "bg-raised text-fg-muted"
                  )}
                >
                  <n.icon className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-[12px] font-semibold leading-tight text-fg">
                    {n.title}
                  </span>
                  {n.sub && (
                    <span className="font-mono-tabular block truncate text-[10px] leading-tight text-fg-dim">
                      {n.sub}
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Inspector */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-r border border-border bg-surface p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            Step {JOURNEY.findIndex((n) => n.id === active) + 1} of {JOURNEY.length}
          </p>
          <h3 className="mt-2 text-base font-semibold text-fg">{node.title}</h3>
          {node.sub && (
            <p className="font-mono-tabular mt-1 text-[11px] text-fg-dim">{node.sub}</p>
          )}
          <p className="mt-3 text-sm leading-6 text-fg-muted">{node.note}</p>

          <ul className="mt-5 flex flex-col gap-1.5 border-t border-border pt-4">
            {JOURNEY.map((n, i) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => setActive(n.id)}
                  className={cn(
                    "focus-ring flex w-full items-center gap-2 rounded-r-sm px-2 py-1.5 text-left text-[11px] transition-colors",
                    n.id === active ? "bg-raised text-fg" : "text-fg-dim hover:text-fg-muted"
                  )}
                >
                  <span className="font-mono-tabular w-4 shrink-0 text-right">{i + 1}</span>
                  <span className="truncate">{n.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
