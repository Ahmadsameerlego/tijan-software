export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ar";

export const isLocale = (v: string): v is Locale =>
  (locales as readonly string[]).includes(v);

/** A bilingual string. */
export type T = { ar: string; en: string };
export type TList = { ar: string[]; en: string[] };

export const dir = (l: Locale) => (l === "ar" ? "rtl" : "ltr");

export const href = (l: Locale, path = "") =>
  `/${l}${path === "/" ? "" : path}`;

export const ui = {
  nav: {
    home: { ar: "الرئيسية", en: "Home" },
    services: { ar: "الخدمات", en: "Services" },
    work: { ar: "أعمالنا", en: "Work" },
    about: { ar: "من نحن", en: "About" },
    contact: { ar: "تواصل معنا", en: "Contact" },
    cta: { ar: "ابدأ مشروعك", en: "Start a project" },
    switchLang: { ar: "English", en: "العربية" },
  },
  common: {
    learnMore: { ar: "اعرف المزيد", en: "Learn more" },
    viewProject: { ar: "شاهد المشروع", en: "View case study" },
    allServices: { ar: "كل الخدمات", en: "All services" },
    allWork: { ar: "كل المشاريع", en: "All projects" },
    bookCall: { ar: "احجز استشارة مجانية", en: "Book a free consultation" },
    talkToUs: { ar: "تحدث مع خبير", en: "Talk to an expert" },
    whatsapp: { ar: "واتساب", en: "WhatsApp" },
    back: { ar: "رجوع", en: "Back" },
  },
} as const;

export const tr = (v: T, l: Locale) => v[l];
