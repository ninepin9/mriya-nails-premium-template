import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: `Про майстра — ${content.about.name}`,
    description: content.about.bio,
    path: "/pro-maistra"
  });
}

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Про майстра"
        title={`${content.about.name} — ${content.about.role}`}
        description="Особиста історія, досвід, сертифікати та принципи роботи майстрині."
      />
      <AboutSection about={content.about} />
      <FaqSection faq={content.faq.slice(0, 3)} />
    </main>
  );
}
