import { MessageCircleQuestion } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { faqs as defaultFaqs } from "@/lib/content";

export function Faq({
  items = defaultFaqs,
  title,
}: {
  items?: { q: string; a: string }[];
  title?: string;
}) {
  return (
    <Section id="faq" tone="muted">
      <SectionHeading
        eyebrow="FAQ"
        eyebrowIcon={<MessageCircleQuestion />}
        title={
          title ?? (
            <>
              You&apos;ve got questions.{" "}
              <span className="text-gradient">We&apos;ve got answers.</span>
            </>
          )
        }
      />
      <Reveal className="mx-auto mt-12 max-w-3xl">
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="rounded-3xl border border-border bg-card px-6 shadow-card sm:px-8"
        >
          {items.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </Section>
  );
}
