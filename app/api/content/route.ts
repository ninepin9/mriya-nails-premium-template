import { NextResponse } from "next/server";
import { getSiteContent, saveSiteContent } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ message: "Не вдалося прочитати дані для збереження." }, { status: 400 });
  }

  const result = await saveSiteContent(body);

  if (!result.ok) {
    return NextResponse.json(
      {
        message: "Контент має помилки. Перевірте поля та спробуйте ще раз.",
        errors: result.errors
      },
      { status: 422 }
    );
  }

  return NextResponse.json({
    message: "Зміни збережено в Supabase.",
    content: result.content
  });
}
