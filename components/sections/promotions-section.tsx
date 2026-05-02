"use client";

import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { Promotion } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/site/booking-provider";

export function PromotionsSection({ promotions }: { promotions: Promotion[] }) {
  const { openBooking } = useBooking();

  return (
    <section id="promotions" className="bg-white/48 py-20">
      <div className="section-shell">
        <SectionReveal>
          <SectionHeading
            eyebrow="Акції"
            title="Бонуси, які додають візиту приємності"
            description="Готові промоблоки для першого візиту, сертифікатів, лояльності та рекомендацій."
            align="center"
          />
        </SectionReveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {promotions.map((promo, index) => (
            <motion.article
              key={promo.id}
              className="rounded-[8px] border bg-white/78 p-6 shadow-soft"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6 }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {index === 1 ? <Gift className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                </span>
                <span className="rounded-full bg-[#2e2027] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-white">
                  {promo.badge}
                </span>
              </div>
              <h3 className="premium-title mt-5 text-3xl font-semibold">{promo.title}</h3>
              <p className="mt-3 min-h-28 text-sm leading-7 text-muted-foreground">{promo.description}</p>
              <p className="mt-5 border-t pt-4 text-xs font-bold uppercase tracking-[0.16em] text-primary">{promo.validUntil}</p>
            </motion.article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button onClick={openBooking}>Скористатись пропозицією</Button>
        </div>
      </div>
    </section>
  );
}
