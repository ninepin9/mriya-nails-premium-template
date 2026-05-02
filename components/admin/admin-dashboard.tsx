"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type DragEvent, type ReactNode } from "react";
import {
  BadgeCheck,
  BookOpenText,
  CalendarHeart,
  Eye,
  FileText,
  GalleryVerticalEnd,
  HelpCircle,
  Home,
  ImagePlus,
  LayoutDashboard,
  ListChecks,
  LogOut,
  MapPin,
  Menu as MenuIcon,
  MessageSquareText,
  Palette,
  Plus,
  Save,
  Sparkles,
  Tag,
  Trash2,
  Upload
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SiteContent } from "@/lib/types";
import { createId, cn } from "@/lib/utils";
import { siteContentSchema } from "@/lib/validators";

type NavItem = {
  id: string;
  label: string;
  icon: ReactNode;
};

type SaveState = "idle" | "saving" | "saved" | "error";

const navItems: NavItem[] = [
  { id: "overview", label: "Огляд", icon: <LayoutDashboard className="h-4 w-4" /> },
  { id: "main", label: "Основне", icon: <Palette className="h-4 w-4" /> },
  { id: "about", label: "Про майстра", icon: <BadgeCheck className="h-4 w-4" /> },
  { id: "services", label: "Послуги", icon: <Sparkles className="h-4 w-4" /> },
  { id: "prices", label: "Ціни", icon: <ListChecks className="h-4 w-4" /> },
  { id: "gallery", label: "Галерея", icon: <GalleryVerticalEnd className="h-4 w-4" /> },
  { id: "reviews", label: "Відгуки", icon: <MessageSquareText className="h-4 w-4" /> },
  { id: "promotions", label: "Акції", icon: <Tag className="h-4 w-4" /> },
  { id: "faq", label: "FAQ", icon: <HelpCircle className="h-4 w-4" /> },
  { id: "blog", label: "Блог", icon: <BookOpenText className="h-4 w-4" /> },
  { id: "contacts", label: "Контакти", icon: <MapPin className="h-4 w-4" /> },
  { id: "booking", label: "Запис", icon: <CalendarHeart className="h-4 w-4" /> }
];

function cloneContent<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function toKey(key: string) {
  return /^\d+$/.test(key) ? Number(key) : key;
}

function getDeep(source: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((target, key) => {
    if (target === null || typeof target !== "object") return undefined;
    return (target as any)[toKey(key)];
  }, source);
}

function setDeep<T>(source: T, path: string, value: unknown): T {
  const copy = cloneContent(source);
  const keys = path.split(".");
  let target: any = copy;

  keys.slice(0, -1).forEach((key) => {
    target = target[toKey(key)];
  });

  target[toKey(keys[keys.length - 1])] = value;
  return copy;
}

