"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Menu, X } from "lucide-react";
import { useState } from "react";
import { MenuItem, SiteSettings } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/site/booking-provider";

export function Header({ settings, menu }: { settings: SiteSettings; menu: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-white/68 backdrop-blur-2xl">
      <div className="section-shell flex h-20 min-w-0 items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label="На головну">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-soft">
            {settings.logoMark}
          </span>
          <span className="min-w-0 leading-tight">
            <span className="premium-title block max-w-[190px] truncate text-xl font-semibold text-foreground min-[380px]:max-w-[230px] min-[380px]:text-2xl">{settings.logoText}</span>
            <span className="block truncate text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              {settings.logoTagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Головне меню">
          {menu.map((item) => (
            <Link
              key={`${item.label}-${item.href}`}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-foreground/74 transition hover:bg-white/70 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button onClick={openBooking}>
            <CalendarDays className="h-4 w-4" />
            Записатись
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/75 text-foreground shadow-soft lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-white/70 bg-white/90 px-4 pb-5 pt-2 shadow-soft backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            <nav className="grid gap-1" aria-label="Мобільне меню">
              {menu.map((item) => (
                <Link
                  key={`${item.label}-${item.href}-mobile`}
                  href={item.href}
                  className="rounded-[8px] px-4 py-3 text-base font-semibold text-foreground transition hover:bg-primary/10 hover:text-primary"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Button className="mt-4 w-full" onClick={() => { setOpen(false); openBooking(); }}>
              <CalendarDays className="h-4 w-4" />
              Записатись
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
