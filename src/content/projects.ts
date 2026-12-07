import type { T } from "@/lib/i18n";

// NOTE: mock case studies. Replace with real project data and screenshots.

export type Project = {
  slug: string;
  name: T;
  initials: string;
  category: T;
  services: string[];
  year: string;
  platforms: string[];
  /** visual identity for the generated mockups */
  color: string;
  accent: string;
  mock: "mobile" | "web" | "dashboard";
  featured: boolean;
  summary: T;
  challenge: T;
  solution: T;
  features: T[];
  results: { value: string; label: T }[];
  tech: string[];
  /** real case study extras */
  real?: boolean;
  client?: T;
  country?: T;
  tagline?: T;
  logo?: string;
  links?: { web?: string; ios?: string; android?: string };
  moreResults?: { value: string; label: T }[];
  gallery?: {
    app: { src: string; title: T; body: T }[];
    web: { src: string; title: T }[];
  };
};

export const projects: Project[] = [
  {
    slug: "fen-dah",
    name: { ar: "فين ده", en: "Fen Dah" },
    initials: "فين",
    category: { ar: "أول ماركت بليس للأثاث في مصر", en: "Egypt's first furniture marketplace" },
    services: ["web-mobile", "automation"],
    year: "2025",
    platforms: ["iOS", "Android", "Web"],
    color: "#ec5b2b",
    accent: "#ff9a6b",
    mock: "mobile",
    featured: true,
    real: true,
    client: { ar: "محمود نبيل", en: "Mahmoud Nabil" },
    country: { ar: "مصر", en: "Egypt" },
    tagline: { ar: "دوّر. قارن. قرّر.", en: "Search. Compare. Decide." },
    logo: "/projects/fendah/logo.png",
    links: {
      web: "https://fendah.com/",
      ios: "https://apps.apple.com/eg/app/fen-dah/id6810156497",
      android: "https://play.google.com/store/apps/details?id=com.findeh.app",
    },
    summary: {
      ar: "منصة واحدة تجمع معارض ومصانع الأثاث والمطابخ والدريسينج في مصر: منتجاتهم وعروضهم وفيديوهاتهم، ومعاها سوق للأثاث المستعمل، على الموقع وتطبيقات iOS وAndroid.",
      en: "One platform bringing Egypt's furniture showrooms, factories, kitchen and dressing makers together: their products, offers and video reels, plus a used-furniture market, on web, iOS and Android.",
    },
    challenge: {
      ar: "سوق الأثاث في مصر ضخم لكنه مشتت: آلاف المعارض والورش في دمياط والقاهرة والمحافظات، وكل واحد بيعرض شغله على صفحة فيسبوك أو جروب واتساب. العميل بيلف بين عشرات الصفحات عشان يقارن الأسعار والخامات، والمعارض الصغيرة مش لاقية طريقة توصل بيها لعملاء جدد، والأثاث المستعمل بيتباع من غير أي ثقة أو تنظيم.",
      en: "Egypt's furniture market is huge but scattered: thousands of showrooms and workshops across Damietta, Cairo and the governorates, each selling through a Facebook page or WhatsApp group. Buyers hop between dozens of pages to compare prices and materials, small showrooms struggle to reach new customers, and used furniture changes hands with no trust or structure.",
    },
    solution: {
      ar: "بنينا ماركت بليس متكامل يجمع كل الشركات في مكان واحد: صفحة لكل معرض فيها منتجاته وعروضه وفيديوهاته ومتابعينه وتقييماته، وبحث وفلترة حسب القسم والمدينة، ونظام Reels قصير يعرض المعارض من جوه، وقسم للأثاث المستعمل وطلبات التفصيل (شغل العمولة)، وتواصل مباشر بالواتساب أو الاتصال من أي منتج. وورا كل ده لوحة تحكم للمعارض وأتمتة لتسجيل الشركاء ومراجعة الإعلانات والإشعارات.",
      en: "We built a complete marketplace that brings every company into one place: a page per showroom with its products, offers, reels, followers and ratings; search and filters by category and city; a short-video Reels system that takes buyers inside showrooms; a used-furniture section and custom-order requests; and one-tap WhatsApp or call from any product. Behind it sits a showroom dashboard and automation for partner onboarding, ad moderation and notifications.",
    },
    features: [
      { ar: "دليل المعارض والمصانع حسب القسم والمدينة", en: "Showroom & factory directory by category and city" },
      { ar: "نظام Reels لفيديوهات المعارض", en: "Reels for showroom videos" },
      { ar: "عروض وخصومات يومية", en: "Daily offers & discounts" },
      { ar: "سوق الأثاث المستعمل", en: "Used-furniture market" },
      { ar: "طلبات تفصيل الأثاث (شغل عمولة)", en: "Custom furniture requests" },
      { ar: "تواصل فوري بالواتساب والاتصال", en: "One-tap WhatsApp & call" },
      { ar: "شراء أونلاين والدفع عند الاستلام", en: "Online checkout, cash on delivery" },
      { ar: "لوحة تحكم للمعارض والشركاء", en: "Showroom & partner dashboard" },
    ],
    results: [
      { value: "170+", label: { ar: "معرض ومصنع", en: "Showrooms & factories" } },
      { value: "10K+", label: { ar: "موديل أثاث", en: "Furniture models" } },
      { value: "8", label: { ar: "أقسام رئيسية", en: "Main categories" } },
    ],
    moreResults: [
      { value: "+65%", label: { ar: "استفسارات أكثر للمعارض عبر واتساب", en: "More WhatsApp inquiries for showrooms" } },
      { value: "3x", label: { ar: "وقت تصفح أطول مع الـ Reels", en: "Longer sessions with Reels" } },
      { value: "27", label: { ar: "محافظة يوصلها الشحن", en: "Governorates with delivery" } },
    ],
    gallery: {
      app: [
        { src: "/projects/fendah/fin1.webp", title: { ar: "كل اللي بيتك محتاجه في مكان واحد", en: "Everything your home needs, in one place" }, body: { ar: "تجربة دخول بسيطة، أو تصفح كزائر من غير حساب.", en: "A simple sign-in, or browse as a guest with no account." } },
        { src: "/projects/fendah/fin2.webp", title: { ar: "دليل المعارض", en: "The showroom directory" }, body: { ar: "اكتشف أفضل معارض الأثاث والديكور في مكان واحد، وفلتر حسب القسم والمدينة والتقييم.", en: "Discover the best furniture and décor showrooms in one place, filtered by category, city and rating." } },
        { src: "/projects/fendah/fin3.webp", title: { ar: "منتجات من كل المعارض", en: "Products from every showroom" }, body: { ar: "آلاف الموديلات من غرف النوم للمطابخ والدريسينج، بأسعارها وخاماتها وصاحبها.", en: "Thousands of models from bedrooms to kitchens and dressing rooms, with prices, materials and makers." } },
        { src: "/projects/fendah/fin4.webp", title: { ar: "عروض الشركات القريبة", en: "Offers from nearby companies" }, body: { ar: "عروض وخصومات المعارض بتظهر أول ما تفتح التطبيق، ومعاها الشركات المعتمدة في مدينتك.", en: "Showroom deals surface the moment you open the app, alongside verified companies in your city." } },
        { src: "/projects/fendah/fin5.webp", title: { ar: "صفحة لكل معرض", en: "A home for every showroom" }, body: { ar: "منتجات، فيديوهات، عروض، وظائف، متابعين وتقييمات، وروابط السوشيال كلها في صفحة واحدة.", en: "Products, videos, offers, jobs, followers, ratings and socials, all on one page." } },
        { src: "/projects/fendah/fin6.webp", title: { ar: "Reels الأثاث", en: "Furniture Reels" }, body: { ar: "فيديوهات قصيرة بتدخّلك جوه المعرض، وتقدر تتابع وتعجب وتكلم المعرض بالواتساب من نفس الفيديو.", en: "Short videos that take you inside the showroom; follow, like and WhatsApp the showroom from the video itself." } },
        { src: "/projects/fendah/fin7.webp", title: { ar: "من المنتج للمعرض بلمسة", en: "From product to showroom in one tap" }, body: { ar: "تفاصيل المنتج والسعر قبل وبعد الخصم، وتواصل مباشر مع المعرض بالواتساب أو الاتصال.", en: "Product details with before/after pricing, and a direct line to the showroom by WhatsApp or call." } },
      ],
      web: [
        { src: "/projects/fendah/fin9.png", title: { ar: "متجر فين ده: كل المنتجات بخصوماتها", en: "The Fen Dah store: every product and deal" } },
        { src: "/projects/fendah/fin8.png", title: { ar: "إتمام الطلب والدفع عند الاستلام لكل المحافظات", en: "Checkout with cash on delivery nationwide" } },
      ],
    },
    tech: ["React Native", "React", "Next.js", "Node.js", "NestJS", "MongoDB", "Firebase"],
  },
  {
    slug: "tibra-gold",
    name: { ar: "تبرة جولد", en: "Tibra Gold" },
    initials: "TG",
    category: { ar: "منصة تداول وتجارة ذهب", en: "Gold trading & e-commerce" },
    services: ["web-mobile", "erp"],
    year: "2025",
    platforms: ["iOS", "Android", "Web"],
    color: "#b8860b",
    accent: "#f7cf6b",
    mock: "mobile",
    featured: true,
    summary: {
      ar: "منصة لشراء وبيع وادخار الذهب بأسعار لحظية، مع متجر مشغولات ذهبية وربط كامل بنظام المخزون والفروع.",
      en: "A platform to buy, sell and save gold at live prices, with a jewelry store fully connected to inventory and branches.",
    },
    challenge: {
      ar: "تسعير يدوي يتغير كل دقيقة، ومخزون موزع على فروع متعددة بدون رؤية موحدة.",
      en: "Manual pricing that changes by the minute, and inventory spread across branches with no unified view.",
    },
    solution: {
      ar: "تطبيق بأسعار لحظية مرتبطة بالبورصة العالمية، محفظة ذهب رقمية، ومتجر مرتبط بنظام ERP يدير المخزون بالوزن والعيار والفرع.",
      en: "An app with live prices linked to global markets, a digital gold wallet, and a store wired to an ERP that manages stock by weight, karat and branch.",
    },
    features: [
      { ar: "أسعار ذهب لحظية", en: "Live gold prices" },
      { ar: "محفظة ادخار ذهب", en: "Gold savings wallet" },
      { ar: "متجر مشغولات", en: "Jewelry store" },
      { ar: "مخزون بالوزن والعيار", en: "Inventory by weight & karat" },
      { ar: "فواتير إلكترونية متوافقة", en: "Compliant e-invoices" },
    ],
    results: [
      { value: "50K+", label: { ar: "مستخدم في ٣ أشهر", en: "Users in 3 months" } },
      { value: "+180%", label: { ar: "نمو المبيعات الرقمية", en: "Digital sales growth" } },
      { value: "12", label: { ar: "فرع مرتبط", en: "Branches connected" } },
    ],
    tech: ["React Native", "Laravel", "Odoo", "WebSockets", "AWS"],
  },
  {
    slug: "tail",
    name: { ar: "تيل", en: "Tail" },
    initials: "Tail",
    category: { ar: "منصة رعاية الحيوانات الأليفة", en: "Pet care platform" },
    services: ["web-mobile", "crm", "financial-consulting"],
    year: "2024",
    platforms: ["iOS", "Android"],
    color: "#0f9d8a",
    accent: "#5eead4",
    mock: "mobile",
    featured: true,
    summary: {
      ar: "تطبيق يجمع كل ما يحتاجه الحيوان الأليف: بيطري، تجميل، فندقة، ومتجر مستلزمات، مع ملف صحي كامل لكل حيوان.",
      en: "An app bringing together everything a pet needs: vets, grooming, boarding and supplies, with a full health record for every pet.",
    },
    challenge: {
      ar: "سوق ناشئ ومجزأ، وأصحاب الحيوانات يعتمدون على حسابات إنستغرام وواتساب للحجز.",
      en: "A young, fragmented market where pet owners relied on Instagram and WhatsApp to book.",
    },
    solution: {
      ar: "تطبيق للمستخدمين وآخر للعيادات، مع CRM لإدارة المواعيد والتذكيرات، وتولّى فريقنا المالي حسابات الشركة منذ التأسيس.",
      en: "A consumer app and a clinic app with a CRM for appointments and reminders, while our finance team has run the company's books since founding.",
    },
    features: [
      { ar: "ملف صحي وتطعيمات", en: "Health & vaccination records" },
      { ar: "حجز بيطري وتجميل", en: "Vet & grooming booking" },
      { ar: "متجر مستلزمات", en: "Supplies store" },
      { ar: "تذكيرات ذكية", en: "Smart reminders" },
    ],
    results: [
      { value: "40K+", label: { ar: "حيوان مسجل", en: "Pets registered" } },
      { value: "120+", label: { ar: "عيادة شريكة", en: "Partner clinics" } },
      { value: "x3", label: { ar: "نمو الحجوزات", en: "Booking growth" } },
    ],
    tech: ["Flutter", "Firebase", "Node.js", "HubSpot"],
  },
  {
    slug: "abbas-group",
    name: { ar: "مجموعة عباس", en: "Abbas Group" },
    initials: "AG",
    category: { ar: "نظام ERP لمجموعة قابضة", en: "Group-wide ERP" },
    services: ["erp", "automation", "financial-consulting"],
    year: "2024",
    platforms: ["Web", "Mobile"],
    color: "#7c3aed",
    accent: "#c4b5fd",
    mock: "dashboard",
    featured: true,
    summary: {
      ar: "نظام ERP موحد لمجموعة قابضة تضم خمس شركات في المقاولات والتجارة والعقار، مع لوحة تنفيذية لحظية لمجلس الإدارة.",
      en: "A unified ERP for a holding group of five companies across contracting, trading and real estate, with a live executive board dashboard.",
    },
    challenge: {
      ar: "خمس شركات بخمسة أنظمة مختلفة وجداول Excel، وتقارير المجموعة تستغرق أسبوعًا لإعدادها.",
      en: "Five companies on five different systems and spreadsheets; group reports took a week to prepare.",
    },
    solution: {
      ar: "ERP متعدد الشركات بدليل حسابات موحد، توحيد قوائم مالية آلي، ودورات موافقة رقمية، مع إعادة هيكلة مالية بالكامل من فريق الاستشارات.",
      en: "A multi-company ERP with a unified chart of accounts, automatic consolidation and digital approvals, plus a full financial restructuring by our consulting team.",
    },
    features: [
      { ar: "تعدد الشركات والعملات", en: "Multi-company, multi-currency" },
      { ar: "توحيد القوائم المالية", en: "Financial consolidation" },
      { ar: "إدارة المشاريع والمقاولات", en: "Project & contract management" },
      { ar: "موافقات رقمية", en: "Digital approvals" },
      { ar: "لوحة تنفيذية", en: "Executive dashboard" },
    ],
    results: [
      { value: "5", label: { ar: "شركات في نظام واحد", en: "Companies, one system" } },
      { value: "5 min", label: { ar: "تقارير المجموعة بدل أسبوع", en: "Group reports, down from a week" } },
      { value: "-40%", label: { ar: "تكاليف تشغيلية", en: "Operating costs" } },
    ],
    tech: ["Odoo", "Python", "PostgreSQL", "Power BI"],
  },
  {
    slug: "nakhla-logistics",
    name: { ar: "نخلة للخدمات اللوجستية", en: "Nakhla Logistics" },
    initials: "NL",
    category: { ar: "إدارة أساطيل وتوصيل", en: "Fleet & delivery management" },
    services: ["web-mobile", "automation"],
    year: "2025",
    platforms: ["Web", "Android"],
    color: "#ea580c",
    accent: "#fdba74",
    mock: "dashboard",
    featured: false,
    summary: {
      ar: "منصة لإدارة أسطول من ٣٠٠ مركبة، توزيع آلي للطلبات، وتتبع لحظي للسائقين.",
      en: "A platform managing a 300-vehicle fleet, with auto-dispatch and live driver tracking.",
    },
    challenge: {
      ar: "توزيع الطلبات يدويًا عبر الهاتف وتأخير في التسليم.",
      en: "Manual dispatch over the phone and frequent late deliveries.",
    },
    solution: {
      ar: "خوارزمية توزيع ذكية، تطبيق للسائقين، وتكامل مع منصات التجارة الإلكترونية.",
      en: "Smart dispatch, a driver app and e-commerce platform integrations.",
    },
    features: [
      { ar: "توزيع آلي", en: "Auto-dispatch" },
      { ar: "تتبع لحظي", en: "Live tracking" },
      { ar: "إثبات تسليم", en: "Proof of delivery" },
    ],
    results: [
      { value: "-32%", label: { ar: "زمن التوصيل", en: "Delivery time" } },
      { value: "300", label: { ar: "مركبة", en: "Vehicles" } },
      { value: "98%", label: { ar: "تسليم في الموعد", en: "On-time rate" } },
    ],
    tech: ["Next.js", "Kotlin", "Node.js", "Redis"],
  },
  {
    slug: "maeen-clinics",
    name: { ar: "عيادات معين", en: "Maeen Clinics" },
    initials: "M",
    category: { ar: "CRM طبي وحجوزات", en: "Healthcare CRM" },
    services: ["crm", "ai"],
    year: "2025",
    platforms: ["Web", "WhatsApp"],
    color: "#0891b2",
    accent: "#67e8f9",
    mock: "web",
    featured: false,
    summary: {
      ar: "نظام CRM لمجمع عيادات مع حجز عبر واتساب بمساعد ذكي وتذكير آلي بالمواعيد.",
      en: "A clinic-group CRM with WhatsApp booking via an AI assistant and automated reminders.",
    },
    challenge: {
      ar: "نسبة عدم حضور مرتفعة وضغط على الاستقبال.",
      en: "High no-show rate and an overloaded front desk.",
    },
    solution: {
      ar: "مساعد ذكي يحجز ويعيد الجدولة عبر واتساب، وCRM يوحد ملفات المرضى.",
      en: "An AI assistant that books and reschedules on WhatsApp, and a CRM unifying patient profiles.",
    },
    features: [
      { ar: "حجز عبر واتساب", en: "WhatsApp booking" },
      { ar: "تذكيرات آلية", en: "Auto reminders" },
      { ar: "ملف مريض موحد", en: "Unified patient profile" },
    ],
    results: [
      { value: "-55%", label: { ar: "عدم الحضور", en: "No-shows" } },
      { value: "65%", label: { ar: "حجوزات آلية", en: "Automated bookings" } },
      { value: "8", label: { ar: "فروع", en: "Branches" } },
    ],
    tech: ["Next.js", "WhatsApp API", "Claude", "PostgreSQL"],
  },
  {
    slug: "rawaj",
    name: { ar: "رواج", en: "Rawaj" },
    initials: "R",
    category: { ar: "متجر إلكتروني للأزياء", en: "Fashion e-commerce" },
    services: ["web-mobile", "ai"],
    year: "2024",
    platforms: ["Web", "iOS", "Android"],
    color: "#db2777",
    accent: "#f9a8d4",
    mock: "web",
    featured: false,
    summary: {
      ar: "متجر أزياء عصري بتوصيات ذكية لكل عميل ودفع بالتقسيط.",
      en: "A modern fashion store with personalized AI recommendations and BNPL checkout.",
    },
    challenge: {
      ar: "معدل تحويل منخفض ومتجر بطيء على الجوال.",
      en: "Low conversion and a slow mobile store.",
    },
    solution: {
      ar: "متجر Headless فائق السرعة مع محرك توصيات ودفع عبر تابي وتمارا.",
      en: "A blazing-fast headless store with a recommendation engine and Tabby/Tamara checkout.",
    },
    features: [
      { ar: "توصيات مخصصة", en: "Personalized picks" },
      { ar: "دفع بالتقسيط", en: "BNPL checkout" },
      { ar: "تطبيق جوال", en: "Mobile app" },
    ],
    results: [
      { value: "+64%", label: { ar: "معدل التحويل", en: "Conversion" } },
      { value: "0.8s", label: { ar: "زمن التحميل", en: "Load time" } },
      { value: "+27%", label: { ar: "متوسط السلة", en: "Avg. basket" } },
    ],
    tech: ["Next.js", "Shopify", "Python", "Vercel"],
  },
  {
    slug: "sanad-retail",
    name: { ar: "سند للتجزئة", en: "Sanad Retail" },
    initials: "S",
    category: { ar: "محاسبة خارجية وأتمتة مالية", en: "Outsourced finance & automation" },
    services: ["financial-consulting", "automation"],
    year: "2025",
    platforms: ["Finance", "Automation"],
    color: "#16a34a",
    accent: "#86efac",
    mock: "dashboard",
    featured: false,
    summary: {
      ar: "إدارة الحسابات والزكاة والضريبة لسلسلة من ٢٤ متجرًا، مع مطابقات بنكية آلية.",
      en: "Bookkeeping, zakat and VAT for a 24-store chain, with automated bank reconciliation.",
    },
    challenge: {
      ar: "تأخر في الإقفال الشهري وغرامات تأخير ضريبية.",
      en: "Slow month-end close and late VAT filing penalties.",
    },
    solution: {
      ar: "فريق محاسبين مخصص وأتمتة لربط نقاط البيع بالمحاسبة والبنوك.",
      en: "A dedicated accounting team plus automation linking POS, accounting and banks.",
    },
    features: [
      { ar: "إقفال شهري في ٣ أيام", en: "3-day month-end close" },
      { ar: "مطابقة بنكية آلية", en: "Auto bank reconciliation" },
      { ar: "تقارير لكل فرع", en: "Per-store reporting" },
    ],
    results: [
      { value: "3 days", label: { ar: "الإقفال الشهري", en: "Month-end close" } },
      { value: "0", label: { ar: "غرامات", en: "Penalties" } },
      { value: "24", label: { ar: "متجر", en: "Stores" } },
    ],
    tech: ["Qoyod", "n8n", "Power BI"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
