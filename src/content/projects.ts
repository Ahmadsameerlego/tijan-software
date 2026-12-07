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
};

export const projects: Project[] = [
  {
    slug: "fin",
    name: { ar: "فين", en: "Fin" },
    initials: "فين",
    category: { ar: "تطبيق خدمات ذكي", en: "Smart services super-app" },
    services: ["web-mobile", "ai"],
    year: "2025",
    platforms: ["iOS", "Android", "Web"],
    color: "#2563eb",
    accent: "#60a5fa",
    mock: "mobile",
    featured: true,
    summary: {
      ar: "تطبيق يساعدك تلاقي أقرب الخدمات والأماكن حولك، يحجز ويدفع ويتابع طلبك في مكان واحد، بمساعد ذكي يفهم اللهجة السعودية.",
      en: "A super-app to discover nearby services and places, book, pay and track orders in one place, with an AI assistant fluent in Saudi dialect.",
    },
    challenge: {
      ar: "تشتت المستخدم بين عشرات التطبيقات للبحث والحجز والدفع، وصعوبة الوصول لمقدمي الخدمات الصغار.",
      en: "Users were scattered across dozens of apps to search, book and pay, and small providers struggled to be found.",
    },
    solution: {
      ar: "منصة ثلاثية الأطراف (مستخدم، مقدم خدمة، إدارة) مع خرائط لحظية، دفع عبر مدى وApple Pay، ومساعد ذكاء اصطناعي يقترح ويحجز بالمحادثة.",
      en: "A three-sided platform (user, provider, admin) with live maps, mada and Apple Pay checkout, and an AI assistant that recommends and books by chat.",
    },
    features: [
      { ar: "بحث ذكي على الخريطة", en: "Smart map search" },
      { ar: "حجز ودفع داخل التطبيق", en: "In-app booking and payment" },
      { ar: "مساعد ذكي بالمحادثة", en: "Conversational AI assistant" },
      { ar: "تطبيق لمقدمي الخدمات", en: "Provider app" },
      { ar: "برنامج ولاء ونقاط", en: "Loyalty and points" },
    ],
    results: [
      { value: "250K+", label: { ar: "تحميل", en: "Downloads" } },
      { value: "4.8★", label: { ar: "تقييم المتجر", en: "Store rating" } },
      { value: "3,000+", label: { ar: "مقدم خدمة", en: "Providers" } },
    ],
    tech: ["Flutter", "Node.js", "PostgreSQL", "Google Maps", "Claude"],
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
