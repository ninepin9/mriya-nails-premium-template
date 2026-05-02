# Мрія Нейлс — преміальний Supabase-шаблон для nail-майстра

Комерційний Next.js 14 шаблон для українського nail-майстра, beauty-кабінету або невеликої студії. Дизайн залишено у преміальній beauty-естетиці, а persistence перенесено у Supabase: адмін-панель читає й зберігає дані в базі, зображення завантажуються у Supabase Storage.

## Технології

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn UI-підхід до компонентів
- Lucide Icons
- React Hook Form
- Zod
- Supabase Database
- Supabase Storage

## Швидкий запуск

```bash
npm install
npm run dev
```

Сайт:

```text
http://localhost:3000
```

Адмін-панель:

```text
http://localhost:3000/admin
```

Демо-доступ:

```text
Логін: admin@manikur.local
Пароль: premium-demo-2026
```

Без Supabase-змінних сайт показує demo-контент із `data/site-content.json`. Для реального збереження на хостингу потрібно налаштувати Supabase за інструкцією: `docs/SUPABASE_SETUP.md`.

## Основні файли

- `app/(site)` — публічні сторінки
- `app/admin` — адмін-панель
- `app/api/content` — читання/збереження контенту
- `app/api/upload` — завантаження зображень у Supabase Storage
- `lib/supabase` — Supabase repository та server client
- `supabase/schema.sql` — SQL тільки для створення таблиць і bucket
- `supabase/ready-to-run.sql` — один copy/paste SQL-файл: schema + demo seed
- `scripts/seed-supabase.mjs` — перенос demo-контенту в Supabase
- `data/site-content.json` — demo fallback і seed source
- `docs/MOBILE_AUDIT.md` — список mobile-перевірок і покращень

## Налаштування Supabase

1. Створіть Supabase project.
2. Відкрийте SQL Editor і виконайте `supabase/ready-to-run.sql`.
3. Додайте змінні з `.env.example` у `.env`.
4. Якщо виконували тільки `supabase/schema.sql`, запустіть seed:

```bash
npm run seed:supabase
```

5. Запустіть локальний сайт:

```bash
npm run dev
```

## Production

```bash
npm run build
npm run start
```

Для Vercel додайте ті самі environment variables у Project Settings. Детальна інструкція є у `docs/SUPABASE_SETUP.md`.
