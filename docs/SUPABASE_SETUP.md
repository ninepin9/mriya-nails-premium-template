# Supabase та Vercel setup

## 1. Створіть Supabase project

1. Увійдіть у Supabase.
2. Натисніть `New project`.
3. Оберіть організацію, назву project і регіон.
4. Дочекайтесь завершення створення project.

## 2. Створіть таблиці

Відкрийте `SQL Editor` у Supabase та виконайте готовий copy/paste файл:

```text
supabase/ready-to-run.sql
```

Він створює таблиці, Storage bucket і одразу додає demo-контент. Якщо потрібна тільки структура без demo-контенту, виконайте:

```text
supabase/schema.sql
```

Скрипт створює таблиці:

- `site_settings`
- `hero`
- `about`
- `services`
- `prices`
- `gallery`
- `reviews`
- `promotions`
- `faq`
- `blog_posts`
- `contacts`
- `social_links`
- `map_settings`
- `booking_modal_settings`

Дані зберігаються у `jsonb`, а повторювані секції мають `sort_order`, щоб адмінка могла керувати порядком.

## 3. Налаштуйте Supabase Storage

Файл `supabase/schema.sql` автоматично створює bucket:

```text
nail-template-assets
```

Bucket публічний для читання, тому зображення коректно відображаються на сайті. Завантаження виконується тільки через server route з `SUPABASE_SERVICE_ROLE_KEY`.

Якщо хочете іншу назву bucket, змініть змінну:

```text
SUPABASE_STORAGE_BUCKET=your-bucket-name
```

і створіть bucket з такою ж назвою.

## 4. Додайте environment variables

Локально створіть `.env`:

```text
ADMIN_EMAIL=admin@manikur.local
ADMIN_PASSWORD=premium-demo-2026
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_STORAGE_BUCKET=nail-template-assets
```

Де знайти ключі:

- `NEXT_PUBLIC_SUPABASE_URL`: Project Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Project Settings → API → anon public
- `SUPABASE_SERVICE_ROLE_KEY`: Project Settings → API → service_role

Не додавайте `SUPABASE_SERVICE_ROLE_KEY` у клієнтські компоненти. Він використовується тільки на сервері.

## 5. Заповніть базу demo-контентом

Якщо ви вже виконали `supabase/ready-to-run.sql`, цей крок можна пропустити.

Після `npm install` виконайте:

```bash
npm run seed:supabase
```

Скрипт бере український demo-контент із:

```text
data/site-content.json
```

і переносить його у Supabase tables.

## 6. Перевірте локально

```bash
npm run dev
```

Відкрийте:

```text
http://localhost:3000
http://localhost:3000/admin
```

Змініть будь-яке поле в адмін-панелі, натисніть «Опублікувати зміни», оновіть сторінку та перевірте, що зміни залишились.

## 7. Deployment на Vercel

1. Завантажте project у GitHub.
2. Створіть новий project у Vercel.
3. Додайте environment variables:
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD`
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SUPABASE_STORAGE_BUCKET`
4. Для `NEXT_PUBLIC_SITE_URL` вкажіть production-domain, наприклад:

```text
https://your-domain.com
```

5. Deploy.

Після deployment адмін-панель працюватиме з Supabase, а зміни не зникатимуть після redeploy.
