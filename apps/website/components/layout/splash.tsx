import { LogoMark } from "@/components/brand/logo";

/**
 * First-paint brand loader. Pure CSS: it fades itself out after a short beat
 * and never blocks input, so it cannot hold the page hostage if JS is slow.
 */
export function Splash() {
  return (
    <div
      aria-hidden
      className="saqi-splash pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-5">
        <LogoMark animate="spin" className="size-20" />
        <span className="font-display text-xl font-bold tracking-[-0.03em] text-fg">
          saqi<span className="text-primary">.ai</span>
        </span>
      </div>
    </div>
  );
}
