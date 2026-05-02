import "server-only";

import { SupabaseClient } from "@supabase/supabase-js";
import { SiteContent } from "@/lib/types";

const SINGLETON_ID = "default";

type TableName =
  | "site_settings"
  | "hero"
  | "about"
  | "services"
  | "prices"
  | "gallery"
  | "reviews"
  | "promotions"
  | "faq"
  | "blog_posts"
  | "contacts"
  | "social_links"
  | "map_settings"
  | "booking_modal_settings";

type JsonRow<T> = {
  content: T | null;
};

const tableLabels: Record<TableName, string> = {
  site_settings: "налаштування сайту",
  hero: "перший екран",
  about: "блок про майстра",
  services: "послуги",
  prices: "ціни",
  gallery: "галерея",
  reviews: "відгуки",
  promotions: "акції",
  faq: "FAQ",
  blog_posts: "блог",
  contacts: "контакти",
  social_links: "соцмережі",
  map_settings: "налаштування мапи",
  booking_modal_settings: "модальне вікно запису"
};

type SiteSettingsRow = {
  settings: SiteContent["settings"];
  theme: SiteContent["theme"];
  seo: SiteContent["seo"];
  menu: SiteContent["menu"];
  galleryFilters: SiteContent["galleryFilters"];
};

type ContactMainRow = Pick<SiteContent["contact"], "address" | "workingHours" | "phone" | "email">;
type SocialLinksRow = Pick<SiteContent["contact"], "telegram" | "instagram" | "tiktok" | "whatsapp" | "viber" | "facebook">;
type MapSettingsRow = Pick<SiteContent["contact"], "mapEmbed" | "routeLink">;

function sectionError(table: TableName, action: "read" | "save") {
  const verb = action === "read" ? "прочитати" : "зберегти";
  return `Не вдалося ${verb} ${tableLabels[table]} у Supabase. Перевірте таблиці та ключ service role.`;
}

async function getSingleton<T>(supabase: SupabaseClient, table: TableName, fallback: T): Promise<T> {
  const { data, error } = await supabase
    .from(table)
    .select("content")
    .eq("id", SINGLETON_ID)
    .maybeSingle<JsonRow<T>>();

  if (error) {
    throw new Error(sectionError(table, "read"));
  }

  return data?.content ?? fallback;
}

async function getRows<T>(supabase: SupabaseClient, table: TableName, fallback: T[]): Promise<T[]> {
  const { data, error } = await supabase
    .from(table)
    .select("content")
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(sectionError(table, "read"));
  }

  const rows = (data as JsonRow<T>[] | null)?.map((row) => row.content).filter(Boolean) as T[] | undefined;
  return rows ?? fallback;
}

async function upsertSingleton<T>(supabase: SupabaseClient, table: TableName, content: T) {
  const { error } = await supabase.from(table).upsert({
    id: SINGLETON_ID,
    content,
    updated_at: new Date().toISOString()
  });

  if (error) {
    throw new Error(sectionError(table, "save"));
  }
}

function getItemId(item: unknown, prefix: string, index: number) {
  if (item && typeof item === "object" && "id" in item && typeof item.id === "string" && item.id) {
    return item.id;
  }

  if (item && typeof item === "object" && "slug" in item && typeof item.slug === "string" && item.slug) {
    return item.slug;
  }

  return `${prefix}-${index + 1}`;
}

async function replaceRows<T>(supabase: SupabaseClient, table: TableName, items: T[], prefix: string) {
  const deleteResult = await supabase.from(table).delete().gte("sort_order", 0);

  if (deleteResult.error) {
    throw new Error(sectionError(table, "save"));
  }

  if (!items.length) {
    return;
  }

  const rows = items.map((item, index) => ({
    id: getItemId(item, prefix, index),
    content: item,
    sort_order: index,
    updated_at: new Date().toISOString()
  }));

  const { error } = await supabase.from(table).insert(rows);

  if (error) {
    throw new Error(sectionError(table, "save"));
  }
}

