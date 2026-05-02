import { AboutSection } from "@/components/sections/about-section";
import { BlogSection } from "@/components/sections/blog-section";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PricesSection } from "@/components/sections/prices-section";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { ServicesSection } from "@/components/sections/services-section";
import { getSiteContent } from "@/lib/content";
import { localBusinessJsonLd } from "@/lib/seo";

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(content)) }}
      />
      <HeroSection hero={content.hero} />
      <AboutSection about={content.about} />
      <ServicesSection services={content.services} />
      <PricesSection categories={content.priceCategories} />
      <GallerySection filters={content.galleryFilters} gallery={content.gallery} />
      <ReviewsSection reviews={content.reviews} />
      <PromotionsSection promotions={content.promotions} />
      <FaqSection faq={content.faq} />
      <BlogSection posts={content.blogPosts} compact />
      <ContactSection contact={content.contact} />
    </main>
  );
}
