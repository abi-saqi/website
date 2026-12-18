import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Saqi.ai mark: three concentric orbits, each carrying two comet arcs that
 * travel counter-clockwise — every channel moving around one customer.
 * Arcs are generated as tapered shapes (thick head → hair-thin tail) so the
 * mark stays crisp at any size; colour runs head → tail along each comet.
 */

type Comet = { head: number; tail: number; kind: "light" | "deep" };
type Ring = { r: number; w: number; comets: Comet[] };

// Angles in degrees, SVG convention (0° = 3 o'clock, clockwise positive).
const RINGS: Ring[] = [
  {
    r: 42,
    w: 5.8,
    comets: [
      { head: -76, tail: 52, kind: "light" },
      { head: 104, tail: 204, kind: "deep" },
    ],
  },
  {
    r: 32,
    w: 5.4,
    comets: [
      { head: -108, tail: 26, kind: "light" },
      { head: 72, tail: 200, kind: "deep" },
    ],
  },
  {
    r: 22,
    w: 5.0,
    comets: [
      { head: -128, tail: -8, kind: "light" },
      { head: 52, tail: 158, kind: "deep" },
    ],
  },
];

const C = 50;
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (r: number, a: number) => [C + r * Math.cos(rad(a)), C + r * Math.sin(rad(a))] as const;
const f = (n: number) => Math.round(n * 100) / 100;

function cometPath(r: number, w: number, head: number, tail: number) {
  const steps = 36;
  const outer: string[] = [];
  const inner: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = head + (tail - head) * t;
    const hw = (w / 2) * (1 - t * 0.8);
    const [ox, oy] = pt(r + hw, a);
    const [ix, iy] = pt(r - hw, a);
    outer.push(`${f(ox)},${f(oy)}`);
    inner.unshift(`${f(ix)},${f(iy)}`);
  }
  return `M${outer.join(" L")} L${inner.join(" L")} Z`;
}

const GEOMETRY = RINGS.map((ring) => ({
  ...ring,
  comets: ring.comets.map((c) => {
    const [hx, hy] = pt(ring.r, c.head);
    const [tx, ty] = pt(ring.r, c.tail);
    // Lead dot sits just ahead of the head, in the direction of travel.
    const [dx, dy] = pt(ring.r, c.head - (ring.w * 2.2 * 180) / (Math.PI * ring.r));
    return {
      ...c,
      d: cometPath(ring.r, ring.w, c.head, c.tail),
      hx: f(hx),
      hy: f(hy),
      tx: f(tx),
      ty: f(ty),
      dx: f(dx),
      dy: f(dy),
    };
  }),
}));

export function LogoMark({
  className,
  title,
  animate = "idle",
}: {
  className?: string;
  title?: string;
  /** idle: slow orbit; spin: loader speed; none: static. */
  animate?: "idle" | "spin" | "none";
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn(
        "size-8 shrink-0 overflow-visible",
        animate !== "none" && `saqi-mark saqi-mark--${animate}`,
        className,
      )}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      <defs>
        {GEOMETRY.flatMap((ring, ri) =>
          ring.comets.map((c, ci) => (
            <linearGradient
              key={`${ri}-${ci}`}
              id={`${uid}-g${ri}${ci}`}
              gradientUnits="userSpaceOnUse"
              x1={c.hx}
              y1={c.hy}
              x2={c.tx}
              y2={c.ty}
            >
              {c.kind === "light" ? (
                <>
                  <stop offset="0" stopColor="#34d399" />
                  <stop offset="0.55" stopColor="#10b981" />
                  <stop offset="1" stopColor="#059669" stopOpacity="0.12" />
                </>
              ) : (
                <>
                  <stop offset="0" stopColor="#059669" />
                  <stop offset="0.5" stopColor="#047857" />
                  <stop offset="1" stopColor="#064e3b" stopOpacity="0.35" />
                </>
              )}
            </linearGradient>
          )),
        )}
      </defs>
      {GEOMETRY.map((ring, ri) => (
        <g key={ri} className={`saqi-ring saqi-ring-${ri}`}>
          {ring.comets.map((c, ci) => (
            <g key={ci}>
              <path d={c.d} fill={`url(#${uid}-g${ri}${ci})`} />
              <circle
                cx={c.hx}
                cy={c.hy}
                r={ring.w / 2}
                fill={c.kind === "light" ? "#34d399" : "#059669"}
              />
              <circle
                cx={c.dx}
                cy={c.dy}
                r={ring.w * 0.48}
                fill={c.kind === "light" ? "#6ee7b7" : "#10b981"}
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("group/logo inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("size-9", markClassName)} />
      <span className="font-display text-[20px] font-bold leading-none tracking-[-0.03em] text-fg">
        saqi<span className="text-primary">.ai</span>
      </span>
    </span>
  );
}

/** Full-size animated mark used for page and route loading states. */
export function LogoLoader({
  className,
  label = "Loading",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <span role="status" aria-live="polite" className={cn("inline-flex", className)}>
      <LogoMark animate="spin" className="size-full" />
      <span className="sr-only">{label}</span>
    </span>
  );
}
