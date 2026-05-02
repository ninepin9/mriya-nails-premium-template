import type { Metadata } from "next";
import { PricesSection } from "@/components/sections/prices-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Ціни на манікюр та педикюр",
    description: "Актуальний прайс на манікюр, педикюр, нарощування, корекцію та дизайн нігтів.",
    path: "/tsiny"
  });
}

export default async function PricesPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Ціни"
        title="Чистий прайс для швидкого вибору"
        description="Категорії, тривалість процедур і редаговані позиції для будь-якого beauty-кабінету."
      />
      <PricesSection categories={content.priceCategories} />
      <ServicesSection services={content.services.slice(0, 3)} />
    </main>
  );
}
