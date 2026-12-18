import { ArrowRight, Users, MessagesSquare, ShieldCheck, Headset } from "lucide-react";
import { DemoButton } from "@/components/ui/demo-button";
import { Reveal } from "@/components/ui/reveal";
import { LogoMark } from "@/components/brand/logo";

export function Cta({
  title = "Launch your first AI-powered journey in days, not quarters",
  body = "See how Saqi automates customer journeys, lifts conversion and lowers the cost to serve — on your channels, with your data.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-e700 via-e800 to-[#022018] px-6 py-16 text-center text-white shadow-pop sm:px-12 sm:py-20">
            <div aria-hidden className="absolute inset-0 bg-grid opacity-20 mask-radial" />
            <div
              aria-hidden
              className="absolute -left-20 -top-20 size-80 rounded-full bg-e400/30 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-24 -right-10 size-80 rounded-full bg-teal/30 blur-3xl"
            />
            <LogoMark className="relative mx-auto size-16" />
            <h2 className="relative mx-auto mt-6 max-w-3xl text-balance text-3xl font-bold leading-tight sm:text-5xl">
              {title}
            </h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-lg text-e100/85">{body}</p>
            <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <DemoButton variant="inverse" size="lg" className="group">
                Book a demo{" "}
                <ArrowRight
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </DemoButton>
              <DemoButton intent="sales" variant="inverse-outline" size="lg">
                Talk to an expert
              </DemoButton>
            </div>
            <ul className="relative mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 text-sm text-e100/90 sm:grid-cols-4">
              {[
                { i: MessagesSquare, t: "12 channels" },
                { i: Users, t: "One customer profile" },
                { i: ShieldCheck, t: "Enterprise security" },
                { i: Headset, t: "24/7 support" },
              ].map(({ i: I, t }) => (
                <li key={t} className="flex items-center justify-center gap-2">
                  <I className="size-4 text-e300" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
