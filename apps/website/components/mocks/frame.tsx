import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** App-window chrome around a product mock. Decorative: exposed as one image. */
export function AppFrame({
  children,
  label,
  url = "app.saqi.ai",
  className,
  bodyClassName,
}: {
  children: ReactNode;
  label: string;
  url?: string;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-surface shadow-pop ring-1 ring-black/[0.02] select-none",
        className,
      )}
    >
      <div
        className="flex items-center gap-3 border-b border-border bg-elevated px-4 py-2.5"
        aria-hidden
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md border border-border bg-surface px-3 text-[10px] text-fg-dim">
          {url}
        </div>
        <div className="w-10" />
      </div>
      <div aria-hidden className={cn("text-fg", bodyClassName)}>
        {children}
      </div>
    </div>
  );
}

export function Pill({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: "green" | "amber" | "rose" | "slate" | "blue";
}) {
  const tones = {
    green: "bg-e100 text-e800 dark:bg-e900/60 dark:text-e300",
    amber: "bg-[#fef3c7] text-[#92400e] dark:bg-[#451a03] dark:text-[#fcd34d]",
    rose: "bg-[#ffe4e6] text-[#9f1239] dark:bg-[#4c0519] dark:text-[#fda4af]",
    slate: "bg-raised text-fg-muted",
    blue: "bg-[#dbeafe] text-[#1e40af] dark:bg-[#172554] dark:text-[#93c5fd]",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Kpi({
  label,
  value,
  delta,
  sub,
}: {
  label: string;
  value: string;
  delta?: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-3">
      <p className="text-[9.5px] font-semibold uppercase tracking-wider text-fg-dim">{label}</p>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="font-display text-lg font-bold leading-none tabular">{value}</span>
        {delta && (
          <span className="rounded-full bg-e100 px-1.5 py-px text-[9px] font-semibold text-e700 dark:bg-e900/60 dark:text-e300">
            {delta}
          </span>
        )}
      </div>
      {sub && <p className="mt-1 text-[10px] text-fg-muted">{sub}</p>}
    </div>
  );
}

export function Card({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-xl border border-border bg-surface p-3.5", className)}>
      {title && (
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[11.5px] font-semibold">{title}</p>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

/** Smooth area chart from a list of values (0..max). */
export function AreaChart({
  data,
  target,
  max,
  className,
  labels,
}: {
  data: number[];
  target?: number[];
  max: number;
  className?: string;
  labels?: string[];
}) {
  const gid = useId();
  const w = 300;
  const h = 110;
  const pts = (arr: number[]) =>
    arr.map((v, i) => [(i / (arr.length - 1)) * w, h - (v / max) * h] as const);
  const path = (arr: number[]) => {
    const p = pts(arr);
    return p.reduce((acc, [x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = p[i - 1]!;
      const cx = (px + x) / 2;
      return `${acc} C${cx},${py} ${cx},${y} ${x},${y}`;
    }, "");
  };
  const line = path(data);
  return (
    <div className={className}>
      <svg
        viewBox={`0 0 ${w} ${h + 2}`}
        className="h-full w-full overflow-visible"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--e500)" stopOpacity="0.32" />
            <stop offset="100%" stopColor="var(--e500)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line
            key={g}
            x1="0"
            x2={w}
            y1={h * g}
            y2={h * g}
            stroke="var(--border)"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${gid})`} />
        {target && (
          <path
            d={path(target)}
            fill="none"
            stroke="var(--fg-dim)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        )}
        <path
          d={line}
          fill="none"
          stroke="var(--e500)"
          strokeWidth="2.2"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
      </svg>
      {labels && (
        <div className="mt-1.5 flex justify-between text-[9px] text-fg-dim">
          {labels.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Avatar({ name, className }: { name: string; className?: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
  const hues = [
    "bg-e600",
    "bg-[#0ea5e9]",
    "bg-[#8b5cf6]",
    "bg-[#f59e0b]",
    "bg-[#ec4899]",
    "bg-teal",
  ];
  const hue = hues[name.length % hues.length];
  return (
    <span
      className={cn(
        "inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white",
        hue,
        className,
      )}
    >
      {initials}
    </span>
  );
}
