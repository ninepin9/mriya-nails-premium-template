import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-premium-radial p-4 text-center">
      <div className="glass max-w-xl rounded-[8px] p-8">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Сторінку не знайдено</p>
        <h1 className="premium-title mt-4 text-5xl font-semibold">Ця адреса більше не веде до потрібної сторінки</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Перевірте посилання або поверніться на головну сторінку шаблону.
        </p>
        <Button className="mt-7" asChild>
          <Link href="/">Повернутись на головну</Link>
        </Button>
      </div>
    </main>
  );
}
