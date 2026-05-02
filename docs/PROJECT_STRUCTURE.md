# Структура проєкту

Повна структура файлів продубльована у корені:

```text
FILE_STRUCTURE.md
```

Ключові частини:

```text
app/(site)        - публічний сайт і внутрішні сторінки
app/admin         - адмін-панель
app/api/content   - API для збереження контенту в Supabase
app/api/upload    - API для завантаження зображень у Supabase Storage
components        - reusable UI, site sections та admin UI
data              - demo JSON для fallback і seed
lib/supabase      - Supabase client і repository
scripts           - seed script
supabase          - SQL schema для таблиць і Storage bucket
docs              - інструкції для покупця та deployment
```