export function AdminDashboard({ initialContent }: { initialContent: SiteContent }) {
  const router = useRouter();
  const [draft, setDraft] = useState<SiteContent>(initialContent);
  const [active, setActive] = useState("overview");
  const [preview, setPreview] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [messages, setMessages] = useState<string[]>([]);
  const [mobileNav, setMobileNav] = useState(false);
  const dragIndex = useRef<number | null>(null);

  const stats = useMemo(
    () => [
      { label: "Послуг", value: draft.services.length },
      { label: "Робіт", value: draft.gallery.length },
      { label: "Відгуків", value: draft.reviews.length },
      { label: "Статей", value: draft.blogPosts.length }
    ],
    [draft]
  );

  const updatePath = (path: string, value: unknown) => {
    setDraft((current) => setDeep(current, path, value));
    setSaveState("idle");
  };

  const addItem = (path: string, item: unknown) => {
    const current = getDeep(draft, path);
    if (!Array.isArray(current)) return;
    updatePath(path, [...current, item]);
  };

  const removeItem = (path: string, index: number) => {
    const current = getDeep(draft, path);
    if (!Array.isArray(current)) return;
    updatePath(
      path,
      current.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const moveItem = (path: string, from: number, to: number) => {
    const current = getDeep(draft, path);
    if (!Array.isArray(current) || from === to) return;
    const copy = [...current];
    const [removed] = copy.splice(from, 1);
    copy.splice(to, 0, removed);
    updatePath(path, copy);
  };

  const validateDraft = () => {
    const validation = siteContentSchema.safeParse(draft);
    if (validation.success) {
      setMessages([]);
      return true;
    }
    setMessages(
      validation.error.issues.map((issue) => {
        const place = issue.path.length ? issue.path.join(" → ") : "Контент";
        return `${place}: ${issue.message}`;
      })
    );
    return false;
  };

  const saveContent = async () => {
    setSaveState("saving");
    if (!validateDraft()) {
      setSaveState("error");
      return;
    }

    const response = await fetch("/api/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft)
    });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      setSaveState("error");
      setMessages(data?.errors?.map((item: { path: string; message: string }) => `${item.path}: ${item.message}`) ?? [
        data?.message ?? "Не вдалося зберегти зміни."
      ]);
      return;
    }

    setSaveState("saved");
    setMessages([data?.message ?? "Зміни збережено."]);
    router.refresh();
  };

  const logout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const field = (label: string, path: string, options: { textarea?: boolean; type?: string; hint?: string } = {}) => (
    <Field
      key={path}
      label={label}
      value={getDeep(draft, path)}
      textarea={options.textarea}
      type={options.type}
      hint={options.hint}
      onChange={(value) => updatePath(path, value)}
    />
  );

  return (
    <div className="min-h-screen overflow-x-hidden lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r border-white/70 bg-white/72 p-5 backdrop-blur-xl lg:block">
        <AdminLogo content={draft} />
        <AdminNav active={active} onChange={setActive} />
      </aside>

      <main className="min-w-0 overflow-x-hidden">
        <header className="sticky top-0 z-40 border-b border-white/70 bg-white/72 px-4 py-4 backdrop-blur-xl lg:px-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Панель керування</p>
                <h1 className="premium-title text-3xl font-semibold">{navItems.find((item) => item.id === active)?.label}</h1>
              </div>
              <Button variant="secondary" size="icon" className="lg:hidden" onClick={() => setMobileNav((value) => !value)}>
                <MenuIcon className="h-5 w-5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:flex xl:flex-wrap">
              <Button className="w-full xl:w-auto" variant="secondary" asChild>
                <Link href="/" target="_blank">
                  <Home className="h-4 w-4" />
                  Відкрити сайт
                </Link>
              </Button>
              <Button className="w-full xl:w-auto" variant="secondary" onClick={() => setPreview((value) => !value)}>
                <Eye className="h-4 w-4" />
                Попередній перегляд
              </Button>
              <Button className="w-full xl:w-auto" onClick={saveContent} disabled={saveState === "saving"}>
                <Save className="h-4 w-4" />
                {saveState === "saving" ? "Зберігаємо..." : "Опублікувати зміни"}
              </Button>
              <Button className="w-full xl:w-auto" variant="ghost" onClick={logout}>
                <LogOut className="h-4 w-4" />
                Вийти
              </Button>
            </div>
          </div>
          {mobileNav ? (
            <div className="mt-4 grid gap-2 rounded-[8px] bg-white/70 p-2 lg:hidden">
              {navItems.map((item) => (
                <button
                  key={`${item.id}-mobile`}
                  className={cn(
                    "flex items-center gap-2 rounded-[8px] px-3 py-2 text-left text-sm font-semibold",
                    active === item.id ? "bg-primary text-white" : "hover:bg-primary/10"
                  )}
                  onClick={() => {
                    setActive(item.id);
                    setMobileNav(false);
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
        </header>

        <div className="grid max-w-full gap-6 overflow-hidden p-3 min-[380px]:p-4 lg:p-8 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="min-w-0">
            {messages.length ? (
              <div
                className={cn(
                  "mb-6 rounded-[8px] border p-4 text-sm leading-6",
                  saveState === "saved" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-rose-200 bg-rose-50 text-rose-800"
                )}
              >
                {messages.map((message) => (
                  <p key={message}>{message}</p>
                ))}
              </div>
            ) : null}

            {active === "overview" ? <OverviewPanel stats={stats} content={draft} /> : null}
            {active === "main" ? (
              <Panel title="Основні налаштування" description="Логотип, меню, перший екран, SEO та кольори теми.">
                <FieldGrid>
                  {field("Назва студії", "settings.businessName")}
                  {field("Текст логотипа", "settings.logoText")}
                  {field("Монограма", "settings.logoMark")}
                  {field("Підпис логотипа", "settings.logoTagline")}
                  {field("Фавікон", "settings.favicon")}
                  {field("Короткий опис", "settings.description", { textarea: true })}
                </FieldGrid>

                <SubTitle>Кольори теми</SubTitle>
                <FieldGrid>
                  {field("Основний", "theme.primary", { type: "color" })}
                  {field("Рум'яний", "theme.blush", { type: "color" })}
                  {field("Лавандовий", "theme.lavender", { type: "color" })}
                  {field("Шампанський", "theme.champagne", { type: "color" })}
                  {field("Текст", "theme.ink", { type: "color" })}
                  {field("Фон", "theme.background", { type: "color" })}
                </FieldGrid>

                <SubTitle>Перший екран</SubTitle>
                <ImageUploadControl label="Зображення першого екрана" value={draft.hero.image} onChange={(value) => updatePath("hero.image", value)} />
                <FieldGrid>
                  {field("Надзаголовок", "hero.eyebrow")}
                  {field("Заголовок", "hero.title", { textarea: true })}
                  {field("Підзаголовок", "hero.subtitle", { textarea: true })}
                  {field("Основна кнопка", "hero.primaryButtonText")}
                  {field("Друга кнопка", "hero.secondaryButtonText")}
                  {field("Посилання другої кнопки", "hero.secondaryHref")}
                </FieldGrid>
                <ArraySimpleEditor
                  title="Соціальний доказ"
                  items={draft.hero.stats}
                  render={(item, index) => (
                    <FieldGrid>
                      {field("Значення", `hero.stats.${index}.value`)}
                      {field("Підпис", `hero.stats.${index}.label`)}
                    </FieldGrid>
                  )}
                  onAdd={() => addItem("hero.stats", { value: "10+", label: "показник" })}
                  onRemove={(index) => removeItem("hero.stats", index)}
                />

                <SubTitle>SEO</SubTitle>
                <FieldGrid>
                  {field("SEO-заголовок", "seo.title")}
                  {field("SEO-опис", "seo.description", { textarea: true })}
                  {field("SEO-ключові слова", "seo.keywords", { textarea: true })}
                </FieldGrid>

                <ArraySimpleEditor
                  title="Меню сайту"
                  items={draft.menu}
                  render={(item, index) => (
                    <FieldGrid>
                      {field("Назва", `menu.${index}.label`)}
                      {field("Посилання", `menu.${index}.href`)}
                    </FieldGrid>
                  )}
                  onAdd={() => addItem("menu", { label: "Новий пункт", href: "/" })}
                  onRemove={(index) => removeItem("menu", index)}
                />
              </Panel>
            ) : null}

            {active === "about" ? (
              <Panel title="Про майстра" description="Фото, біографія, історія, досвід, сертифікати та блок довіри.">
                <ImageUploadControl label="Фото майстра" value={draft.about.photo} onChange={(value) => updatePath("about.photo", value)} />
                <FieldGrid>
                  {field("Ім'я", "about.name")}
                  {field("Роль", "about.role")}
                  {field("Біографія", "about.bio", { textarea: true })}
                  {field("Особиста історія", "about.story", { textarea: true })}
                  {field("Заголовок довіри", "about.trustTitle")}
                </FieldGrid>
                <StringList title="Пункти довіри" values={draft.about.trustPoints} path="about.trustPoints" updatePath={updatePath} addItem={addItem} removeItem={removeItem} />
                <ArraySimpleEditor
                  title="Досвід"
                  items={draft.about.experience}
                  render={(item, index) => (
                    <FieldGrid>
                      {field("Значення", `about.experience.${index}.value`)}
                      {field("Підпис", `about.experience.${index}.label`)}
                    </FieldGrid>
                  )}
                  onAdd={() => addItem("about.experience", { value: "1+", label: "новий показник" })}
                  onRemove={(index) => removeItem("about.experience", index)}
                />
                <StringList title="Сертифікати" values={draft.about.certificates} path="about.certificates" updatePath={updatePath} addItem={addItem} removeItem={removeItem} />
              </Panel>
            ) : null}

            {active === "services" ? (
              <Panel title="Послуги" description="Додавайте, редагуйте або видаляйте картки послуг.">
                <div className="grid gap-4">
                  {draft.services.map((service, index) => (
                    <EditorCard key={service.id} title={service.name || "Нова послуга"} onRemove={() => removeItem("services", index)}>
                      <ImageUploadControl label="Фото послуги або залиште іконку" value={service.image} onChange={(value) => updatePath(`services.${index}.image`, value)} optional />
                      <FieldGrid>
                        {field("Ідентифікатор", `services.${index}.id`)}
                        {field("Назва", `services.${index}.name`)}
                        {field("Опис", `services.${index}.description`, { textarea: true })}
                        {field("Ціна", `services.${index}.price`)}
                        {field("Тривалість", `services.${index}.duration`)}
                        {field("Назва іконки Lucide", `services.${index}.icon`, { hint: "Наприклад: Sparkles, HandHeart, Gem." })}
                      </FieldGrid>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("services", { id: createId("service"), name: "Нова послуга", description: "Опис послуги", price: "від 500 грн", duration: "60 хв", icon: "Sparkles", image: "" })}>
                  Додати послугу
                </AddButton>
              </Panel>
            ) : null}

            {active === "prices" ? (
              <Panel title="Ціни" description="Редагуйте категорії прайсу та позиції всередині кожної категорії.">
                <div className="grid gap-5">
                  {draft.priceCategories.map((category, categoryIndex) => (
                    <EditorCard key={category.id} title={category.name} onRemove={() => removeItem("priceCategories", categoryIndex)}>
                      <FieldGrid>
                        {field("Ідентифікатор категорії", `priceCategories.${categoryIndex}.id`)}
                        {field("Назва категорії", `priceCategories.${categoryIndex}.name`)}
                      </FieldGrid>
                      <div className="mt-4 grid gap-3">
                        {category.items.map((item, itemIndex) => (
                          <div key={`${category.id}-${itemIndex}`} className="rounded-[8px] border bg-white/65 p-4">
                            <FieldGrid>
                              {field("Назва позиції", `priceCategories.${categoryIndex}.items.${itemIndex}.name`)}
                              {field("Ціна", `priceCategories.${categoryIndex}.items.${itemIndex}.price`)}
                              {field("Тривалість", `priceCategories.${categoryIndex}.items.${itemIndex}.duration`)}
                            </FieldGrid>
                            <Button className="mt-3" variant="ghost" size="sm" onClick={() => removeItem(`priceCategories.${categoryIndex}.items`, itemIndex)}>
                              <Trash2 className="h-4 w-4" />
                              Видалити позицію
                            </Button>
                          </div>
                        ))}
                        <AddButton onClick={() => addItem(`priceCategories.${categoryIndex}.items`, { name: "Нова позиція", price: "500 грн", duration: "60 хв" })}>
                          Додати позицію
                        </AddButton>
                      </div>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("priceCategories", { id: createId("price"), name: "Нова категорія", items: [{ name: "Нова позиція", price: "500 грн", duration: "60 хв" }] })}>
                  Додати категорію
                </AddButton>
              </Panel>
            ) : null}

            {active === "gallery" ? (
              <Panel title="Галерея" description="Редагуйте фільтри, фото, описи та порядок робіт перетягуванням.">
                <StringList title="Фільтри галереї" values={draft.galleryFilters} path="galleryFilters" updatePath={updatePath} addItem={addItem} removeItem={removeItem} />
                <div className="mt-6 grid gap-4">
                  {draft.gallery.map((item, index) => (
                    <EditorCard
                      key={item.id}
                      title={item.title}
                      onRemove={() => removeItem("gallery", index)}
                      draggable
                      onDragStart={() => {
                        dragIndex.current = index;
                      }}
                      onDragOver={(event) => event.preventDefault()}
                      onDrop={() => {
                        if (dragIndex.current !== null) moveItem("gallery", dragIndex.current, index);
                        dragIndex.current = null;
                      }}
                    >
                      <ImageUploadControl label="Фото роботи" value={item.image} onChange={(value) => updatePath(`gallery.${index}.image`, value)} />
                      <FieldGrid>
                        {field("Ідентифікатор", `gallery.${index}.id`)}
                        {field("Назва роботи", `gallery.${index}.title`)}
                        {field("Категорія", `gallery.${index}.category`)}
                        {field("Опис для зображення", `gallery.${index}.alt`)}
                      </FieldGrid>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("gallery", { id: createId("work"), title: "Нова робота", category: draft.galleryFilters[0] ?? "Нюд", image: "/images/hero-nails.png", alt: "Фото роботи майстра" })}>
                  Додати фото
                </AddButton>
              </Panel>
            ) : null}

            {active === "reviews" ? (
              <Panel title="Відгуки" description="Редагуйте ім'я клієнтки, рейтинг, текст та фото.">
                <div className="grid gap-4">
                  {draft.reviews.map((review, index) => (
                    <EditorCard key={review.id} title={review.name} onRemove={() => removeItem("reviews", index)}>
                      <ImageUploadControl label="Фото клієнтки" value={review.photo} onChange={(value) => updatePath(`reviews.${index}.photo`, value)} optional />
                      <FieldGrid>
                        {field("Ідентифікатор", `reviews.${index}.id`)}
                        {field("Ім'я", `reviews.${index}.name`)}
                        {field("Рейтинг", `reviews.${index}.rating`, { type: "number" })}
                        {field("Текст відгуку", `reviews.${index}.text`, { textarea: true })}
                      </FieldGrid>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("reviews", { id: createId("review"), name: "Нова клієнтка", rating: 5, text: "Текст відгуку українською мовою.", photo: "" })}>
                  Додати відгук
                </AddButton>
              </Panel>
            ) : null}

            {active === "promotions" ? (
              <Panel title="Акції" description="Створюйте комерційні пропозиції, бонуси та сертифікати.">
                <div className="grid gap-4">
                  {draft.promotions.map((promo, index) => (
                    <EditorCard key={promo.id} title={promo.title} onRemove={() => removeItem("promotions", index)}>
                      <FieldGrid>
                        {field("Ідентифікатор", `promotions.${index}.id`)}
                        {field("Назва", `promotions.${index}.title`)}
                        {field("Опис", `promotions.${index}.description`, { textarea: true })}
                        {field("Позначка", `promotions.${index}.badge`)}
                        {field("Термін дії", `promotions.${index}.validUntil`)}
                      </FieldGrid>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("promotions", { id: createId("promo"), title: "Нова акція", description: "Опис пропозиції", badge: "-10%", validUntil: "до кінця місяця" })}>
                  Додати акцію
                </AddButton>
              </Panel>
            ) : null}

            {active === "faq" ? (
              <Panel title="FAQ" description="Питання та відповіді, які знімають заперечення перед записом.">
                <div className="grid gap-4">
                  {draft.faq.map((faq, index) => (
                    <EditorCard key={faq.id} title={faq.question} onRemove={() => removeItem("faq", index)}>
                      <FieldGrid>
                        {field("Ідентифікатор", `faq.${index}.id`)}
                        {field("Питання", `faq.${index}.question`)}
                        {field("Відповідь", `faq.${index}.answer`, { textarea: true })}
                      </FieldGrid>
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("faq", { id: createId("faq"), question: "Нове питання?", answer: "Відповідь українською мовою." })}>
                  Додати питання
                </AddButton>
              </Panel>
            ) : null}

            {active === "blog" ? (
              <Panel title="Блог" description="SEO-статті, обкладинки, уривки та повний текст.">
                <div className="grid gap-4">
                  {draft.blogPosts.map((post, index) => (
                    <EditorCard key={post.id} title={post.title} onRemove={() => removeItem("blogPosts", index)}>
                      <ImageUploadControl label="Обкладинка" value={post.cover} onChange={(value) => updatePath(`blogPosts.${index}.cover`, value)} />
                      <FieldGrid>
                        {field("Ідентифікатор", `blogPosts.${index}.id`)}
                        {field("Посилання статті", `blogPosts.${index}.slug`)}
                        {field("Заголовок", `blogPosts.${index}.title`)}
                        {field("Короткий опис", `blogPosts.${index}.excerpt`, { textarea: true })}
                        {field("Дата", `blogPosts.${index}.date`)}
                        {field("Час читання", `blogPosts.${index}.readTime`)}
                      </FieldGrid>
                      <StringList title="Абзаци статті" values={post.content} path={`blogPosts.${index}.content`} updatePath={updatePath} addItem={addItem} removeItem={removeItem} textarea />
                    </EditorCard>
                  ))}
                </div>
                <AddButton onClick={() => addItem("blogPosts", { id: createId("blog"), slug: "nova-stattya", title: "Нова стаття", excerpt: "Короткий опис статті.", cover: "/images/hero-nails.png", date: "2026-04-28", readTime: "4 хв читання", content: ["Перший абзац статті українською мовою."] })}>
                  Додати статтю
                </AddButton>
              </Panel>
            ) : null}

            {active === "contacts" ? (
              <Panel title="Контакти" description="Адреса, години, телефон, соцмережі, email, мапа та маршрут.">
                <FieldGrid>
                  {field("Адреса", "contact.address")}
                  {field("Графік роботи", "contact.workingHours")}
                  {field("Телефон", "contact.phone")}
                  {field("Telegram", "contact.telegram")}
                  {field("Instagram", "contact.instagram")}
                  {field("TikTok", "contact.tiktok")}
                  {field("WhatsApp", "contact.whatsapp")}
                  {field("Viber", "contact.viber")}
                  {field("Facebook", "contact.facebook")}
                  {field("Електронна пошта", "contact.email")}
                  {field("Google-мапа iframe або посилання", "contact.mapEmbed", { textarea: true })}
                  {field("Посилання маршруту", "contact.routeLink", { textarea: true })}
                </FieldGrid>
              </Panel>
            ) : null}

            {active === "booking" ? (
              <Panel title="Модальне вікно запису" description="Кнопка «Записатись» відкриває тільки Telegram та Instagram без складної форми.">
                <FieldGrid>
                  {field("Заголовок", "booking.title")}
                  {field("Текст", "booking.text", { textarea: true })}
                  {field("Кнопка Telegram", "booking.telegramButton")}
                  {field("Кнопка Instagram", "booking.instagramButton")}
                  {field("Примітка", "booking.note", { textarea: true })}
                </FieldGrid>
              </Panel>
            ) : null}
          </div>

          <aside className={cn("xl:block", preview ? "block" : "hidden")}>
            <PreviewPanel content={draft} />
          </aside>
        </div>
      </main>
    </div>
  );
}

function AdminLogo({ content }: { content: SiteContent }) {
  return (
    <div className="mb-7 flex items-center gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
        {content.settings.logoMark}
      </span>
      <div>
        <p className="premium-title text-2xl font-semibold">{content.settings.logoText}</p>
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">адмін-панель</p>
      </div>
    </div>
  );
}

function AdminNav({ active, onChange }: { active: string; onChange: (id: string) => void }) {
  return (
    <nav className="grid gap-1">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={cn(
            "flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-left text-sm font-semibold transition",
            active === item.id ? "bg-primary text-white shadow-soft" : "text-foreground/75 hover:bg-primary/10 hover:text-primary"
          )}
          onClick={() => onChange(item.id)}
        >
          {item.icon}
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function Panel({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="min-w-0 rounded-[8px] border bg-white/78 p-4 shadow-soft sm:p-6">
      <div className="mb-6">
        <h2 className="premium-title text-3xl font-semibold">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      <div className="grid gap-6">{children}</div>
    </section>
  );
}

function SubTitle({ children }: { children: ReactNode }) {
  return <h3 className="border-t pt-6 text-base font-bold uppercase tracking-[0.14em] text-primary">{children}</h3>;
}

function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid min-w-0 gap-4 md:grid-cols-2">{children}</div>;
}

function Field({
  label,
  value,
  onChange,
  textarea,
  type = "text",
  hint
}: {
  label: string;
  value: unknown;
  onChange: (value: string | number) => void;
  textarea?: boolean;
  type?: string;
  hint?: string;
}) {
  const normalized = typeof value === "number" ? value : String(value ?? "");

  return (
    <div className="grid min-w-0 gap-2">
      <Label>{label}</Label>
      {textarea ? (
        <Textarea value={String(normalized)} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <Input
          type={type}
          value={normalized}
          onChange={(event) => onChange(type === "number" ? Number(event.target.value) : event.target.value)}
        />
      )}
      {hint ? <p className="text-xs leading-5 text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

function ImageUploadControl({
  label,
  value,
  onChange,
  optional = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  optional?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });
    const data = await response.json().catch(() => null);
    setUploading(false);

    if (!response.ok) {
      setError(data?.message ?? "Не вдалося завантажити зображення.");
      return;
    }

    onChange(data.url);
  };

  return (
    <div className="min-w-0 rounded-[8px] border bg-white/62 p-3 min-[380px]:p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-[8px] bg-primary/10">
          {value ? (
            <Image src={value} alt={label} fill sizes="96px" className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-primary">
              <ImagePlus className="h-7 w-7" />
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <Label>{label}</Label>
          <Input className="mt-2" value={value} placeholder={optional ? "Можна залишити порожнім" : ""} onChange={(event) => onChange(event.target.value)} />
          <div className="mt-3 flex flex-wrap gap-2">
            <label className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-white transition hover:shadow-soft">
              <Upload className="h-4 w-4" />
              {uploading ? "Завантажуємо..." : "Завантажити"}
              <input type="file" accept="image/*" className="hidden" onChange={(event) => upload(event.target.files?.[0] ?? null)} />
            </label>
            <Button variant="secondary" size="sm" onClick={() => onChange("")}>
              Очистити
            </Button>
          </div>
          {error ? <p className="mt-2 text-sm text-rose-600">{error}</p> : null}
        </div>
      </div>
    </div>
  );
}

function EditorCard({
  title,
  children,
  onRemove,
  draggable,
  onDragStart,
  onDragOver,
  onDrop
}: {
  title: string;
  children: ReactNode;
  onRemove: () => void;
  draggable?: boolean;
  onDragStart?: () => void;
  onDragOver?: (event: DragEvent<HTMLDivElement>) => void;
  onDrop?: () => void;
}) {
  return (
    <div
      className={cn("rounded-[8px] border bg-white/62 p-4", draggable && "cursor-grab active:cursor-grabbing")}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h3 className="min-w-0 truncate font-semibold">{title}</h3>
        <Button variant="ghost" size="sm" onClick={onRemove}>
          <Trash2 className="h-4 w-4" />
          Видалити
        </Button>
      </div>
      <div className="grid gap-4">{children}</div>
    </div>
  );
}

function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <Button className="w-full sm:w-auto" variant="secondary" onClick={onClick}>
      <Plus className="h-4 w-4" />
      {children}
    </Button>
  );
}

function ArraySimpleEditor<T>({
  title,
  items,
  render,
  onAdd,
  onRemove
}: {
  title: string;
  items: T[];
  render: (item: T, index: number) => ReactNode;
  onAdd: () => void;
  onRemove: (index: number) => void;
}) {
  return (
    <div className="grid gap-3">
      <SubTitle>{title}</SubTitle>
      {items.map((item, index) => (
        <div key={index} className="rounded-[8px] border bg-white/62 p-4">
          {render(item, index)}
          <Button className="mt-3" variant="ghost" size="sm" onClick={() => onRemove(index)}>
            <Trash2 className="h-4 w-4" />
            Видалити
          </Button>
        </div>
      ))}
      <AddButton onClick={onAdd}>Додати</AddButton>
    </div>
  );
}

function StringList({
  title,
  values,
  path,
  updatePath,
  addItem,
  removeItem,
  textarea
}: {
  title: string;
  values: string[];
  path: string;
  updatePath: (path: string, value: unknown) => void;
  addItem: (path: string, item: unknown) => void;
  removeItem: (path: string, index: number) => void;
  textarea?: boolean;
}) {
  return (
    <div className="grid gap-3">
      <SubTitle>{title}</SubTitle>
      {values.map((value, index) => (
        <div key={`${path}-${index}`} className="flex flex-col gap-2 rounded-[8px] border bg-white/62 p-3 sm:flex-row">
          {textarea ? (
            <Textarea value={value} onChange={(event) => updatePath(`${path}.${index}`, event.target.value)} />
          ) : (
            <Input value={value} onChange={(event) => updatePath(`${path}.${index}`, event.target.value)} />
          )}
          <Button variant="ghost" size="sm" onClick={() => removeItem(path, index)}>
            <Trash2 className="h-4 w-4" />
            Видалити
          </Button>
        </div>
      ))}
      <AddButton onClick={() => addItem(path, textarea ? "Новий абзац українською мовою." : "Новий пункт")}>
        Додати
      </AddButton>
    </div>
  );
}

function OverviewPanel({ stats, content }: { stats: { label: string; value: number }[]; content: SiteContent }) {
  return (
    <section className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[8px] border bg-white/78 p-5 shadow-soft">
            <p className="text-sm font-semibold text-muted-foreground">{stat.label}</p>
            <p className="premium-title mt-2 text-4xl font-semibold text-primary">{stat.value}</p>
          </div>
        ))}
      </div>
      <Panel title="Швидкий стан шаблону" description="Основні блоки підготовлені до продажу та редагування покупцем.">
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Контент" text="Усі тексти українською, без шаблонної порожньої риби, із готовими SEO-полями." icon={<FileText className="h-5 w-5" />} />
          <InfoCard title="Запис" text="CTA відкриває красиву модалку з Telegram та Instagram." icon={<CalendarHeart className="h-5 w-5" />} />
          <InfoCard title="Мапа" text="Google-мапа та контактна картка показуються над футером на всіх сторінках." icon={<MapPin className="h-5 w-5" />} />
        </div>
        <div className="rounded-[8px] border bg-white/65 p-5">
          <p className="text-sm font-semibold text-primary">Поточний SEO-заголовок</p>
          <p className="mt-2 text-lg font-semibold">{content.seo.title}</p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{content.seo.description}</p>
        </div>
      </Panel>
    </section>
  );
}

function InfoCard({ title, text, icon }: { title: string; text: string; icon: ReactNode }) {
  return (
    <div className="rounded-[8px] border bg-white/65 p-5">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">{icon}</div>
      <p className="font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
    </div>
  );
}

function PreviewPanel({ content }: { content: SiteContent }) {
  return (
    <div className="sticky top-28 overflow-hidden rounded-[8px] border bg-white/82 shadow-soft">
      <div className="border-b p-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Попередній перегляд</p>
        <h2 className="premium-title mt-1 text-2xl font-semibold">{content.settings.businessName}</h2>
      </div>
      <div className="p-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[8px]">
          <Image src={content.hero.image} alt={content.hero.title} fill sizes="360px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2e2027]/78 to-transparent" />
          <div className="absolute bottom-0 p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">{content.hero.eyebrow}</p>
            <p className="premium-title mt-1 text-2xl font-semibold leading-tight">{content.hero.title}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {Object.entries(content.theme).slice(0, 6).map(([key, color]) => (
            <div key={key} className="h-10 rounded-[8px] border" style={{ backgroundColor: color }} title={key} />
          ))}
        </div>
        <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
          <p><span className="font-semibold text-foreground">Послуг:</span> {content.services.length}</p>
          <p><span className="font-semibold text-foreground">Фото в галереї:</span> {content.gallery.length}</p>
          <p><span className="font-semibold text-foreground">Публікацій блогу:</span> {content.blogPosts.length}</p>
          <p><span className="font-semibold text-foreground">Запис:</span> Telegram + Instagram</p>
        </div>
      </div>
    </div>
  );
}
