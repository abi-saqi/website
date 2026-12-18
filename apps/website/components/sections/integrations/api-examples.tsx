"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const samples = {
  rest: {
    label: "REST API",
    code: `curl https://api.saqi.ai/v1/profiles \\
  -H "Authorization: Bearer $SAQI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "priya@acme.com",
    "phone": "+919876543210",
    "traits": { "plan": "enterprise", "city": "Mumbai" }
  }'`,
  },
  event: {
    label: "Track event",
    code: `import { Saqi } from "@saqi/sdk";

const saqi = new Saqi({ writeKey: process.env.SAQI_WRITE_KEY });

saqi.track({
  userId: "CUS-10240",
  event: "order_placed",
  properties: { value: 152720, currency: "INR" },
});`,
  },
  webhook: {
    label: "Webhook",
    code: `// POST https://your-app.com/saqi-webhook
{
  "type": "conversation.resolved",
  "id": "evt_8f2c1a",
  "data": {
    "customer_id": "CUS-10240",
    "channel": "whatsapp",
    "intent": "pricing_inquiry",
    "outcome": "demo_booked"
  }
}
// Verify the X-Saqi-Signature header (HMAC-SHA256).`,
  },
} as const;

export function ApiExamples() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (k: keyof typeof samples) => {
    try {
      await navigator.clipboard.writeText(samples[k].code);
      setCopied(k);
      setTimeout(() => setCopied(null), 1600);
    } catch {}
  };
  return (
    <Tabs defaultValue="rest" className="gap-4">
      <TabsList>
        {(Object.keys(samples) as (keyof typeof samples)[]).map((k) => (
          <TabsTrigger key={k} value={k}>
            {samples[k].label}
          </TabsTrigger>
        ))}
      </TabsList>
      {(Object.keys(samples) as (keyof typeof samples)[]).map((k) => (
        <TabsContent key={k} value={k}>
          <div className="relative overflow-hidden rounded-2xl border border-e900 bg-[#04120d] shadow-pop">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <span className="flex gap-1.5" aria-hidden>
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
              </span>
              <button
                type="button"
                onClick={() => copy(k)}
                className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-e200 transition-colors hover:bg-white/10"
              >
                {copied === k ? (
                  <Check className="size-3.5" aria-hidden />
                ) : (
                  <Copy className="size-3.5" aria-hidden />
                )}
                {copied === k ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-e100">
              <code>{samples[k].code}</code>
            </pre>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
