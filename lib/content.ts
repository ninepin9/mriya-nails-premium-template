import "server-only";

import { unstable_noStore as noStore } from "next/cache";
import demoContent from "@/data/site-content.json";
import { loadContentFromSupabase, saveContentToSupabase } from "@/lib/supabase/content-repository";
import { getSupabaseAdminClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { SiteContent } from "@/lib/types";
import { siteContentSchema } from "@/lib/validators";

function getDemoContent(): SiteContent {
  const parsed = siteContentSchema.safeParse(demoContent);

  if (!parsed.success) {
    throw new Error("Демо-контент має помилки валідації.");
  }

  return parsed.data;
}

export async function getSiteContent(): Promise<SiteContent> {
  noStore();

  const fallback = getDemoContent();

  if (!isSupabaseConfigured()) {
    return fallback;
  }

  const content = await loadContentFromSupabase(getSupabaseAdminClient(), fallback);
  const parsed = siteContentSchema.safeParse(content);

  if (!parsed.success) {
    throw new Error("Контент із Supabase має помилки валідації.");
  }

  return parsed.data;
}

export async function saveSiteContent(content: SiteContent) {
  const parsed = siteContentSchema.safeParse(content);

  if (!parsed.success) {
    return {
      ok: false as const,
      errors: parsed.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: false as const,
      errors: [
        {
          path: "supabase",
          message: "Supabase не налаштовано. Додайте змінні середовища та створіть таблиці за інструкцією."
        }
      ]
    };
  }

  await saveContentToSupabase(getSupabaseAdminClient(), parsed.data);

  return {
    ok: true as const,
    content: parsed.data
  };
}
