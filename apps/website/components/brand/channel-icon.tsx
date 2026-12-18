import {
  MessageCircle,
  MessageSquareText,
  PhoneCall,
  Smartphone,
  Mail,
  Camera,
  MessageCircleMore,
  Globe,
  Bell,
  Send,
  TabletSmartphone,
  type LucideIcon,
} from "lucide-react";
import type { ChannelKey } from "@/lib/content";
import { cn } from "@/lib/utils";

const map: Record<ChannelKey, { icon: LucideIcon; bg: string }> = {
  whatsapp: { icon: MessageCircle, bg: "bg-[#25D366]" },
  rcs: { icon: MessageSquareText, bg: "bg-[#1A73E8]" },
  voice: { icon: PhoneCall, bg: "bg-e600" },
  sms: { icon: Smartphone, bg: "bg-[#F59E0B]" },
  email: { icon: Mail, bg: "bg-[#6366F1]" },
  instagram: { icon: Camera, bg: "bg-gradient-to-br from-[#FEDA75] via-[#D62976] to-[#4F5BD5]" },
  messenger: { icon: MessageCircleMore, bg: "bg-gradient-to-br from-[#00B2FF] to-[#A033FF]" },
  web: { icon: Globe, bg: "bg-[#0F766E]" },
  push: { icon: Bell, bg: "bg-[#E11D48]" },
  telegram: { icon: Send, bg: "bg-[#229ED9]" },
  ios: { icon: Smartphone, bg: "bg-[#111827]" },
  android: { icon: TabletSmartphone, bg: "bg-[#3DDC84]" },
};

export function ChannelIcon({ channel, className }: { channel: ChannelKey; className?: string }) {
  const { icon: Icon, bg } = map[channel];
  return (
    <span
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-white",
        bg,
        className,
      )}
      aria-hidden
    >
      <Icon className="size-[55%]" strokeWidth={2.2} />
    </span>
  );
}