export async function loadContentFromSupabase(
  supabase: SupabaseClient,
  fallback: SiteContent
): Promise<SiteContent> {
  const [
    siteSettings,
    hero,
    about,
    services,
    prices,
    gallery,
    reviews,
    promotions,
    faq,
    blogPosts,
    contacts,
    socialLinks,
    mapSettings,
    booking
  ] = await Promise.all([
    getSingleton<SiteSettingsRow>(supabase, "site_settings", {
      settings: fallback.settings,
      theme: fallback.theme,
      seo: fallback.seo,
      menu: fallback.menu,
      galleryFilters: fallback.galleryFilters
    }),
    getSingleton(supabase, "hero", fallback.hero),
    getSingleton(supabase, "about", fallback.about),
    getRows(supabase, "services", fallback.services),
    getRows(supabase, "prices", fallback.priceCategories),
    getRows(supabase, "gallery", fallback.gallery),
    getRows(supabase, "reviews", fallback.reviews),
    getRows(supabase, "promotions", fallback.promotions),
    getRows(supabase, "faq", fallback.faq),
    getRows(supabase, "blog_posts", fallback.blogPosts),
    getSingleton<ContactMainRow>(supabase, "contacts", {
      address: fallback.contact.address,
      workingHours: fallback.contact.workingHours,
      phone: fallback.contact.phone,
      email: fallback.contact.email
    }),
    getSingleton<SocialLinksRow>(supabase, "social_links", {
      telegram: fallback.contact.telegram,
      instagram: fallback.contact.instagram,
      tiktok: fallback.contact.tiktok,
      whatsapp: fallback.contact.whatsapp,
      viber: fallback.contact.viber,
      facebook: fallback.contact.facebook
    }),
    getSingleton<MapSettingsRow>(supabase, "map_settings", {
      mapEmbed: fallback.contact.mapEmbed,
      routeLink: fallback.contact.routeLink
    }),
    getSingleton(supabase, "booking_modal_settings", fallback.booking)
  ]);

  return {
    settings: siteSettings.settings,
    theme: siteSettings.theme,
    seo: siteSettings.seo,
    menu: siteSettings.menu,
    hero,
    about,
    services,
    priceCategories: prices,
    galleryFilters: siteSettings.galleryFilters,
    gallery,
    reviews,
    promotions,
    faq,
    blogPosts,
    contact: {
      ...contacts,
      ...socialLinks,
      ...mapSettings
    },
    booking
  };
}

export async function saveContentToSupabase(supabase: SupabaseClient, content: SiteContent) {
  await Promise.all([
    upsertSingleton<SiteSettingsRow>(supabase, "site_settings", {
      settings: content.settings,
      theme: content.theme,
      seo: content.seo,
      menu: content.menu,
      galleryFilters: content.galleryFilters
    }),
    upsertSingleton(supabase, "hero", content.hero),
    upsertSingleton(supabase, "about", content.about),
    upsertSingleton<ContactMainRow>(supabase, "contacts", {
      address: content.contact.address,
      workingHours: content.contact.workingHours,
      phone: content.contact.phone,
      email: content.contact.email
    }),
    upsertSingleton<SocialLinksRow>(supabase, "social_links", {
      telegram: content.contact.telegram,
      instagram: content.contact.instagram,
      tiktok: content.contact.tiktok,
      whatsapp: content.contact.whatsapp,
      viber: content.contact.viber,
      facebook: content.contact.facebook
    }),
    upsertSingleton<MapSettingsRow>(supabase, "map_settings", {
      mapEmbed: content.contact.mapEmbed,
      routeLink: content.contact.routeLink
    }),
    upsertSingleton(supabase, "booking_modal_settings", content.booking)
  ]);

  await Promise.all([
    replaceRows(supabase, "services", content.services, "service"),
    replaceRows(supabase, "prices", content.priceCategories, "price"),
    replaceRows(supabase, "gallery", content.gallery, "gallery"),
    replaceRows(supabase, "reviews", content.reviews, "review"),
    replaceRows(supabase, "promotions", content.promotions, "promotion"),
    replaceRows(supabase, "faq", content.faq, "faq"),
    replaceRows(supabase, "blog_posts", content.blogPosts, "blog")
  ]);
}
