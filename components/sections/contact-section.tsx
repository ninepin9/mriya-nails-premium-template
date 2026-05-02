"use client";

import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import type { ReactNode } from "react";
import { ContactContent } from "@/lib/types";
import { SectionHeading } from "@/components/site/section-heading";
import { SectionReveal } from "@/components/site/section-reveal";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/components/site/booking-provider";

export function ContactSection({ contact }: { contact: ContactContent }) {
  const { openBooking } = useBooking();

  return (
    <section id="contacts" className="py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionReveal>
          <SectionHeading
            eyebrow="Контакти"
            title="Напишіть, щоб обрати зручний час"
            description="Запис відбувається швидко: натисніть кнопку, оберіть месенджер і залиште побажання щодо послуги."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Button onClick={openBooking}>Записатись</Button>
            <Button variant="secondary" asChild>
              <a href={contact.routeLink} target="_blank" rel="noreferrer">
                Прокласти маршрут
              </a>
            </Button>
          </div>
        </SectionReveal>

        <SectionReveal>
          <div className="grid gap-4 md:grid-cols-2">
            <ContactCard icon={<MapPin className="h-5 w-5" />} title="Адреса" value={contact.address} />
            <ContactCard icon={<Phone className="h-5 w-5" />} title="Телефон" value={contact.phone} href={`tel:${contact.phone.replace(/\s/g, "")}`} />
            <ContactCard icon={<Send className="h-5 w-5" />} title="Telegram" value="Написати в Telegram" href={contact.telegram} />
            <ContactCard icon={<Instagram className="h-5 w-5" />} title="Instagram" value="Перейти в Instagram" href={contact.instagram} />
            <ContactCard icon={<MessageCircle className="h-5 w-5" />} title="WhatsApp / Viber" value="Зручний месенджер" href={contact.whatsapp || contact.viber} />
            <ContactCard icon={<Facebook className="h-5 w-5" />} title="Facebook" value="Сторінка студії" href={contact.facebook} />
            <ContactCard icon={<Mail className="h-5 w-5" />} title="Електронна пошта" value={contact.email} href={`mailto:${contact.email}`} />
            <ContactCard icon={<Phone className="h-5 w-5" />} title="Графік" value={contact.workingHours} />
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  value,
  href
}: {
  icon: ReactNode;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="h-full rounded-[8px] border bg-white/78 p-5 shadow-soft transition hover:-translate-y-1 hover:bg-white">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">{icon}</div>
      <p className="text-sm font-semibold text-primary">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") || href.startsWith("viber") ? "_blank" : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
