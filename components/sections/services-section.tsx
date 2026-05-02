"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, MoveRight } from "lucide-react";
import { Service } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/site/booking-provider";
import { iconMap, IconName } from "@/components/site/icon-map";

export function ServicesSection({ services }: { services: Service[] }) {
  const { openBooking } = useBooking();

  return (
    <section id="services" className="bg-white/42 py-20">
      <div className="section-shell">
        <SectionReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Послуги"
              title="Усе для доглянутих рук і нігтів"
              description="Кожна послуга налаштовується під ваші нігті, стиль життя та бажану естетику."
            />
            <Button onClick={openBooking}>
              Записатись
              <MoveRight className="h-4 w-4" />
            </Button>
          </div>
        </SectionReveal>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as IconName] ?? iconMap.Sparkles;
            return (
              <motion.article
                key={service.id}
                className="group overflow-hidden rounded-[8px] border bg-white/78 p-6 shadow-soft"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.04, duration: 0.45 }}
                whileHover={{ y: -8 }}
              >
                {service.image ? (
                  <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[8px]">
                    <Image src={service.image} alt={service.name} fill sizes="(min-width: 1280px) 30vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                ) : (
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                )}
                <h3 className="premium-title text-3xl font-semibold">{service.name}</h3>
                <p className="mt-3 min-h-24 text-sm leading-7 text-muted-foreground">{service.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4 border-t pt-5">
                  <p className="font-semibold text-primary">{service.price}</p>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {service.duration}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
