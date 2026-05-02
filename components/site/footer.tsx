"use client";

import Link from "next/link";
import { Facebook, Instagram, Mail, Phone, Send } from "lucide-react";
import { ContactContent, MenuItem, Service, SiteSettings } from "@/lib/types";

export function Footer({
  settings,
  menu,
  services,
  contact
}: {
  settings: SiteSettings;
  menu: MenuItem[];
  services: Service[];
  contact: ContactContent;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2e2027] text-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-[1.1fr_0.8fr_0.8fr_0.9fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-bold text-primary">
              {settings.logoMark}
            </span>
            <span>
              <span className="premium-title block text-2xl font-semibold">{settings.logoText}</span>
              <span className="block text-[11px] uppercase tracking-[0.24em] text-white/55">{settings.logoTagline}</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">{settings.description}</p>
          <div className="mt-6 flex gap-2">
            <a className="rounded-full bg-white/10 p-2 transition hover:bg-white/20" href={contact.telegram} aria-label="Telegram">
              <Send className="h-4 w-4" />
            </a>
            <a className="rounded-full bg-white/10 p-2 transition hover:bg-white/20" href={contact.instagram} aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
            <a className="rounded-full bg-white/10 p-2 transition hover:bg-white/20" href={contact.facebook} aria-label="Facebook">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white/55">Меню</h3>
          <div className="mt-5 grid gap-3">
            {menu.map((item) => (
              <Link key={`${item.label}-footer`} className="text-sm text-white/72 transition hover:text-white" href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white/55">Послуги</h3>
          <div className="mt-5 grid gap-3">
            {services.slice(0, 6).map((service) => (
              <Link key={`${service.id}-footer`} className="text-sm text-white/72 transition hover:text-white" href="/poslugy">
                {service.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-white/55">Контакти</h3>
          <div className="mt-5 grid gap-3 text-sm text-white/72">
            <a className="flex gap-2 transition hover:text-white" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
              <Phone className="h-4 w-4" />
              {contact.phone}
            </a>
            <a className="flex gap-2 transition hover:text-white" href={`mailto:${contact.email}`}>
              <Mail className="h-4 w-4" />
              {contact.email}
            </a>
            <p>{contact.address}</p>
            <p>{contact.workingHours}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="section-shell flex flex-col gap-2 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {settings.businessName}. Усі права захищено.</p>
          <Link href="/admin/login" className="transition hover:text-white">
            Вхід для адміністратора
          </Link>
        </div>
      </div>
    </footer>
  );
}
