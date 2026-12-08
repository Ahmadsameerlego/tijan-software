import type { T } from "@/lib/i18n";

// NOTE: all data below is mock data and will be replaced with real client data.

export const contact = {
  email: "hello@tijan.sa",
  phone: "+966 55 123 4567",
  phoneHref: "+966551234567",
  whatsapp: "966551234567",
  address: {
    ar: "طريق الملك فهد، حي العليا، الرياض، المملكة العربية السعودية",
    en: "King Fahd Road, Al Olaya, Riyadh, Saudi Arabia",
  } as T,
  city: { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" } as T,
  hours: {
    ar: "الأحد – الخميس، ٩ صباحًا – ٦ مساءً",
    en: "Sun – Thu, 9 AM – 6 PM",
  } as T,
  cr: { ar: "سجل تجاري: 1010XXXXXX", en: "CR: 1010XXXXXX" } as T,
  socials: [
    { name: "LinkedIn", href: "#" },
    { name: "X", href: "#" },
    { name: "Instagram", href: "#" },
    { name: "Behance", href: "#" },
  ],
};

export const brand = {
  name: { ar: "تيجان", en: "Tijan" } as T,
  tagline: {
    ar: "برمجيات تُتوِّج أعمالك",
    en: "Software that crowns your business",
  } as T,
  short: {
    ar: "برمجيات وأنظمة ذكية، ومحاسبين خبراء. شريك واحد للتقنية والمال.",
    en: "Software, smart systems and expert accountants. One partner for tech and finance.",
  } as T,
  description: {
    ar: "تيجان شركة سعودية لتطوير البرمجيات والاستشارات المالية. نبني المواقع والتطبيقات وأنظمة ERP وCRM وحلول الأتمتة والذكاء الاصطناعي، ونوفّر محاسبين وخبراء ماليين يديرون حساباتك باحترافية.",
    en: "Tijan is a Saudi software house and financial consultancy. We build websites, apps, ERP and CRM systems, automation and AI solutions, and provide expert accountants who run your books with precision.",
  } as T,
};

export const stats: { value: number; suffix: string; label: T }[] = [
  { value: 120, suffix: "+", label: { ar: "مشروع منجز", en: "Projects delivered" } },
  { value: 85, suffix: "+", label: { ar: "عميل في الخليج", en: "Clients across the GCC" } },
  { value: 40, suffix: "+", label: { ar: "مهندس وخبير مالي", en: "Engineers & finance experts" } },
  { value: 98, suffix: "%", label: { ar: "نسبة رضا العملاء", en: "Client satisfaction" } },
];

export const values: { icon: string; title: T; body: T }[] = [
  {
    icon: "Crown",
    title: { ar: "جودة بمعايير عالمية", en: "World-class quality" },
    body: {
      ar: "نكتب كودًا نظيفًا وقابلًا للتوسّع، ونراجع كل سطر، ونختبر كل ميزة قبل أن تصل لعملائك.",
      en: "Clean, scalable code, reviewed line by line and tested before it ever reaches your customers.",
    },
  },
  {
    icon: "ShieldCheck",
    title: { ar: "أمان وامتثال", en: "Security & compliance" },
    body: {
      ar: "متوافقون مع نظام حماية البيانات الشخصية (PDPL) ومتطلبات هيئة الزكاة والضريبة والجمارك والفوترة الإلكترونية.",
      en: "Aligned with Saudi PDPL, ZATCA requirements and e-invoicing (Fatoora) from day one.",
    },
  },
  {
    icon: "Gauge",
    title: { ar: "سرعة في التسليم", en: "Fast delivery" },
    body: {
      ar: "منهجية Agile بسباقات أسبوعين، وتسليمات مرئية كل أسبوع، فتعرف دائمًا أين وصل مشروعك.",
      en: "Agile two-week sprints with visible weekly demos, so you always know where your project stands.",
    },
  },
  {
    icon: "Handshake",
    title: { ar: "شراكة طويلة المدى", en: "Long-term partnership" },
    body: {
      ar: "لا ننتهي عند الإطلاق. دعم فني، تحسين مستمر، وفريق يعرف نظامك كما تعرفه أنت.",
      en: "We don't stop at launch: ongoing support, continuous improvement and a team that knows your system as well as you do.",
    },
  },
];

export const process: { title: T; body: T }[] = [
  {
    title: { ar: "الاكتشاف", en: "Discovery" },
    body: {
      ar: "ورش عمل لفهم أهدافك وعملياتك ومستخدميك، ثم وثيقة متطلبات واضحة ونطاق عمل محدد.",
      en: "Workshops to understand your goals, operations and users, ending with clear requirements and scope.",
    },
  },
  {
    title: { ar: "التصميم", en: "Design" },
    body: {
      ar: "تجربة مستخدم مدروسة ونماذج تفاعلية تعتمدها قبل كتابة أي سطر برمجي.",
      en: "Thoughtful UX and interactive prototypes you approve before a single line of code is written.",
    },
  },
  {
    title: { ar: "التطوير", en: "Engineering" },
    body: {
      ar: "تطوير على مراحل قصيرة مع عروض أسبوعية، واختبارات آلية، ومراجعة كود مستمرة.",
      en: "Short iterative sprints with weekly demos, automated tests and continuous code review.",
    },
  },
  {
    title: { ar: "الإطلاق", en: "Launch" },
    body: {
      ar: "نشر آمن على سحابة داخل المملكة، مع تدريب فريقك ونقل المعرفة بالكامل.",
      en: "Secure deployment on in-Kingdom cloud, with team training and full knowledge transfer.",
    },
  },
  {
    title: { ar: "النمو", en: "Growth" },
    body: {
      ar: "مراقبة الأداء، تحليل البيانات، وتطوير مستمر يواكب نمو أعمالك.",
      en: "Performance monitoring, analytics and continuous evolution as your business grows.",
    },
  },
];

export const testimonials: { quote: T; name: T; role: T }[] = [
  {
    quote: {
      ar: "منصة واحدة بتشغّل علامتينا في مصر والسعودية: العميل بيعرف سعر مطبخه ويحجز معاينة من التطبيق، وإحنا بنتابع المبيعات والمشاريع من لوحة واحدة.",
      en: "One platform runs both our brands in Egypt and Saudi Arabia: customers price their kitchen and book an inspection in the app, and we follow sales and projects from one dashboard.",
    },
    name: { ar: "إدارة مجموعة عباس", en: "Abbas Group management" },
    role: { ar: "بيتك وتيجان", en: "Betak & Tijan" },
  },
  {
    quote: {
      ar: "فريق محترف بمعنى الكلمة. أطلقنا متجر رواج في وقت قياسي، وتجاوزنا ٥٠ ألف مستخدم في أول ثلاثة أشهر.",
      en: "A truly professional team. We launched the Rawaj store in record time and passed 50,000 users in the first three months.",
    },
    name: { ar: "أ. سارة القحطاني", en: "Sarah Al-Qahtani" },
    role: { ar: "مديرة المنتج، رواج", en: "Head of Product, Rawaj" },
  },
  {
    quote: {
      ar: "محاسبو تيجان أداروا حساباتنا وإقراراتنا الضريبية بدقة عالية، ووفّروا علينا تكلفة قسم مالي كامل.",
      en: "Tijan's accountants handle our books and tax filings with real precision, saving us the cost of a full finance department.",
    },
    name: { ar: "أ. فهد الدوسري", en: "Fahad Al-Dosari" },
    role: { ar: "المؤسس، Tail", en: "Founder, Tail" },
  },
  {
    quote: {
      ar: "المساعد الذكي الذي طوّروه يرد على أكثر من ٧٠٪ من استفسارات عملائنا تلقائيًا وباللهجة السعودية.",
      en: "The AI assistant they built answers over 70% of our customer inquiries automatically, in natural Saudi dialect.",
    },
    name: { ar: "أ. نورة الشمري", en: "Noura Al-Shammari" },
    role: { ar: "مديرة تجربة المرضى، عيادات معين", en: "Patient Experience Director, Maeen Clinics" },
  },
];

export const faqs: { q: T; a: T }[] = [
  {
    q: { ar: "كم يستغرق تطوير موقع أو تطبيق؟", en: "How long does it take to build a website or app?" },
    a: {
      ar: "الموقع التعريفي من ٣ إلى ٦ أسابيع، والتطبيقات والأنظمة المتكاملة من ٣ إلى ٦ أشهر حسب النطاق. نحدد جدولًا زمنيًا دقيقًا بعد مرحلة الاكتشاف.",
      en: "A marketing site takes 3–6 weeks; apps and integrated systems take 3–6 months depending on scope. We commit to a precise timeline after discovery.",
    },
  },
  {
    q: { ar: "هل تملكون الكود المصدري بعد التسليم؟", en: "Who owns the source code?" },
    a: {
      ar: "أنت. الكود المصدري وكل الحقوق الفكرية ملكك بالكامل بعد التسليم، مع توثيق شامل.",
      en: "You do. Full source code and IP are transferred to you at delivery, with complete documentation.",
    },
  },
  {
    q: { ar: "هل أنظمتكم متوافقة مع الفوترة الإلكترونية؟", en: "Are your systems e-invoicing compliant?" },
    a: {
      ar: "نعم، جميع أنظمة ERP والمحاسبة التي نبنيها متكاملة مع منصة فاتورة (المرحلة الثانية) التابعة لهيئة الزكاة والضريبة والجمارك.",
      en: "Yes. Every ERP and accounting system we build integrates with ZATCA's Fatoora platform (Phase 2).",
    },
  },
  {
    q: { ar: "كيف تعمل خدمة المحاسب الخارجي؟", en: "How does the outsourced accountant service work?" },
    a: {
      ar: "نخصص لك محاسبًا معتمدًا أو فريقًا كاملًا يعمل عن بُعد أو من مقرك، بباقة شهرية ثابتة تشمل القيود والتقارير والإقرارات.",
      en: "We assign a certified accountant or a full team, remote or on-site, on a fixed monthly plan covering bookkeeping, reporting and filings.",
    },
  },
  {
    q: { ar: "هل تقدمون دعمًا بعد الإطلاق؟", en: "Do you offer support after launch?" },
    a: {
      ar: "نعم، لدينا باقات دعم وصيانة بمستويات خدمة (SLA) واضحة، تشمل المراقبة والتحديثات الأمنية والتطوير المستمر.",
      en: "Yes. Our support plans come with clear SLAs covering monitoring, security updates and continuous development.",
    },
  },
];

export const techStack = [
  "Next.js",
  "React Native",
  "Flutter",
  "Laravel",
  "Node.js",
  ".NET",
  "Python",
  "PostgreSQL",
  "AWS",
  "Google Cloud",
  "Odoo",
  "OpenAI",
  "Claude",
  "n8n",
  "Docker",
  "Kubernetes",
];

export const clients = [
  "Abbas Group",
  "Tibra Gold",
  "Tibra Business",
  "Fen Dah",
  "Tail",
  "Nakhla Logistics",
  "Maeen Clinics",
  "Rawaj",
  "Sanad Retail",
];
