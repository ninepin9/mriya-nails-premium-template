import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { message: "Перевірте електронну пошту та пароль.", errors: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@manikur.local";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "premium-demo-2026";

  if (parsed.data.email !== adminEmail || parsed.data.password !== adminPassword) {
    return NextResponse.json({ message: "Невірна електронна пошта або пароль." }, { status: 401 });
  }

  cookies().set("admin_session", "active", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/"
  });

  return NextResponse.json({ message: "Вхід виконано успішно." });
}

export async function DELETE() {
  cookies().delete("admin_session");
  return NextResponse.json({ message: "Ви вийшли з адмін-панелі." });
}
