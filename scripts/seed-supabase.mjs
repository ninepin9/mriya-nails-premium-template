import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = process.cwd();
const contentPath = path.join(root, "data", "site-content.json");
const content = JSON.parse(fs.readFileSync(contentPath, "utf8"));

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Помилка: додайте NEXT_PUBLIC_SUPABASE_URL та SUPABASE_SERVICE_ROLE_KEY у .env.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

const singletonTables = [
  [
    "site_settings",
    {
      settings: content.settings,
      theme: content.theme,
      seo: content.seo,
      menu: content.menu,
      galleryFilters: content.galleryFilters
    }
  ],
  ["hero", content.hero],
  ["about", content.about],
  [
    "contacts",
    {
      address: content.contact.address,
      workingHours: content.contact.workingHours,
      phone: content.contact.phone,
      email: content.contact.email
    }
  ],
  [
    "social_links",
    {
      telegram: content.contact.telegram,
      instagram: content.contact.instagram,
      tiktok: content.contact.tiktok,
      whatsapp: content.contact.whatsapp,
      viber: content.contact.viber,
      facebook: content.contact.facebook
    }
  ],
  [
    "map_settings",
    {
      mapEmbed: content.contact.mapEmbed,
      routeLink: content.contact.routeLink
    }
  ],
  ["booking_modal_settings", content.booking]
];

const rowTables = [
  ["services", content.services, "service"],
  ["prices", content.priceCategories, "price"],
  ["gallery", content.gallery, "gallery"],
  ["reviews", content.reviews, "review"],
  ["promotions", content.promotions, "promotion"],
  ["faq", content.faq, "faq"],
  ["blog_posts", content.blogPosts, "blog"]
];

function getItemId(item, prefix, index) {
  return item?.id || item?.slug || `${prefix}-${index + 1}`;
}

for (const [table, tableContent] of singletonTables) {
  const { error } = await supabase.from(table).upsert({
    id: "default",
    content: tableContent,
    updated_at: new Date().toISOString()
  });

  if (error) {
    console.error(`Помилка seed для ${table}:`, error.message);
    process.exit(1);
  }
}

for (const [table, items, prefix] of rowTables) {
  const deleteResult = await supabase.from(table).delete().gte("sort_order", 0);

  if (deleteResult.error) {
    console.error(`Не вдалося очистити ${table}:`, deleteResult.error.message);
    process.exit(1);
  }

  if (!items.length) continue;

  const rows = items.map((item, index) => ({
    id: getItemId(item, prefix, index),
    content: item,
    sort_order: index,
    updated_at: new Date().toISOString()
  }));

  const { error } = await supabase.from(table).insert(rows);

  if (error) {
    console.error(`Помилка seed для ${table}:`, error.message);
    process.exit(1);
  }
}

console.log("Готово: демо-контент перенесено у Supabase.");
