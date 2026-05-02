"use client";

import { Instagram, Mail, MapPin, Navigation, Phone, Send } from "lucide-react";
import { ContactContent, SiteSettings } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { extractGoogleMapSrc } from "@/lib/utils";

export function MapSection({ settings, contact }: { settings: SiteSettings; contact: ContactContent }) {
  const mapSrc = extractGoogleMapSrc(contact.mapEmbed);

  return (
    <section className="relative overflow-hidden border-y border-white/70 bg-[#f7edf1] py-8" aria-label="Мапа та контакти">
      <div className="section-shell grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
        <div className="glass z-10 rounded-[8px] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Як нас знайти</p>
          <h2 className="premium-title mt-3 text-4xl font-semibold">{settings.businessName}</h2>
          <div className="mt-6 grid gap-4 text-sm text-muted-foreground">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>{contact.address}</span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <a className="transition hover:text-primary" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                {contact.phone}
              </a>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <a className="transition hover:text-primary" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
            <p className="rounded-[8px] bg-white/65 p-4 font-medium text-foreground">{contact.workingHours}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={contact.routeLink} target="_blank" rel="noreferrer">
                <Navigation className="h-4 w-4" />
                Прокласти маршрут
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href={contact.telegram} target="_blank" rel="noreferrer">
                <Send className="h-4 w-4" />
                Telegram
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href={contact.instagram} target="_blank" rel="noreferrer">
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </Button>
          </div>
        </div>
        <div className="map-iframe min-h-[320px] overflow-hidden rounded-[8px] border border-white/80 shadow-soft sm:min-h-[360px]">
          <iframe src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Google-мапа" />
        </div>
      </div>
    </section>
  );
}
