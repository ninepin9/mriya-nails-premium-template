import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Контакти та маршрут",
    description: "Адреса, графік роботи, телефон, Telegram, Instagram, TikTok, WhatsApp, Viber, Facebook, email і Google-мапа.",
    path: "/kontakty"
  });
}

export default async function ContactsPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Контакти"
        title="Усі способи зв'язку в одному місці"
        description="Структура контактів натхненна beauty-сервісами: адреса, години, соцмережі, маршрут і мапа."
      />
      <ContactSection contact={content.contact} />
    </main>
  );
}
