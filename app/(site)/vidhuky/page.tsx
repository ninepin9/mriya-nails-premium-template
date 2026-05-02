import type { Metadata } from "next";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Відгуки клієнток",
    description: "Реальні відгуки клієнток про манікюр, сервіс, стерильність і носку покриття.",
    path: "/vidhuky"
  });
}

export default async function ReviewsPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Відгуки"
        title="Довіра, яку видно у словах клієнток"
        description="Слайдер відгуків із рейтингом, фото та м'якою анімацією переходів."
      />
      <ReviewsSection reviews={content.reviews} />
      <FaqSection faq={content.faq} />
    </main>
  );
}
