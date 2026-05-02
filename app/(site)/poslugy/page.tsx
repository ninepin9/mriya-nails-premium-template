import type { Metadata } from "next";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Послуги nail-майстра",
    description: "Манікюр, гель-лак, нарощування, корекція, дизайн, педикюр і зняття покриття.",
    path: "/poslugy"
  });
}

export default async function ServicesPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Послуги"
        title="Преміальні nail-процедури для щоденної елегантності"
        description="Готова сторінка послуг із картками, цінами, тривалістю та CTA для запису."
      />
      <ServicesSection services={content.services} />
      <PromotionsSection promotions={content.promotions} />
    </main>
  );
}
