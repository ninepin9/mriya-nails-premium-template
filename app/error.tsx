"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-premium-radial p-4 text-center">
      <div className="glass max-w-xl rounded-[8px] p-8">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-primary">Сталася помилка</p>
        <h1 className="premium-title mt-4 text-5xl font-semibold">Не вдалося показати сторінку</h1>
        <p className="mt-4 leading-7 text-muted-foreground">
          Оновіть сторінку або спробуйте повернутись до перегляду трохи пізніше.
        </p>
        <Button className="mt-7" onClick={reset}>Спробувати ще раз</Button>
      </div>
    </main>
  );
}
