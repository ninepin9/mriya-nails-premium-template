"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { ReactNode } from "react";
import { SiteContent } from "@/lib/types";
import { BookingProvider, useBooking } from "@/components/site/booking-provider";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { MapSection } from "@/components/site/map-section";
import { PageTransition } from "@/components/site/page-transition";
import { ThemeStyle } from "@/components/site/theme-style";

function FloatingBookingButton() {
  const { openBooking } = useBooking();

  return (
    <motion.button
      type="button"
      onClick={openBooking}
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow transition hover:-translate-y-1 md:hidden"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 180 }}
      aria-label="Записатись"
    >
      <CalendarDays className="h-6 w-6" />
    </motion.button>
  );
}

export function SiteShell({ content, children }: { content: SiteContent; children: ReactNode }) {
  return (
    <BookingProvider booking={content.booking} contact={content.contact}>
      <ThemeStyle theme={content.theme} />
      <Header settings={content.settings} menu={content.menu} />
      <PageTransition>{children}</PageTransition>
      <MapSection settings={content.settings} contact={content.contact} />
      <Footer settings={content.settings} menu={content.menu} services={content.services} contact={content.contact} />
      <FloatingBookingButton />
    </BookingProvider>
  );
}
