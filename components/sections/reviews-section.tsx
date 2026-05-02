"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { Review } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";

export function ReviewsSection({ reviews }: { reviews: Review[] }) {
  const [index, setIndex] = useState(0);
  const current = reviews[index] ?? reviews[0];

  useEffect(() => {
    if (reviews.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % reviews.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reviews.length]);

  const next = () => setIndex((value) => (value + 1) % reviews.length);
  const prev = () => setIndex((value) => (value - 1 + reviews.length) % reviews.length);

  if (!current) return null;

  return (
    <section id="reviews" className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <SectionReveal>
          <SectionHeading
            eyebrow="Відгуки"
            title="Теплі слова клієнток"
            description="Слайдер відгуків працює з фото, рейтингом і реалістичним українським текстом, який можна редагувати в адмінці."
          />
        </SectionReveal>

        <SectionReveal>
          <div className="glass overflow-hidden rounded-[8px] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.28 }}
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full bg-primary/10">
                    {current.photo ? (
                      <Image src={current.photo} alt={current.name} fill sizes="64px" className="object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center premium-title text-2xl font-semibold text-primary">
                        {current.name.slice(0, 1)}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{current.name}</p>
                    <div className="mt-1 flex gap-1 text-[#d8b982]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="premium-title mt-7 text-3xl font-semibold leading-tight">“{current.text}”</p>
                <p className="mt-5 text-sm font-semibold text-primary">Рейтинг {current.rating.toFixed(1)} з 5</p>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2">
                {reviews.map((review, reviewIndex) => (
                  <button
                    key={`${review.id}-dot`}
                    className={`h-2 rounded-full transition-all ${reviewIndex === index ? "w-8 bg-primary" : "w-2 bg-primary/20"}`}
                    onClick={() => setIndex(reviewIndex)}
                    aria-label={`Показати відгук ${reviewIndex + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" size="icon" onClick={prev} aria-label="Попередній відгук">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" onClick={next} aria-label="Наступний відгук">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
