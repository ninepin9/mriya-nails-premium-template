import type { Metadata } from "next";
import { GallerySection } from "@/components/sections/gallery-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Галерея робіт nail-майстра",
    description: "Фото манікюру: нюд, френч, дизайн, нарощування та сезонні роботи.",
    path: "/roboty"
  });
}

export default async function GalleryPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Роботи"
        title="Галерея манікюру з фільтрами"
        description="Pinterest-style сітка, hover-анімації, lightbox-перегляд і зручне редагування фото."
      />
      <GallerySection filters={content.galleryFilters} gallery={content.gallery} />
      <ReviewsSection reviews={content.reviews} />
    </main>
  );
}
