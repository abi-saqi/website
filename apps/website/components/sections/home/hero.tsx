"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, MapPin, Clock3, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLeadModal } from "@/components/providers/lead-modal-provider";
import { ConsoleMock } from "@/components/mocks/console-mock";
import { ChannelIcon } from "@/components/brand/channel-icon";
import type { ChannelKey } from "@/lib/content";

const words = ["journey", "channel", "conversation", "team"];

const events: { ch: ChannelKey; title: string; body: string }[] = [
  { ch: "whatsapp", title: "New qualified lead", body: "Arjun M. · Score 86 · routed to Priya" },
  { ch: "voice", title: "Voice AI booked a demo", body: "Thu 4:00 PM · Enterprise plan" },
  { ch: "instagram", title: "Cart recovered", body: "₹12,480 · via DM journey" },
  { ch: "email", title: "Renewal signed", body: "Northwind Retail · ₹48.2 L ARR" },
  { ch: "rcs", title: "Campaign live", body: "Festive Offer · 239K delivered" },
];

export function Hero() {
  const { openDemo } = useLeadModal();
  const reduce = useReducedMotion();
  const [w, setW] = useState(0);
  const [ev, setEv] = useState(0);
  const area = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduce) return;
    const a = setInterval(() => setW((i) => (i + 1) % words.length), 2400);
    const b = setInterval(() => setEv((i) => (i + 1) % events.length), 3000);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, [reduce]);

  // Subtle parallax tilt of the product shot following the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch" || !area.current) return;
    const r = area.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const event = events[ev]!;

  return (
    <section
      ref={area}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative overflow-hidden pb-20 pt-32 sm:pt-40"
    >
      {/* Backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-80" />
        <div className="absolute left-1/2 top-[-10%] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--hero-glow),transparent)]" />
        <div className="absolute -left-40 top-40 size-[420px] rounded-full bg-e300/20 blur-3xl animate-float dark:bg-e700/15" />
        <div className="absolute -right-40 top-10 size-[380px] rounded-full bg-teal/15 blur-3xl animate-float [animation-delay:-3s]" />
      </div>

      <div className="container-page">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Badge className="gap-2 py-1.5 pl-1.5 pr-3.5">
              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                New
              </span>
              Saqi Copilot — agentic AI across every channel
              <Sparkles aria-hidden />
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 text-balance text-[2.6rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-fg sm:text-6xl lg:text-[4.6rem]"
          >
            One Engagement OS
            <br /> for every customer
            <br />
            <span className="relative inline-grid overflow-hidden pb-[0.08em] align-bottom">
              {/* Invisible copies reserve the width/height of the longest word. */}
              {words.map((wd) => (
                <span key={wd} aria-hidden className="invisible col-start-1 row-start-1">
                  {wd}
                </span>
              ))}
              <AnimatePresence initial={false}>
                <motion.span
                  key={words[w]}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-105%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="text-gradient col-start-1 row-start-1"
                >
                  {words[w]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted sm:text-xl"
          >
            Acquire, understand and convert customers with AI agents that reason, act and hand off —
            across WhatsApp, RCS, voice, email and web, on one governed customer profile.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button size="lg" onClick={openDemo} className="group">
              Book a demo{" "}
              <ArrowRight
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Button>
            <Button size="lg" variant="secondary" href="/platform">
              <PlayCircle aria-hidden /> Explore the platform
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.35 }}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-fg-muted"
          >
            {[
              { i: ShieldCheck, t: "DPDP-ready by design" },
              { i: MapPin, t: "India data residency" },
              { i: Clock3, t: "Live in days, not quarters" },
            ].map(({ i: I, t }) => (
              <li key={t} className="flex items-center gap-1.5">
                <I className="size-4 text-primary" aria-hidden /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-16 max-w-6xl [perspective:1600px]"
        >
          <motion.div
            style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
            className="relative [transform-style:preserve-3d]"
          >
            <div
              aria-hidden
              className="absolute -inset-x-10 -bottom-10 top-10 -z-10 rounded-[40px] bg-gradient-to-b from-e400/25 via-e500/10 to-transparent blur-2xl"
            />
            <ConsoleMock />

            {/* Live notification toasts */}
            <div
              className="absolute -left-4 bottom-20 hidden w-72 lg:block xl:-left-12"
              aria-live="off"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={ev}
                  initial={{ opacity: 0, x: -24, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="glass flex items-start gap-3 rounded-2xl border border-border p-3.5 shadow-pop"
                  style={{ transform: "translateZ(60px)" }}
                >
                  <ChannelIcon channel={event.ch} className="size-9 rounded-xl" />
                  <div className="min-w-0 text-left">
                    <p className="text-sm font-semibold text-fg">{event.title}</p>
                    <p className="truncate text-xs text-fg-muted">{event.body}</p>
                  </div>
                  <span className="ml-auto mt-1 size-2 shrink-0 rounded-full bg-e500">
                    <span className="block size-2 animate-pulse-ring rounded-full bg-e500" />
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="glass absolute -right-4 top-36 hidden w-64 rounded-2xl border border-border p-4 shadow-pop lg:block xl:-right-12">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                <Sparkles className="size-3.5" aria-hidden /> AI agent · resolving
              </p>
              <div className="mt-3 space-y-2">
                {[
                  "Understood intent: pricing",
                  "Checked CRM · existing account",
                  "Booked demo · Thu 4 PM",
                ].map((s, i) => (
                  <motion.p
                    key={s}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2 + i * 0.6 }}
                    className="flex items-center gap-2 text-left text-xs text-fg"
                  >
                    <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">
                      ✓
                    </span>
                    {s}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
