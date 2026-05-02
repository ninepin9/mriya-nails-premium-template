import type { Metadata } from "next";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ServicesSection } from "@/components/sections/services-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Акції та подарункові сертифікати",
    description: "Знижка на перший візит, подарункові сертифікати, програма лояльності та реферальний бонус.",
    path: "/aktsiyi"
  });
}

export default async function PromotionsPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Акції"
        title="Пропозиції, які легко продавати"
        description="Готові промоблоки для комерційного beauty-сайту з чітким CTA."
      />
      <PromotionsSection promotions={content.promotions} />
      <ServicesSection services={content.services.slice(0, 4)} />
    </main>
  );
}
