export type MenuItem = {
  label: string;
  href: string;
};

export type ThemeSettings = {
  primary: string;
  blush: string;
  lavender: string;
  champagne: string;
  ink: string;
  background: string;
};

export type SiteSettings = {
  businessName: string;
  logoText: string;
  logoMark: string;
  logoTagline: string;
  favicon: string;
  description: string;
};

export type SeoSettings = {
  title: string;
  description: string;
  keywords: string;
};

export type HeroStat = {
  value: string;
  label: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  secondaryHref: string;
  stats: HeroStat[];
};

export type AboutContent = {
  name: string;
  role: string;
  photo: string;
  bio: string;
  story: string;
  trustTitle: string;
  trustPoints: string[];
  experience: HeroStat[];
  certificates: string[];
};

export type Service = {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  icon: string;
  image: string;
};

export type PriceItem = {
  name: string;
  price: string;
  duration: string;
};

export type PriceCategory = {
  id: string;
  name: string;
  items: PriceItem[];
};

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  text: string;
  photo: string;
};

export type Promotion = {
  id: string;
  title: string;
  description: string;
  badge: string;
  validUntil: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  readTime: string;
  content: string[];
};

export type ContactContent = {
  address: string;
  workingHours: string;
  phone: string;
  telegram: string;
  instagram: string;
  tiktok: string;
  whatsapp: string;
  viber: string;
  facebook: string;
  email: string;
  mapEmbed: string;
  routeLink: string;
};

export type BookingContent = {
  title: string;
  text: string;
  telegramButton: string;
  instagramButton: string;
  note: string;
};

export type SiteContent = {
  settings: SiteSettings;
  theme: ThemeSettings;
  seo: SeoSettings;
  menu: MenuItem[];
  hero: HeroContent;
  about: AboutContent;
  services: Service[];
  priceCategories: PriceCategory[];
  galleryFilters: string[];
  gallery: GalleryItem[];
  reviews: Review[];
  promotions: Promotion[];
  faq: FaqItem[];
  blogPosts: BlogPost[];
  contact: ContactContent;
  booking: BookingContent;
};
