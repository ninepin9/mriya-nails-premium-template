"use client";

import { Clock } from "lucide-react";
import { PriceCategory } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function PricesSection({ categories }: { categories: PriceCategory[] }) {
  const firstCategory = categories[0]?.id ?? "prices";

  return (
    <section id="prices" className="py-20">
      <div className="section-shell">
        <SectionReveal>
          <SectionHeading
            eyebrow="Ціни"
            title="Прозорий прайс без прихованих доплат"
            description="У прайсі вказані базові ціни. Складний дизайн, ремонт або додаткове зміцнення узгоджуються перед процедурою."
            align="center"
          />
        </SectionReveal>

        <SectionReveal className="mt-10">
          <Tabs defaultValue={firstCategory} className="w-full">
            <div className="-mx-4 overflow-x-auto px-4 pb-2 text-left sm:mx-0 sm:px-0 sm:text-center">
              <TabsList>
                {categories.map((category) => (
                  <TabsTrigger key={category.id} value={category.id}>
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id}>
                <div className="mx-auto max-w-4xl overflow-hidden rounded-[8px] border bg-white/82 shadow-soft">
                  {category.items.map((item, index) => (
                    <div
                      key={`${category.id}-${item.name}`}
                      className="grid gap-3 border-b px-5 py-5 last:border-b-0 md:grid-cols-[1fr_auto_auto] md:items-center"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground md:hidden">
                          <Clock className="h-4 w-4" />
                          {item.duration}
                        </p>
                      </div>
                      <p className="hidden items-center gap-2 text-sm text-muted-foreground md:flex">
                        <Clock className="h-4 w-4" />
                        {item.duration}
                      </p>
                      <p className="text-lg font-semibold text-primary">{item.price}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </SectionReveal>
      </div>
    </section>
  );
}
