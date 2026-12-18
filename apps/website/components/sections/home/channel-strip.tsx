import { Marquee } from "@/components/ui/marquee";
import { ChannelIcon } from "@/components/brand/channel-icon";
import { channels } from "@/lib/content";

export function ChannelStrip() {
  return (
    <section
      aria-labelledby="channels-heading"
      className="border-y border-border bg-elevated/60 py-10"
    >
      <div className="container-page">
        <p
          id="channels-heading"
          className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-fg-dim"
        >
          Twelve channels · one customer profile · one inbox
        </p>
      </div>
      <Marquee className="mt-6">
        {channels.map((c) => (
          <span
            key={c.key}
            className="flex items-center gap-2.5 rounded-full border border-border bg-card py-2 pl-2 pr-4 text-sm font-semibold text-fg shadow-card"
          >
            <ChannelIcon channel={c.key} className="size-7 rounded-full" />
            {c.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
