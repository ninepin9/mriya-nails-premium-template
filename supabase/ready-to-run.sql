-- Ready-to-run Supabase SQL for Mriya Nails premium template.
-- Copy this whole file into Supabase SQL Editor and run it once.
-- It creates all tables, Storage bucket/policy, and inserts Ukrainian demo content.

-- Supabase schema for the Ukrainian premium nail master template.
-- Run this file in Supabase SQL Editor before seeding demo content.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.site_settings (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.hero (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.about (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contacts (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.social_links (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.map_settings (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.booking_modal_settings (
  id text primary key default 'default' check (id = 'default'),
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.prices (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reviews (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faq (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id text primary key,
  content jsonb not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists services_sort_order_idx on public.services(sort_order);
create index if not exists prices_sort_order_idx on public.prices(sort_order);
create index if not exists gallery_sort_order_idx on public.gallery(sort_order);
create index if not exists reviews_sort_order_idx on public.reviews(sort_order);
create index if not exists promotions_sort_order_idx on public.promotions(sort_order);
create index if not exists faq_sort_order_idx on public.faq(sort_order);
create index if not exists blog_posts_sort_order_idx on public.blog_posts(sort_order);

do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'site_settings',
    'hero',
    'about',
    'contacts',
    'social_links',
    'map_settings',
    'booking_modal_settings',
    'services',
    'prices',
    'gallery',
    'reviews',
    'promotions',
    'faq',
    'blog_posts'
  ]
  loop
    execute format('drop trigger if exists %I_set_updated_at on public.%I', table_name, table_name);
    execute format(
      'create trigger %I_set_updated_at before update on public.%I for each row execute function public.set_updated_at()',
      table_name,
      table_name
    );
    execute format('alter table public.%I enable row level security', table_name);
  end loop;
end;
$$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'nail-template-assets',
  'nail-template-assets',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'Public read for nail template assets'
  ) then
    create policy "Public read for nail template assets"
    on storage.objects
    for select
    using (bucket_id = 'nail-template-assets');
  end if;
end;
$$;

-- Seed demo content
begin;

insert into public.site_settings (id, content, updated_at)
values ('default', $json${
  "settings": {
    "businessName": "Мрія Нейлс Студія",
    "logoText": "Мрія Нейлс",
    "logoMark": "МН",
    "logoTagline": "преміальний догляд",
    "favicon": "/favicon.svg",
    "description": "Преміальний шаблон сайту для українського nail-майстра з галереєю, цінами, блогом, контактами та адмін-панеллю."
  },
  "theme": {
    "primary": "#8e5b74",
    "blush": "#f3c8d6",
    "lavender": "#c9b8ea",
    "champagne": "#d8b982",
    "ink": "#2e2027",
    "background": "#fffaf7"
  },
  "seo": {
    "title": "Мрія Нейлс Студія — преміальний манікюр у Житомирі",
    "description": "Манікюр, педикюр, гель-лак, нарощування та дизайн нігтів у Житомирі. Онлайн-запис через Telegram або Instagram.",
    "keywords": "манікюр Житомир, нейл-майстер, гель-лак, нарощування нігтів, педикюр, український майстер манікюру, студія краси"
  },
  "menu": [
    {
      "label": "Головна",
      "href": "/"
    },
    {
      "label": "Про майстра",
      "href": "/#about"
    },
    {
      "label": "Послуги",
      "href": "/#services"
    },
    {
      "label": "Ціни",
      "href": "/#prices"
    },
    {
      "label": "Роботи",
      "href": "/#gallery"
    },
    {
      "label": "Відгуки",
      "href": "/#reviews"
    },
    {
      "label": "Акції",
      "href": "/#promotions"
    },
    {
      "label": "FAQ",
      "href": "/#faq"
    },
    {
      "label": "Контакти",
      "href": "/#contacts"
    }
  ],
  "galleryFilters": [
    "Нюд",
    "Френч",
    "Дизайн",
    "Нарощування",
    "Сезонні роботи"
  ]
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.hero (id, content, updated_at)
values ('default', $json${
  "eyebrow": "Преміальний догляд за нігтями у Житомирі",
  "title": "Манікюр, після якого руки виглядають дорого",
  "subtitle": "Акуратна архітектура нігтя, стерильні інструменти, спокійна атмосфера та дизайни, що підкреслюють ваш стиль без зайвого шуму.",
  "image": "/images/hero-nails.png",
  "primaryButtonText": "Записатись",
  "secondaryButtonText": "Переглянути роботи",
  "secondaryHref": "/roboty",
  "stats": [
    {
      "value": "100+",
      "label": "клієнтів"
    },
    {
      "value": "5",
      "label": "років досвіду"
    },
    {
      "value": "4.9",
      "label": "рейтинг"
    }
  ]
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.about (id, content, updated_at)
values ('default', $json${
  "name": "Олена Мрія",
  "role": "сертифікована nail-майстриня",
  "photo": "https://images.unsplash.com/photo-1595475038784-bbe439ff41e6?auto=format&fit=crop&w=1200&q=85",
  "bio": "Я створюю манікюр, який виглядає чисто, елегантно й носиться комфортно. У роботі люблю натуральні форми, якісне вирівнювання, делікатні відтінки та дизайн, що пасує саме вам.",
  "story": "Мій шлях почався з любові до деталей: тонкої лінії френчу, правильного відблиску на покритті, спокійного сервісу без поспіху. Сьогодні я працюю з клієнтками, які цінують стерильність, естетику та уважне ставлення.",
  "trustTitle": "Чому мені довіряють",
  "trustPoints": [
    "Повний цикл стерилізації інструментів після кожної клієнтки",
    "Індивідуальний підбір форми, довжини та відтінку",
    "Преміальні матеріали з прогнозованою носкою",
    "Комфортний запис через Telegram або Instagram"
  ],
  "experience": [
    {
      "value": "5 років",
      "label": "практики у nail-сфері"
    },
    {
      "value": "18+",
      "label": "професійних навчань"
    },
    {
      "value": "1 800+",
      "label": "виконаних процедур"
    }
  ],
  "certificates": [
    "Комбінований манікюр та вирівнювання нігтьової пластини",
    "Безпечне нарощування та корекція",
    "Сучасні техніки френчу й тонких дизайнів",
    "Стерилізація та санітарні стандарти beauty-кабінету"
  ]
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.contacts (id, content, updated_at)
values ('default', $json${
  "address": "м. Житомир, вул. Київська, 77, кабінет 24",
  "workingHours": "Пн-Сб: 10:00-20:00, Нд: за домовленістю",
  "phone": "+380 67 123 45 67",
  "email": "hello@mriyanails.ua"
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.social_links (id, content, updated_at)
values ('default', $json${
  "telegram": "https://t.me/mriya_nails",
  "instagram": "https://www.instagram.com/mriya.nails",
  "tiktok": "https://www.tiktok.com/@mriya.nails",
  "whatsapp": "https://wa.me/380671234567",
  "viber": "viber://chat?number=%2B380671234567",
  "facebook": "https://www.facebook.com/mriya.nails"
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.map_settings (id, content, updated_at)
values ('default', $json${
  "mapEmbed": "https://www.google.com/maps?q=%D0%96%D0%B8%D1%82%D0%BE%D0%BC%D0%B8%D1%80%2C%20%D0%B2%D1%83%D0%BB.%20%D0%9A%D0%B8%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%2077&output=embed",
  "routeLink": "https://www.google.com/maps/dir/?api=1&destination=%D0%96%D0%B8%D1%82%D0%BE%D0%BC%D0%B8%D1%80%2C%20%D0%B2%D1%83%D0%BB.%20%D0%9A%D0%B8%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%2077"
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

insert into public.booking_modal_settings (id, content, updated_at)
values ('default', $json${
  "title": "Оберіть зручний спосіб запису",
  "text": "Напишіть нам у Telegram або Instagram — ми відповімо найближчим часом.",
  "telegramButton": "Записатись через Telegram",
  "instagramButton": "Записатись через Instagram",
  "note": "У повідомленні вкажіть бажану послугу, дату та час."
}$json$::jsonb, now())
on conflict (id) do update set
  content = excluded.content,
  updated_at = now();

delete from public.services where sort_order >= 0;
insert into public.services (id, content, sort_order, updated_at)
values
  ('manicure', $json${
  "id": "manicure",
  "name": "Манікюр",
  "description": "Охайна обробка кутикули, форма, полірування та легкий догляд для бездоганного вигляду рук.",
  "price": "від 550 грн",
  "duration": "60 хв",
  "icon": "HandHeart",
  "image": ""
}$json$::jsonb, 0, now()),
  ('gel-polish', $json${
  "id": "gel-polish",
  "name": "Покриття гель-лаком",
  "description": "Вирівнювання, стійке покриття та ідеальний відблиск у нюдових, класичних або трендових відтінках.",
  "price": "від 850 грн",
  "duration": "90 хв",
  "icon": "Sparkles",
  "image": ""
}$json$::jsonb, 1, now()),
  ('extensions', $json${
  "id": "extensions",
  "name": "Нарощування нігтів",
  "description": "Моделювання міцної та витонченої форми з урахуванням вашої анатомії та бажаної довжини.",
  "price": "від 1400 грн",
  "duration": "150 хв",
  "icon": "Gem",
  "image": ""
}$json$::jsonb, 2, now()),
  ('correction', $json${
  "id": "correction",
  "name": "Корекція",
  "description": "Оновлення архітектури, зміцнення, зміна кольору та повернення нігтям акуратного вигляду.",
  "price": "від 1050 грн",
  "duration": "120 хв",
  "icon": "RefreshCcw",
  "image": ""
}$json$::jsonb, 3, now()),
  ('design', $json${
  "id": "design",
  "name": "Дизайн нігтів",
  "description": "Френч, тонкі лінії, блискітки, стемпінг, сезонні акценти та делікатний арт під ваш образ.",
  "price": "від 80 грн",
  "duration": "+15 хв",
  "icon": "WandSparkles",
  "image": ""
}$json$::jsonb, 4, now()),
  ('pedicure', $json${
  "id": "pedicure",
  "name": "Педикюр",
  "description": "Догляд за стопами, обробка пальчиків, покриття та м'яке відчуття легкості після процедури.",
  "price": "від 900 грн",
  "duration": "90 хв",
  "icon": "Flower2",
  "image": ""
}$json$::jsonb, 5, now()),
  ('removal', $json${
  "id": "removal",
  "name": "Зняття покриття",
  "description": "Делікатне зняття без перепилювання, оцінка стану нігтів і базовий догляд після процедури.",
  "price": "від 200 грн",
  "duration": "25 хв",
  "icon": "ShieldCheck",
  "image": ""
}$json$::jsonb, 6, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.prices where sort_order >= 0;
insert into public.prices (id, content, sort_order, updated_at)
values
  ('hands', $json${
  "id": "hands",
  "name": "Манікюр та покриття",
  "items": [
    {
      "name": "Класичний манікюр",
      "price": "550 грн",
      "duration": "60 хв"
    },
    {
      "name": "Комбінований манікюр",
      "price": "650 грн",
      "duration": "70 хв"
    },
    {
      "name": "Манікюр з покриттям гель-лаком",
      "price": "850 грн",
      "duration": "90 хв"
    },
    {
      "name": "Зміцнення гелем",
      "price": "1050 грн",
      "duration": "110 хв"
    }
  ]
}$json$::jsonb, 0, now()),
  ('modeling', $json${
  "id": "modeling",
  "name": "Нарощування та корекція",
  "items": [
    {
      "name": "Нарощування короткої довжини",
      "price": "1400 грн",
      "duration": "150 хв"
    },
    {
      "name": "Нарощування середньої довжини",
      "price": "1650 грн",
      "duration": "170 хв"
    },
    {
      "name": "Корекція нарощених нігтів",
      "price": "1150 грн",
      "duration": "130 хв"
    }
  ]
}$json$::jsonb, 1, now()),
  ('designs', $json${
  "id": "designs",
  "name": "Дизайн",
  "items": [
    {
      "name": "Френч",
      "price": "200 грн",
      "duration": "+20 хв"
    },
    {
      "name": "Мінімалістичний дизайн",
      "price": "80-250 грн",
      "duration": "+15 хв"
    },
    {
      "name": "Складний дизайн",
      "price": "від 350 грн",
      "duration": "+35 хв"
    }
  ]
}$json$::jsonb, 2, now()),
  ('feet', $json${
  "id": "feet",
  "name": "Педикюр",
  "items": [
    {
      "name": "Гігієнічний педикюр",
      "price": "900 грн",
      "duration": "90 хв"
    },
    {
      "name": "Педикюр з покриттям",
      "price": "1150 грн",
      "duration": "110 хв"
    },
    {
      "name": "Доглядова процедура для стоп",
      "price": "450 грн",
      "duration": "35 хв"
    }
  ]
}$json$::jsonb, 3, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.gallery where sort_order >= 0;
insert into public.gallery (id, content, sort_order, updated_at)
values
  ('work-1', $json${
  "id": "work-1",
  "title": "Молочний нюд з перлинним блиском",
  "category": "Нюд",
  "image": "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  "alt": "Нюдовий манікюр з молочним покриттям"
}$json$::jsonb, 0, now()),
  ('work-2', $json${
  "id": "work-2",
  "title": "Тонкий френч на мигдалі",
  "category": "Френч",
  "image": "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
  "alt": "Френч манікюр на мигдалевій формі"
}$json$::jsonb, 1, now()),
  ('work-3', $json${
  "id": "work-3",
  "title": "Лавандовий дизайн із делікатним артем",
  "category": "Дизайн",
  "image": "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
  "alt": "Лавандовий дизайн нігтів"
}$json$::jsonb, 2, now()),
  ('work-4', $json${
  "id": "work-4",
  "title": "Архітектура нарощених нігтів",
  "category": "Нарощування",
  "image": "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85",
  "alt": "Нарощені нігті натуральної форми"
}$json$::jsonb, 3, now()),
  ('work-5', $json${
  "id": "work-5",
  "title": "Святковий блиск без перевантаження",
  "category": "Сезонні роботи",
  "image": "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85",
  "alt": "Сезонний манікюр з блиском"
}$json$::jsonb, 4, now()),
  ('work-6', $json${
  "id": "work-6",
  "title": "Карамельний нюд на короткій довжині",
  "category": "Нюд",
  "image": "https://images.unsplash.com/photo-1599948128020-9a44505b0d1b?auto=format&fit=crop&w=900&q=85",
  "alt": "Короткий нюдовий манікюр"
}$json$::jsonb, 5, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.reviews where sort_order >= 0;
insert into public.reviews (id, content, sort_order, updated_at)
values
  ('review-1', $json${
  "id": "review-1",
  "name": "Марія К.",
  "rating": 5,
  "text": "Дуже акуратна робота, покриття носилось майже місяць без сколів. Особливо сподобалось, що майстриня пояснює кожен етап і не поспішає.",
  "photo": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80"
}$json$::jsonb, 0, now()),
  ('review-2', $json${
  "id": "review-2",
  "name": "Ірина С.",
  "rating": 5,
  "text": "Прийшла за френчем перед подією, а отримала найніжніший манікюр у житті. Кабінет чистий, інструменти відкривали при мені.",
  "photo": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
}$json$::jsonb, 1, now()),
  ('review-3', $json${
  "id": "review-3",
  "name": "Анна П.",
  "rating": 4.9,
  "text": "Люблю, коли майстер чує побажання. Олена підібрала форму, яка візуально подовжила пальці, і зробила дуже чисте покриття.",
  "photo": ""
}$json$::jsonb, 2, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.promotions where sort_order >= 0;
insert into public.promotions (id, content, sort_order, updated_at)
values
  ('promo-1', $json${
  "id": "promo-1",
  "title": "Знижка на перший візит",
  "description": "Нові клієнтки отримують -10% на манікюр з покриттям або педикюр з покриттям.",
  "badge": "-10%",
  "validUntil": "до 31.12.2026"
}$json$::jsonb, 0, now()),
  ('promo-2', $json${
  "id": "promo-2",
  "title": "Подарункові сертифікати",
  "description": "Елегантний подарунок для подруги, мами або колеги. Номінал можна обрати індивідуально.",
  "badge": "подарунок",
  "validUntil": "постійно"
}$json$::jsonb, 1, now()),
  ('promo-3', $json${
  "id": "promo-3",
  "title": "Програма лояльності",
  "description": "Кожен шостий візит має приємний бонус: дизайн у подарунок або догляд для рук.",
  "badge": "6-й",
  "validUntil": "для постійних клієнток"
}$json$::jsonb, 2, now()),
  ('promo-4', $json${
  "id": "promo-4",
  "title": "Реферальний бонус",
  "description": "Запросіть подругу та отримайте -15% на наступну процедуру після її першого візиту.",
  "badge": "-15%",
  "validUntil": "постійно"
}$json$::jsonb, 3, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.faq where sort_order >= 0;
insert into public.faq (id, content, sort_order, updated_at)
values
  ('faq-1', $json${
  "id": "faq-1",
  "question": "Скільки тримається покриття?",
  "answer": "У середньому покриття носиться 3-4 тижні. Точний термін залежить від стану нігтів, побутових навантажень і правильного домашнього догляду."
}$json$::jsonb, 0, now()),
  ('faq-2', $json${
  "id": "faq-2",
  "question": "Як підготуватись до візиту?",
  "answer": "Не зрізайте кутикулу самостійно напередодні, не знімайте покриття вдома агресивними способами та за можливості надішліть фото бажаного дизайну до візиту."
}$json$::jsonb, 1, now()),
  ('faq-3', $json${
  "id": "faq-3",
  "question": "Скільки триває процедура?",
  "answer": "Манікюр з покриттям зазвичай триває 1,5 години, нарощування — 2,5-3 години, педикюр — близько 1,5 години."
}$json$::jsonb, 2, now()),
  ('faq-4', $json${
  "id": "faq-4",
  "question": "Як записатись?",
  "answer": "Натисніть кнопку «Записатись» і оберіть Telegram або Instagram. У повідомленні вкажіть бажану послугу, дату та зручний час."
}$json$::jsonb, 3, now()),
  ('faq-5', $json${
  "id": "faq-5",
  "question": "Чи стерилізуються інструменти?",
  "answer": "Так. Інструменти проходять дезінфекцію, очищення, стерилізацію та зберігаються в індивідуальних крафт-пакетах до процедури."
}$json$::jsonb, 4, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

delete from public.blog_posts where sort_order >= 0;
insert into public.blog_posts (id, content, sort_order, updated_at)
values
  ('blog-1', $json${
  "id": "blog-1",
  "slug": "yak-prodovzhyty-nosku-pokryttia",
  "title": "Як продовжити носку покриття без сколів",
  "excerpt": "П'ять простих правил домашнього догляду, які допомагають манікюру виглядати охайно довше.",
  "cover": "https://images.unsplash.com/photo-1615900119312-2acd3a71f3aa?auto=format&fit=crop&w=1200&q=85",
  "date": "2026-02-12",
  "readTime": "4 хв читання",
  "content": [
    "Перші 24 години після процедури варто уникати гарячих ванн, сауни та тривалого контакту з водою. Матеріалу потрібен час, щоб стабілізуватися після полімеризації.",
    "Побутову хімію краще використовувати в рукавичках. Це захищає не тільки покриття, а й шкіру рук, яка часто страждає від пересушування.",
    "Олійка для кутикули двічі на день допомагає зберегти охайний вигляд манікюру й підтримує еластичність шкіри навколо нігтя."
  ]
}$json$::jsonb, 0, now()),
  ('blog-2', $json${
  "id": "blog-2",
  "slug": "iak-obraty-formu-nihtiv",
  "title": "Як обрати форму нігтів під свою руку",
  "excerpt": "Мигдаль, квадрат чи овал: що виглядає найгармонійніше на різній довжині пальців.",
  "cover": "https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=1200&q=85",
  "date": "2026-03-04",
  "readTime": "5 хв читання",
  "content": [
    "Форма нігтів має працювати разом із природною лінією пальців. Якщо пальці короткі, м'який овал або мигдаль часто виглядають легше за жорсткий квадрат.",
    "Квадрат добре підходить тим, хто любить чітку геометрію й носить середню довжину. Для коротких нігтів краще обирати м'який квадрат, щоб кути не заважали в побуті.",
    "Перед процедурою майстер оцінює нігтьову пластину, вільний край і ваш стиль життя, а вже потім пропонує форму."
  ]
}$json$::jsonb, 1, now()),
  ('blog-3', $json${
  "id": "blog-3",
  "slug": "sterilnist-u-nail-kabineti",
  "title": "Стерильність у nail-кабінеті: на що звертати увагу",
  "excerpt": "Крафт-пакети, етапи обробки та маленькі деталі, які говорять про професійний сервіс.",
  "cover": "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1200&q=85",
  "date": "2026-03-28",
  "readTime": "6 хв читання",
  "content": [
    "Професійний кабінет має чіткий процес стерилізації: дезінфекція, очищення, сушіння, пакування та стерилізація. Крафт-пакет відкривається безпосередньо перед клієнткою.",
    "Одноразові матеріали не використовуються повторно. Пилки, бафи, рукавички та серветки мають бути новими для кожної процедури.",
    "Не соромтеся ставити питання про обробку інструментів. Майстер, який працює чесно, спокійно пояснить процес."
  ]
}$json$::jsonb, 2, now())
on conflict (id) do update set
  content = excluded.content,
  sort_order = excluded.sort_order,
  updated_at = now();

commit;

-- Done. Now add environment variables in Vercel/local .env and run the Next.js project.