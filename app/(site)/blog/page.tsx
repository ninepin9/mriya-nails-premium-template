import type { Metadata } from "next";
import { BlogSection } from "@/components/sections/blog-section";
import { PageHero } from "@/components/site/page-hero";
import { getSiteContent } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  return buildMetadata(content, {
    title: "Блог про догляд за нігтями",
    description: "Поради про носку покриття, вибір форми нігтів, стерильність і домашній догляд.",
    path: "/blog"
  });
}

export default async function BlogPage() {
  const content = await getSiteContent();

  return (
    <main>
      <PageHero
        eyebrow="Блог"
        title="SEO-статті для довіри та органічного трафіку"
        description="Редаговані матеріали для експертного образу майстра й просування локального beauty-бізнесу."
      />
      <BlogSection posts={content.blogPosts} />
    </main>
  );
}
