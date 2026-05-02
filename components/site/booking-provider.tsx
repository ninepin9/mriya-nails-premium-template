"use client";

import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Send, Sparkles, X } from "lucide-react";
import { BookingContent, ContactContent } from "@/lib/types";
import { Button } from "@/components/ui/button";

type BookingContextValue = {
  openBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("Контекст запису недоступний для цього компонента");
  }
  return context;
}

export function BookingProvider({
  booking,
  contact,
  children
}: {
  booking: BookingContent;
  contact: ContactContent;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ openBooking: () => setOpen(true) }), []);

  const openLink = (href: string) => {
    window.open(href, "_blank", "noopener,noreferrer");
    setOpen(false);
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#2e2027]/45 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
          >
            <motion.div
              className="glass relative max-h-[calc(100svh-32px)] w-full max-w-lg overflow-y-auto rounded-[8px] p-5 sm:p-8"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <button
                type="button"
                className="absolute right-4 top-4 rounded-full bg-white/70 p-2 text-foreground/70 transition hover:text-foreground"
                onClick={() => setOpen(false)}
                aria-label="Закрити модальне вікно"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-glow">
                <Sparkles className="h-6 w-6" />
              </div>
              <h2 id="booking-title" className="premium-title text-3xl font-semibold leading-tight sm:text-4xl">
                {booking.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">{booking.text}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <Button size="lg" className="h-auto min-h-16 justify-start rounded-[8px] px-4 sm:px-5" onClick={() => openLink(contact.telegram)}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Send className="h-5 w-5" />
                  </span>
                  <span className="text-left">{booking.telegramButton}</span>
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-auto min-h-16 justify-start rounded-[8px] px-4 text-foreground sm:px-5"
                  onClick={() => openLink(contact.instagram)}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <span className="text-left">{booking.instagramButton}</span>
                </Button>
              </div>
              <p className="mt-5 rounded-[8px] border border-white/70 bg-white/55 px-4 py-3 text-sm text-muted-foreground">
                {booking.note}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
