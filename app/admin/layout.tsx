import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Адмін-панель | Мрія Нейлс",
  description: "Керування контентом преміального шаблону nail-майстра."
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#f7edf1] text-foreground">{children}</div>;
}
