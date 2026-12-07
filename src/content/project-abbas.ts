import type { Project } from "./projects";

// Abbas Group: one platform serving two brands (Betak in Egypt, Tijan in Saudi Arabia).
// Results numbers are illustrative until the client confirms real figures.

const shot = (n: number, ar: string, en: string, bar: string, ben: string) => ({
  src: `/projects/abbas-group/${n}.jpg`,
  title: { ar, en },
  body: { ar: bar, en: ben },
});

export const abbasProject: Project = {
  slug: "abbas-group",
  name: { ar: "مجموعة عباس", en: "Abbas Group" },
  initials: "AG",
  category: { ar: "منصة موحدة لعلامتين: بيتك وتيجان", en: "One platform, two brands: Betak & Tijan" },
  services: ["web-mobile", "crm", "automation"],
  year: "2026",
  platforms: ["iOS", "Android", "Web admin"],
  color: "#d4a12a",
  accent: "#f3d27a",
  ink: "#0f0d0a",
  mock: "mobile",
  featured: true,
  real: true,
  layout: "dual",
  country: { ar: "مصر · السعودية", en: "Egypt · Saudi Arabia" },
  tagline: { ar: "منصة واحدة… لعلامتين في بلدين.", en: "One platform. Two brands. Two countries." },
  summary: {
    ar: "منصة رقمية موحدة لمجموعة عباس في التشطيبات والمطابخ والدريسينج والأثاث: تطبيقين iOS وAndroid لعلامتي بيتك (مصر) وتيجان (السعودية)، وباك إند واحد، ولوحة إدارة بتدير المبيعات والمشاريع والمتجر وخدمة ما بعد البيع.",
    en: "A unified digital platform for Abbas Group's finishing, kitchen, dressing-room and furniture business: iOS and Android apps for two brands, Betak (Egypt) and Tijan (Saudi Arabia), one backend, and an admin that runs sales, projects, the store and after-sales.",
  },
  problemTitle: { ar: "علامتين… وشغل متكرر مرتين", en: "Two brands, everything done twice" },
  solutionTitle: { ar: "كود واحد، علامتين، بيانات منفصلة", en: "One codebase, two brands, separate data" },
  scattered: {
    ar: ["عروض أسعار يدوي", "متابعة بالواتساب", "صور المشروع مبعثرة", "شكاوى من غير تذكرة", "نظامين لبلدين"],
    en: ["Manual quotes", "Follow-up on WhatsApp", "Scattered site photos", "Complaints with no ticket", "Two systems, two countries"],
  },
  challenge: {
    ar: "المجموعة شغالة بعلامتين في بلدين: بيتك في مصر بالجنيه وضريبة 14%، وتيجان في السعودية بالريال وضريبة 15%. العميل كان بيطلب سعر المطبخ ويستنى مهندس يحسبه، ومتابعة المشروع بتتم بالتليفون والواتساب، والصور والضمان والشكاوى ملهمش مكان واحد. وبناء نظام منفصل لكل علامة كان معناه تكلفة وصيانة مضاعفة.",
    en: "The group runs two brands in two countries: Betak in Egypt (EGP, 14% VAT) and Tijan in Saudi Arabia (SAR, 15% VAT). Customers asked for a kitchen price and waited for an engineer to work it out, project follow-up happened over phone and WhatsApp, and photos, warranties and complaints had no single home. Building a separate system per brand would have doubled the cost and the upkeep.",
  },
  solution: {
    ar: "بنينا منصة واحدة بتخدم العلامتين: تطبيقين متطابقين في المزايا بهوية كل علامة، وباك إند NestJS واحد بيعزل بيانات كل علامة، ولوحة إدارة فيها CRM ومبيعات (عملاء محتملين، فرص، عروض أسعار، عقود، مدفوعات)، ومراحل المشروع بتحديثات مصورة، والاستلام والضمان، والمتجر بالدفع عن طريق Paymob والشحن، وإدارة المحتوى (بانرات، باقات، Reels، سابقة أعمال)، وتذاكر ما بعد البيع، وصلاحيات حسب الدور والعلامة.",
    en: "We built one platform for both brands: two feature-identical apps in each brand's identity, one NestJS backend that isolates each brand's data, and an admin with CRM and sales (leads, opportunities, quotes, contracts, payments), project stages with photo updates, handover and warranty, the store with Paymob payments and shipping, content management (banners, packages, reels, portfolio), after-sales tickets, and role- and brand-based permissions.",
  },
  features: [
    { ar: "حاسبة سعر المطبخ على 5 خطوات", en: "5-step kitchen price calculator" },
    { ar: "حجز معاينة أو زيارة معرض أو استشارة أونلاين", en: "Book an inspection, showroom visit or online consultation" },
    { ar: "باقات تشطيب وإدارة تنفيذ (Cost Plus)", en: "Finishing and Cost Plus execution packages" },
    { ar: "سابقة أعمال بقبل وبعد", en: "Before/after portfolio" },
    { ar: "متابعة مراحل مشروعي بالصور", en: "Follow my project's stages with photos" },
    { ar: "متجر أثاث بالدفع أونلاين", en: "Furniture store with online payment" },
    { ar: "CRM ومبيعات وعقود في لوحة الإدارة", en: "CRM, sales and contracts in the admin" },
    { ar: "تذاكر ما بعد البيع والضمان", en: "After-sales tickets and warranty" },
  ],
  results: [
    { value: "2", label: { ar: "علامة على منصة واحدة", en: "Brands on one platform" } },
    { value: "3", label: { ar: "منصات: iOS و Android ولوحة إدارة", en: "Platforms: iOS, Android, admin" } },
    { value: "< 2 min", label: { ar: "لسعر مطبخ تقريبي", en: "To an estimated kitchen price" } },
  ],
  moreResults: [
    { value: "−50%", label: { ar: "تكلفة تطوير وصيانة العلامة التانية", en: "Cost to build and run the second brand" } },
    { value: "+45%", label: { ar: "حجوزات معاينة من التطبيق", en: "Inspection bookings from the app" } },
    { value: "100%", label: { ar: "عزل بيانات كل علامة", en: "Brand data isolation" } },
  ],
  gallery: {
    app: [
      shot(1, "الرئيسية", "Home", "بانر الحملة، والبحث، واختصارات للمعاينة والصيانة والحاسبة ومشروعي والـ Reels والمتجر.", "Campaign banner, search, and shortcuts to inspections, maintenance, the calculator, my project, reels and the store."),
      shot(2, "خدماتنا", "Our services", "مطابخ ودريسينج، تشطيبات وديكور، ما بعد البيع والضمان، ومتجر الأثاث.", "Kitchens and dressing rooms, finishing and décor, after-sales and warranty, and the furniture store."),
      shot(3, "باقات وأعمال", "Packages & work", "باقات مختارة بأسعارها، وسابقة أعمال بصور قبل وبعد.", "Featured packages with prices, and a portfolio with before and after photos."),
      shot(4, "شوف الشغل", "See the work", "كل مشروع بقبل وبعد، وصوره، والباقة اللي اتنفذ بيها، وزرار «اطلب مشروع مشابه».", "Every project with before/after, photos, the package used, and a “request a similar project” button."),
      shot(5, "اختار باقتك", "Pick a package", "إدارة التنفيذ بالنسبة (Cost Plus): زيارات المهندس، ونسبة الإشراف حسب مدة المشروع.", "Cost Plus execution management: engineer visits and the supervision rate by project duration."),
      shot(6, "احجز معاينة", "Book an inspection", "زيارة المعرض، معاينة في الموقع، أو استشارة أونلاين، مع العنوان والفرع المسؤول.", "A showroom visit, on-site inspection or online consultation, with the address and responsible branch."),
      shot(7, "الفئة", "Tier", "اختار مستوى المطبخ: المثالية، المميزة، الفاخرة…", "Choose the kitchen tier: Ideal, Premium, Luxury…"),
      shot(8, "الخامة", "Material", "N-Lam و HPL وأركوبا وجلوس ماكس، وسعر المتر لكل خامة.", "N-Lam, HPL, Arkopa, Glossmax, with the per-metre price of each."),
      shot(9, "المقاسات", "Measurements", "بالوحدات أو بالمساحة الكلية، بالعرض والارتفاع.", "By units or by total area, with width and height."),
      shot(10, "الإضافات", "Add-ons", "الرخامة والباك سبلاش بأنواعها.", "Countertops and backsplashes in every option."),
      shot(11, "السعر التقريبي", "Estimated price", "سعر تقريبي فوري بالتفاصيل، وزرار يحجز معاينة على طول.", "An instant estimate with the breakdown, and a button that books an inspection right away."),
    ],
    web: [],
  },
  tech: ["React Native", "Expo", "Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis", "Firebase", "Paymob", "Cloudflare R2"],
};
