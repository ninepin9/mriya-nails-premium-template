"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Sparkles } from "lucide-react";
import { HeroContent } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/site/booking-provider";

export function HeroSection({ hero }: { hero: HeroContent }) {
  const { openBooking } = useBooking();

  return (
    <section className="relative min-h-[82svh] overflow-hidden">
      <Image
        src={hero.image}
        alt={hero.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#2e2027]/78 via-[#2e2027]/38 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fffaf7] to-transparent" />

      <div className="section-shell relative z-10 flex min-h-[82svh] items-center py-12">
        <motion.div
          className="max-w-3xl text-white"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.div
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-4 py-2 text-sm font-semibold backdrop-blur-md"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
          >
            <Sparkles className="h-4 w-4 text-[#f3c8d6]" />
            {hero.eyebrow}
          </motion.div>
          <h1 className="premium-title max-w-3xl text-4xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82">{hero.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={openBooking} className="bg-white text-primary hover:bg-white">
              <CalendarDays className="h-5 w-5" />
              {hero.primaryButtonText}
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href={hero.secondaryHref}>
                {hero.secondaryButtonText}
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 min-[420px]:grid-cols-3">
            {hero.stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="rounded-[8px] border border-white/22 bg-white/13 p-4 backdrop-blur-md">
                <p className="premium-title text-3xl font-semibold">{stat.value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/66">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
