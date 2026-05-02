import { FaqItem } from "@/lib/types";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";

export function FaqSection({ faq }: { faq: FaqItem[] }) {
  return (
    <section id="faq" className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionReveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Відповіді перед першим візитом"
            description="Коротко про носку, підготовку, тривалість процедур, запис і стерильність."
          />
        </SectionReveal>
        <SectionReveal>
          <div className="rounded-[8px] border bg-white/78 px-6 shadow-soft">
            <Accordion type="single" collapsible defaultValue={faq[0]?.id}>
              {faq.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
