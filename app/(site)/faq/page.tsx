import type { Metadata } from "next";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "FAQ про манікюр та запис",
    description: "Відповіді на питання про носку покриття, підготовку до візиту, тривалість процедур і стерилізацію.",
    path: "/faq"
  });
}

export default async function FaqPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="FAQ"
        title="Питання, які знімають сумніви перед записом"
        description="Акордеон із редагованими відповідями та зрозумілою українською комунікацією."
      />
      <FaqSection faq={content.faq} />
      <ContactSection contact={content.contact} />
    </main>
  );
}
