import { Hero } from "@/components/sections/home/hero";
import { ChannelStrip } from "@/components/sections/home/channel-strip";
import { Advantages } from "@/components/sections/home/advantages";
import { HowItWorks } from "@/components/sections/home/how-it-works";
import { PlatformTabs } from "@/components/sections/home/platform-tabs";
import { AgentPlayground } from "@/components/sections/home/agent-playground";
import { ProductOrbit } from "@/components/sections/home/orbit";
import { IndustriesShowcase } from "@/components/sections/home/industries";
import { RoiCalculator } from "@/components/sections/home/roi-calculator";
import { TrustBand } from "@/components/sections/trust-band";
import { IntegrationsCloud } from "@/components/sections/integrations-cloud";
import { Faq } from "@/components/sections/faq";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <ChannelStrip />
      <Advantages />
      <HowItWorks />
      <PlatformTabs />
      <AgentPlayground />
      <ProductOrbit />
      <IndustriesShowcase />
      <RoiCalculator />
      <TrustBand />
      <IntegrationsCloud />
      <Faq />
      <Cta />
    </>
  );
}
