import { z } from "zod";

const requiredText = (label: string) =>
  z.string().min(1, `${label} обов'язкове для заповнення`);

const urlOrPath = (label: string) =>
  z
    .string()
    .min(1, `${label} обов'язкове для заповнення`)
    .refine(
      (value) =>
        value.startsWith("/") ||
        value.startsWith("http://") ||
        value.startsWith("https://") ||
        value.startsWith("viber://"),
      `${label} має бути посиланням або шляхом до файлу`
    );

const optionalUrlOrPath = z
  .string()
  .refine(
    (value) =>
      value === "" ||
      value.startsWith("/") ||
      value.startsWith("http://") ||
      value.startsWith("https://") ||
      value.startsWith("viber://"),
    "Вкажіть коректне посилання або залиште поле порожнім"
  );

const color = (label: string) =>
  z.string().regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, `${label} має бути HEX-кольором`);

export const menuItemSchema = z.object({
  label: requiredText("Назва пункту меню"),
  href: requiredText("Посилання пункту меню")
});

export const siteContentSchema = z.object({
  settings: z.object({
    businessName: requiredText("Назва студії"),
    logoText: requiredText("Текст логотипа"),
    logoMark: requiredText("Монограма логотипа"),
    logoTagline: requiredText("Підпис логотипа"),
    favicon: urlOrPath("Favicon"),
    description: requiredText("Короткий опис")
  }),
  theme: z.object({
    primary: color("Основний колір"),
    blush: color("Рум'яний колір"),
    lavender: color("Лавандовий колір"),
    champagne: color("Шампанський колір"),
    ink: color("Колір тексту"),
    background: color("Колір фону")
  }),
  seo: z.object({
    title: requiredText("SEO-заголовок"),
    description: requiredText("SEO-опис"),
    keywords: requiredText("SEO-ключові слова")
  }),
  menu: z.array(menuItemSchema).min(1, "Додайте хоча б один пункт меню"),
  hero: z.object({
    eyebrow: requiredText("Надзаголовок першого екрана"),
    title: requiredText("Заголовок першого екрана"),
    subtitle: requiredText("Підзаголовок першого екрана"),
    image: urlOrPath("Зображення першого екрана"),
    primaryButtonText: requiredText("Текст основної кнопки"),
    secondaryButtonText: requiredText("Текст другої кнопки"),
    secondaryHref: requiredText("Посилання другої кнопки"),
    stats: z
      .array(
        z.object({
          value: requiredText("Значення факту"),
          label: requiredText("Підпис факту")
        })
      )
      .min(1, "Додайте соціальний доказ")
  }),
  about: z.object({
    name: requiredText("Ім'я майстра"),
    role: requiredText("Роль майстра"),
    photo: urlOrPath("Фото майстра"),
    bio: requiredText("Біографія"),
    story: requiredText("Історія майстра"),
    trustTitle: requiredText("Заголовок блоку довіри"),
    trustPoints: z.array(requiredText("Пункт довіри")).min(1, "Додайте пункт довіри"),
    experience: z
      .array(
        z.object({
          value: requiredText("Показник досвіду"),
          label: requiredText("Підпис досвіду")
        })
      )
      .min(1, "Додайте показник досвіду"),
    certificates: z.array(requiredText("Сертифікат")).min(1, "Додайте сертифікат")
  }),
  services: z
    .array(
      z.object({
        id: requiredText("ID послуги"),
        name: requiredText("Назва послуги"),
        description: requiredText("Опис послуги"),
        price: requiredText("Ціна послуги"),
        duration: requiredText("Тривалість послуги"),
        icon: requiredText("Іконка послуги"),
        image: optionalUrlOrPath
      })
    )
    .min(1, "Додайте хоча б одну послугу"),
  priceCategories: z
    .array(
      z.object({
        id: requiredText("ID категорії"),
        name: requiredText("Назва категорії"),
        items: z
          .array(
            z.object({
              name: requiredText("Назва позиції"),
              price: requiredText("Ціна позиції"),
              duration: requiredText("Тривалість позиції")
            })
          )
          .min(1, "Додайте хоча б одну позицію в категорію")
      })
    )
    .min(1, "Додайте категорію цін"),
  galleryFilters: z.array(requiredText("Фільтр галереї")).min(1, "Додайте фільтри галереї"),
  gallery: z.array(
    z.object({
      id: requiredText("ID роботи"),
      title: requiredText("Назва роботи"),
      category: requiredText("Категорія роботи"),
      image: urlOrPath("Фото роботи"),
      alt: requiredText("Alt-текст фото")
    })
  ),
  reviews: z.array(
    z.object({
      id: requiredText("ID відгуку"),
      name: requiredText("Ім'я клієнтки"),
      rating: z.number().min(1, "Рейтинг має бути від 1").max(5, "Рейтинг має бути до 5"),
      text: requiredText("Текст відгуку"),
      photo: optionalUrlOrPath
    })
  ),
  promotions: z.array(
    z.object({
      id: requiredText("ID акції"),
      title: requiredText("Назва акції"),
      description: requiredText("Опис акції"),
      badge: requiredText("Позначка акції"),
      validUntil: requiredText("Термін дії")
    })
  ),
  faq: z.array(
    z.object({
      id: requiredText("ID FAQ"),
      question: requiredText("Питання"),
      answer: requiredText("Відповідь")
    })
  ),
  blogPosts: z.array(
    z.object({
      id: requiredText("ID статті"),
      slug: requiredText("Slug статті").regex(/^[a-z0-9-]+$/, "Slug має містити латиницю, цифри та дефіси"),
      title: requiredText("Заголовок статті"),
      excerpt: requiredText("Короткий опис статті"),
      cover: urlOrPath("Обкладинка статті"),
      date: requiredText("Дата статті"),
      readTime: requiredText("Час читання"),
      content: z.array(requiredText("Абзац статті")).min(1, "Додайте текст статті")
    })
  ),
  contact: z.object({
    address: requiredText("Адреса"),
    workingHours: requiredText("Графік роботи"),
    phone: requiredText("Телефон"),
    telegram: urlOrPath("Telegram"),
    instagram: urlOrPath("Instagram"),
    tiktok: optionalUrlOrPath,
    whatsapp: optionalUrlOrPath,
    viber: optionalUrlOrPath,
    facebook: optionalUrlOrPath,
    email: z.string().email("Вкажіть коректну електронну пошту"),
    mapEmbed: requiredText("Google-мапа"),
    routeLink: urlOrPath("Посилання маршруту")
  }),
  booking: z.object({
    title: requiredText("Заголовок модального вікна"),
    text: requiredText("Текст модального вікна"),
    telegramButton: requiredText("Кнопка Telegram"),
    instagramButton: requiredText("Кнопка Instagram"),
    note: requiredText("Примітка запису")
  })
});

export const loginSchema = z.object({
  email: z.string().email("Вкажіть коректну електронну пошту"),
  password: z.string().min(6, "Пароль має містити щонайменше 6 символів")
});

export const uploadSchema = z.object({
  fileName: requiredText("Назва файлу")
});
