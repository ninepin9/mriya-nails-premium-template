import type { Metadata } from "next";
import { SiteContent } from "@/lib/types";

type PageSeo = {
  title?: string;
  description?: string;
  path?: string;
};

export function buildMetadata(content: SiteContent, page: PageSeo = {}): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const title = page.title ?? content.seo.title;
  const description = page.description ?? content.seo.description;
  const url = new URL(page.path ?? "/", siteUrl).toString();

  return {
    title,
    description,
    keywords: content.seo.keywords.split(",").map((keyword) => keyword.trim()),
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: content.settings.businessName,
      locale: "uk_UA",
      type: "website",
      images: [
        {
          url: content.hero.image,
          width: 1200,
          height: 630,
          alt: content.hero.title
        }
      ]
    },
    icons: {
      icon: content.settings.favicon
    }
  };
}

export function localBusinessJsonLd(content: SiteContent) {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: content.settings.businessName,
    description: content.seo.description,
    image: content.hero.image,
    address: content.contact.address,
    telephone: content.contact.phone,
    email: content.contact.email,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    sameAs: [
      content.contact.instagram,
      content.contact.telegram,
      content.contact.tiktok,
      content.contact.facebook
    ].filter(Boolean),
    openingHours: content.contact.workingHours,
    priceRange: "₴₴"
  };
}
