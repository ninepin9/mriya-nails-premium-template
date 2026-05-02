# Встановлення та запуск

## Вимоги

- Node.js 18.17 або новіший
- npm 9 або новіший
- Supabase project для production-збереження

## 1. Встановлення залежностей

```bash
npm install
```

## 2. Налаштування змінних середовища

Створіть `.env` на основі `.env.example`:

```text
ADMIN_EMAIL=admin@manikur.local
ADMIN_PASSWORD=premium-demo-2026
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_STORAGE_BUCKET=nail-template-assets
```

## 3. Створення таблиць

У Supabase SQL Editor найзручніше виконати готовий copy/paste файл:

```text
supabase/ready-to-run.sql
```

Він створює таблиці, Storage bucket і одразу додає demo-контент.

Якщо хочете розділити schema та seed, спочатку виконайте:

```text
supabase/schema.sql
```

Він створює таблиці, індекси, RLS, Storage bucket і policy для публічного читання зображень.

## 4. Заповнення demo-контентом

Якщо ви вже виконали `supabase/ready-to-run.sql`, цей крок можна пропустити.

```bash
npm run seed:supabase
```

## 5. Запуск локально

```bash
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

## 6. Production-збірка

```bash
npm run build
npm run start
```
