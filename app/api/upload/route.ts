import path from "path";
import { NextResponse } from "next/server";
import { getSupabaseAdminClient, isSupabaseConfigured, SUPABASE_STORAGE_BUCKET } from "@/lib/supabase/server";

export const runtime = "nodejs";

const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { message: "Supabase Storage не налаштовано. Додайте змінні середовища та створіть bucket." },
      { status: 500 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ message: "Оберіть файл зображення." }, { status: 422 });
  }

  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json({ message: "Підтримуються лише JPG, PNG, WebP, GIF або SVG." }, { status: 422 });
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ message: "Зображення має бути не більше 5 МБ." }, { status: 422 });
  }

  const extension = path.extname(file.name) || ".png";
  const baseName = path
    .basename(file.name, extension)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  const fileName = `${Date.now()}-${baseName || "image"}${extension}`;
  const storagePath = `uploads/${fileName}`;
  const supabase = getSupabaseAdminClient();
  const bytes = Buffer.from(await file.arrayBuffer());

  const { error } = await supabase.storage.from(SUPABASE_STORAGE_BUCKET).upload(storagePath, bytes, {
    contentType: file.type,
    upsert: false
  });

  if (error) {
    return NextResponse.json(
      { message: "Не вдалося завантажити зображення у Supabase Storage. Перевірте bucket і ключ service role." },
      { status: 500 }
    );
  }

  const { data } = supabase.storage.from(SUPABASE_STORAGE_BUCKET).getPublicUrl(storagePath);

  return NextResponse.json({
    message: "Зображення завантажено у Supabase Storage.",
    url: data.publicUrl
  });
}
