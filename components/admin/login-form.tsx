"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LockKeyhole, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginSchema } from "@/lib/validators";

type LoginValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@manikur.local",
      password: "premium-demo-2026"
    }
  });

  const onSubmit = async (values: LoginValues) => {
    setLoading(true);
    setServerError("");
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });
    const data = await response.json().catch(() => null);
    setLoading(false);

    if (!response.ok) {
      setServerError(data?.message ?? "Не вдалося увійти. Спробуйте ще раз.");
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-premium-radial p-4">
      <div className="glass w-full max-w-md rounded-[8px] p-6 sm:p-8">
        <div className="mb-7">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-soft">
            <LockKeyhole className="h-6 w-6" />
          </div>
          <h1 className="premium-title text-4xl font-semibold">Вхід в адмін-панель</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Використайте демо-доступ або змініть дані у файлі `.env`.
          </p>
        </div>
        <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-2">
            <Label htmlFor="email">Електронна пошта</Label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input id="email" className="pl-10" {...register("email")} />
            </div>
            {errors.email ? <p className="text-sm text-rose-600">{errors.email.message}</p> : null}
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Пароль</Label>
            <Input id="password" type="password" {...register("password")} />
            {errors.password ? <p className="text-sm text-rose-600">{errors.password.message}</p> : null}
          </div>
          {serverError ? <p className="rounded-[8px] bg-rose-50 p-3 text-sm text-rose-700">{serverError}</p> : null}
          <Button type="submit" disabled={loading}>
            {loading ? "Входимо..." : "Увійти"}
          </Button>
        </form>
      </div>
    </main>
  );
}
