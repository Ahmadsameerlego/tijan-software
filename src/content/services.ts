import type { T } from "@/lib/i18n";

export type Service = {
  slug: string;
  icon: string;
  category: "software" | "finance";
  title: T;
  short: T;
  headline: T;
  intro: T;
  features: { title: T; body: T }[];
  deliverables: T[];
  industries: T[];
  tech: string[];
  metrics: { value: string; label: T }[];
  faqs: { q: T; a: T }[];
};

export const services: Service[] = [
  {
    slug: "web-mobile",
    icon: "Smartphone",
    category: "software",
    title: { ar: "تطوير المواقع والتطبيقات", en: "Web & Mobile Development" },
    short: {
      ar: "مواقع ومنصات وتطبيقات iOS وAndroid سريعة وجميلة، مصممة لتحويل الزوار إلى عملاء.",
      en: "Fast, beautiful websites, platforms and iOS/Android apps engineered to turn visitors into customers.",
    },
    headline: {
      ar: "منتجات رقمية يحبها مستخدموك من أول لمسة",
      en: "Digital products your users love from the first tap",
    },
    intro: {
      ar: "من الموقع التعريفي إلى المتاجر الإلكترونية والمنصات متعددة الأطراف والتطبيقات الفائقة، نصمم ونبني منتجات رقمية تعمل بسلاسة على كل الأجهزة، تدعم العربية والإنجليزية بإتقان، وتتكامل مع بوابات الدفع المحلية مثل مدى وApple Pay وتابي وتمارا.",
      en: "From marketing sites to e-commerce, multi-sided platforms and super-apps, we design and build digital products that run flawlessly on every device, master Arabic and English, and integrate with local payments like mada, Apple Pay, Tabby and Tamara.",
    },
    features: [
      {
        title: { ar: "تصميم UX/UI احترافي", en: "Pro UX/UI design" },
        body: {
          ar: "بحث مستخدمين، خرائط رحلة، ونماذج تفاعلية في Figma قبل التطوير.",
          en: "User research, journey maps and interactive Figma prototypes before development.",
        },
      },
      {
        title: { ar: "تطبيقات أصلية وهجينة", en: "Native & cross-platform apps" },
        body: {
          ar: "Flutter وReact Native وSwift وKotlin حسب احتياج المنتج والميزانية.",
          en: "Flutter, React Native, Swift or Kotlin depending on product needs and budget.",
        },
      },
      {
        title: { ar: "أداء فائق وSEO", en: "Blazing performance & SEO" },
        body: {
          ar: "مواقع بنتائج Lighthouse فوق ٩٥، وتحسين لمحركات البحث بالعربية والإنجليزية.",
          en: "Sites scoring 95+ on Lighthouse, with bilingual search engine optimization.",
        },
      },
      {
        title: { ar: "متاجر إلكترونية متكاملة", en: "Full e-commerce" },
        body: {
          ar: "سلات شراء، مخزون، شحن، وبوابات دفع محلية وعالمية.",
          en: "Carts, inventory, shipping, and local and global payment gateways.",
        },
      },
      {
        title: { ar: "لوحات تحكم وإدارة", en: "Admin panels" },
        body: {
          ar: "لوحات إدارة سهلة لإدارة المحتوى والطلبات والمستخدمين والتقارير.",
          en: "Intuitive back-offices to manage content, orders, users and reports.",
        },
      },
      {
        title: { ar: "نشر على المتاجر", en: "Store publishing" },
        body: {
          ar: "نتولى رفع التطبيق على App Store وGoogle Play ومتابعة المراجعات.",
          en: "We handle App Store and Google Play submission and reviews end-to-end.",
        },
      },
    ],
    deliverables: [
      { ar: "تصاميم كاملة بنظام تصميم موحد", en: "Complete designs with a unified design system" },
      { ar: "كود مصدري موثق وقابل للتوسع", en: "Documented, scalable source code" },
      { ar: "تطبيقات منشورة على المتاجر", en: "Apps published on the stores" },
      { ar: "لوحة تحكم وتقارير", en: "Admin dashboard and reports" },
      { ar: "دعم فني ٣ أشهر مجانًا", en: "3 months of free support" },
    ],
    industries: [
      { ar: "التجزئة والتجارة الإلكترونية", en: "Retail & e-commerce" },
      { ar: "التقنية المالية", en: "Fintech" },
      { ar: "الصحة", en: "Healthcare" },
      { ar: "التوصيل واللوجستيات", en: "Delivery & logistics" },
    ],
    tech: ["Next.js", "React", "Flutter", "React Native", "Swift", "Kotlin", "Laravel", "Node.js"],
    metrics: [
      { value: "+60", label: { ar: "تطبيق منشور", en: "Apps shipped" } },
      { value: "4.8★", label: { ar: "متوسط تقييم المتاجر", en: "Avg. store rating" } },
      { value: "<1s", label: { ar: "زمن تحميل الصفحة", en: "Page load time" } },
    ],
    faqs: [
      {
        q: { ar: "Flutter أم Native؟", en: "Flutter or native?" },
        a: {
          ar: "Flutter مناسب لمعظم المشاريع لأنه يوفر قاعدة كود واحدة. نوصي بـ Native عندما يحتاج التطبيق تكاملًا عميقًا مع العتاد.",
          en: "Flutter suits most projects with a single codebase. We recommend native when deep hardware integration is required.",
        },
      },
      {
        q: { ar: "هل تدعمون العربية بالكامل؟", en: "Do you fully support Arabic?" },
        a: {
          ar: "نعم، كل منتجاتنا تدعم الاتجاه من اليمين لليسار بشكل أصيل، مع خطوط عربية مختارة بعناية.",
          en: "Yes. Every product is natively RTL with carefully selected Arabic typography.",
        },
      },
    ],
  },
  {
    slug: "erp",
    icon: "Boxes",
    category: "software",
    title: { ar: "أنظمة تخطيط الموارد ERP", en: "ERP Systems" },
    short: {
      ar: "نظام واحد يربط المالية والمخزون والمبيعات والموارد البشرية والمشتريات.",
      en: "One system connecting finance, inventory, sales, HR and procurement.",
    },
    headline: {
      ar: "شركتك بالكامل في نظام واحد ذكي",
      en: "Your entire company in one intelligent system",
    },
    intro: {
      ar: "نبني ونخصص أنظمة ERP تناسب طريقة عملك بالضبط، سواء كانت مبنية من الصفر أو على Odoo. نوحّد بياناتك، نؤتمت دورتك المستندية، ونمنحك رؤية لحظية لأداء كل فرع وكل شركة في مجموعتك، مع توافق كامل مع هيئة الزكاة والضريبة والجمارك والفوترة الإلكترونية.",
      en: "We build and tailor ERP systems that fit exactly how you work, either custom-built or on Odoo. We unify your data, automate your document cycle and give you real-time visibility into every branch and company in your group, fully compliant with ZATCA and e-invoicing.",
    },
    features: [
      {
        title: { ar: "المالية والمحاسبة", en: "Finance & accounting" },
        body: {
          ar: "دليل حسابات، قيود آلية، مراكز تكلفة، وقوائم مالية لحظية.",
          en: "Chart of accounts, automated entries, cost centers and real-time statements.",
        },
      },
      {
        title: { ar: "المخزون والمستودعات", en: "Inventory & warehousing" },
        body: {
          ar: "تتبع دقيق للأصناف والدفعات والباركود عبر مستودعات متعددة.",
          en: "Precise tracking of items, batches and barcodes across multiple warehouses.",
        },
      },
      {
        title: { ar: "المبيعات والمشتريات", en: "Sales & procurement" },
        body: {
          ar: "عروض أسعار، أوامر شراء، موافقات متعددة المستويات، وإدارة موردين.",
          en: "Quotes, purchase orders, multi-level approvals and vendor management.",
        },
      },
      {
        title: { ar: "الموارد البشرية والرواتب", en: "HR & payroll" },
        body: {
          ar: "حضور وانصراف، رواتب متوافقة مع التأمينات الاجتماعية ومدد، وإجازات.",
          en: "Attendance, GOSI and Mudad-compliant payroll, and leave management.",
        },
      },
      {
        title: { ar: "الفوترة الإلكترونية", en: "E-invoicing" },
        body: {
          ar: "ربط مباشر مع منصة فاتورة (المرحلة الثانية) وإصدار فواتير برمز QR.",
          en: "Direct integration with Fatoora (Phase 2) and QR-coded invoices.",
        },
      },
      {
        title: { ar: "تقارير وذكاء أعمال", en: "BI & reporting" },
        body: {
          ar: "لوحات مؤشرات تنفيذية تجمع بيانات كل الشركات والفروع.",
          en: "Executive KPI dashboards consolidating every company and branch.",
        },
      },
    ],
    deliverables: [
      { ar: "تحليل العمليات الحالية وإعادة هندستها", en: "Process analysis and re-engineering" },
      { ar: "نظام ERP مخصص بالكامل", en: "Fully tailored ERP system" },
      { ar: "ترحيل البيانات من الأنظمة القديمة", en: "Data migration from legacy systems" },
      { ar: "تدريب الفرق ودليل استخدام", en: "Team training and user manuals" },
      { ar: "دعم وتطوير مستمر", en: "Ongoing support and development" },
    ],
    industries: [
      { ar: "المجموعات القابضة", en: "Holding groups" },
      { ar: "التصنيع", en: "Manufacturing" },
      { ar: "التجزئة والجملة", en: "Retail & wholesale" },
      { ar: "المقاولات", en: "Contracting" },
    ],
    tech: ["Odoo", ".NET", "Laravel", "PostgreSQL", "Power BI", "ZATCA API"],
    metrics: [
      { value: "-45%", label: { ar: "وقت العمليات اليدوية", en: "Manual work time" } },
      { value: "100%", label: { ar: "توافق مع فاتورة", en: "Fatoora compliance" } },
      { value: "+30", label: { ar: "نظام ERP منفذ", en: "ERP rollouts" } },
    ],
    faqs: [
      {
        q: { ar: "Odoo أم نظام مخصص؟", en: "Odoo or custom?" },
        a: {
          ar: "Odoo أسرع وأقل تكلفة للعمليات القياسية، والنظام المخصص أفضل للعمليات الفريدة. نساعدك تختار بعد دراسة احتياجك.",
          en: "Odoo is faster and cheaper for standard processes; custom is better for unique operations. We help you choose after assessing your needs.",
        },
      },
      {
        q: { ar: "هل يمكن نقل بياناتنا الحالية؟", en: "Can you migrate our existing data?" },
        a: {
          ar: "نعم، نرحّل البيانات من Excel أو أي نظام سابق مع التحقق من سلامتها.",
          en: "Yes, we migrate from Excel or any previous system with full integrity checks.",
        },
      },
    ],
  },
  {
    slug: "crm",
    icon: "Users",
    category: "software",
    title: { ar: "أنظمة إدارة العملاء CRM", en: "CRM Systems" },
    short: {
      ar: "تابع كل عميل وكل صفقة، وحوّل فريق مبيعاتك إلى آلة نمو منظمة.",
      en: "Track every customer and deal, and turn your sales team into an organized growth engine.",
    },
    headline: {
      ar: "كل عميل، كل صفقة، في مكان واحد",
      en: "Every customer, every deal, in one place",
    },
    intro: {
      ar: "نصمم أنظمة CRM تجمع قنوات التواصل كلها: واتساب والبريد والاتصالات ومواقع التواصل، في ملف موحد لكل عميل. مسارات مبيعات مرئية، تذكيرات ذكية، وتقارير أداء تساعد إدارتك على اتخاذ القرار.",
      en: "We design CRMs that bring every channel together: WhatsApp, email, calls and social, into a single customer profile. Visual pipelines, smart reminders and performance reports that help leadership decide faster.",
    },
    features: [
      {
        title: { ar: "مسارات مبيعات مرئية", en: "Visual pipelines" },
        body: {
          ar: "لوحات Kanban لمتابعة الصفقات من أول تواصل حتى الإغلاق.",
          en: "Kanban boards tracking deals from first touch to close.",
        },
      },
      {
        title: { ar: "تكامل واتساب للأعمال", en: "WhatsApp Business integration" },
        body: {
          ar: "محادثات العملاء داخل النظام مع قوالب رسائل وردود آلية.",
          en: "Customer chats inside the CRM with templates and auto-replies.",
        },
      },
      {
        title: { ar: "أتمتة التسويق", en: "Marketing automation" },
        body: {
          ar: "حملات مجزأة، رسائل متابعة تلقائية، وقياس العائد.",
          en: "Segmented campaigns, automated follow-ups and ROI tracking.",
        },
      },
      {
        title: { ar: "خدمة العملاء والتذاكر", en: "Support ticketing" },
        body: {
          ar: "نظام تذاكر بمستويات خدمة وتصعيد تلقائي.",
          en: "Ticketing with SLAs and automatic escalation.",
        },
      },
      {
        title: { ar: "تطبيق للمندوبين", en: "Field sales app" },
        body: {
          ar: "تطبيق جوال للمندوبين بالزيارات والمواقع والطلبات.",
          en: "Mobile app for reps with visits, locations and orders.",
        },
      },
      {
        title: { ar: "تحليلات وتوقعات", en: "Analytics & forecasting" },
        body: {
          ar: "توقع المبيعات بالذكاء الاصطناعي وتقييم العملاء المحتملين.",
          en: "AI sales forecasting and lead scoring.",
        },
      },
    ],
    deliverables: [
      { ar: "نظام CRM مخصص أو مبني على منصة", en: "Custom or platform-based CRM" },
      { ar: "تكامل مع ERP والموقع وواتساب", en: "ERP, website and WhatsApp integrations" },
      { ar: "تطبيق جوال للمبيعات", en: "Sales mobile app" },
      { ar: "لوحات أداء للإدارة", en: "Management dashboards" },
    ],
    industries: [
      { ar: "العقارات", en: "Real estate" },
      { ar: "العيادات والمستشفيات", en: "Clinics & hospitals" },
      { ar: "التعليم", en: "Education" },
      { ar: "السيارات", en: "Automotive" },
    ],
    tech: ["Next.js", "Node.js", "HubSpot", "Zoho", "WhatsApp API", "PostgreSQL"],
    metrics: [
      { value: "+35%", label: { ar: "معدل إغلاق الصفقات", en: "Close rate" } },
      { value: "x2", label: { ar: "سرعة الرد على العملاء", en: "Response speed" } },
      { value: "360°", label: { ar: "رؤية شاملة للعميل", en: "Customer view" } },
    ],
    faqs: [
      {
        q: { ar: "هل يمكن ربطه بنظامنا الحالي؟", en: "Can it connect to our current system?" },
        a: {
          ar: "نعم، نبني تكاملات عبر API مع أي نظام محاسبي أو ERP أو متجر إلكتروني.",
          en: "Yes, we build API integrations with any accounting system, ERP or e-store.",
        },
      },
    ],
  },
  {
    slug: "automation",
    icon: "Workflow",
    category: "software",
    title: { ar: "الأتمتة وتكامل الأنظمة", en: "Automation & Integration" },
    short: {
      ar: "تخلص من المهام اليدوية المتكررة، واربط أنظمتك ببعضها لتعمل كفريق واحد.",
      en: "Eliminate repetitive manual work and connect your systems so they work as one team.",
    },
    headline: {
      ar: "دع الأنظمة تعمل، وركّز فريقك على ما يهم",
      en: "Let systems do the work, so your team can focus on what matters",
    },
    intro: {
      ar: "نحلل عملياتك ونحدد ما يمكن أتمتته: من إدخال البيانات والموافقات إلى إصدار الفواتير والتقارير. نربط تطبيقاتك (المحاسبة، المتجر، CRM، البنوك، منصات الحكومة) بتدفقات عمل ذكية تعمل على مدار الساعة بدون أخطاء.",
      en: "We analyze your operations and pinpoint what can be automated, from data entry and approvals to invoicing and reporting. We connect your apps (accounting, store, CRM, banks, government platforms) with smart workflows that run 24/7 without errors.",
    },
    features: [
      {
        title: { ar: "أتمتة العمليات RPA", en: "Robotic process automation" },
        body: {
          ar: "روبوتات برمجية تنفذ المهام المتكررة بدقة وسرعة.",
          en: "Software bots that execute repetitive tasks quickly and accurately.",
        },
      },
      {
        title: { ar: "تكامل API", en: "API integrations" },
        body: {
          ar: "ربط أي نظامين ببعض، مع مزامنة لحظية للبيانات.",
          en: "Connect any two systems with real-time data sync.",
        },
      },
      {
        title: { ar: "تدفقات الموافقات", en: "Approval workflows" },
        body: {
          ar: "دورات موافقة رقمية للمشتريات والإجازات والمصروفات.",
          en: "Digital approval flows for purchases, leave and expenses.",
        },
      },
      {
        title: { ar: "تقارير تلقائية", en: "Automated reports" },
        body: {
          ar: "تقارير يومية وأسبوعية تصل للإدارة تلقائيًا بالبريد أو واتساب.",
          en: "Daily and weekly reports delivered to leadership via email or WhatsApp.",
        },
      },
      {
        title: { ar: "معالجة المستندات", en: "Document processing" },
        body: {
          ar: "استخراج البيانات من الفواتير والعقود بالذكاء الاصطناعي (OCR).",
          en: "AI-powered OCR extracting data from invoices and contracts.",
        },
      },
      {
        title: { ar: "تكامل المنصات الحكومية", en: "Government platform links" },
        body: {
          ar: "ربط مع فاتورة، مدد، قوى، وغيرها حيثما أتيحت واجهات الربط.",
          en: "Integrations with Fatoora, Mudad, Qiwa and others where APIs are available.",
        },
      },
    ],
    deliverables: [
      { ar: "خريطة العمليات وفرص الأتمتة", en: "Process map and automation opportunities" },
      { ar: "تدفقات عمل منفذة ومختبرة", en: "Implemented and tested workflows" },
      { ar: "لوحة مراقبة للتدفقات", en: "Workflow monitoring dashboard" },
      { ar: "تقرير العائد على الاستثمار", en: "ROI report" },
    ],
    industries: [
      { ar: "المالية والمحاسبة", en: "Finance" },
      { ar: "الموارد البشرية", en: "HR" },
      { ar: "سلاسل الإمداد", en: "Supply chain" },
      { ar: "خدمة العملاء", en: "Customer service" },
    ],
    tech: ["n8n", "Make", "Zapier", "Python", "UiPath", "Node.js"],
    metrics: [
      { value: "-70%", label: { ar: "المهام اليدوية", en: "Manual tasks" } },
      { value: "24/7", label: { ar: "تشغيل متواصل", en: "Always on" } },
      { value: "0", label: { ar: "أخطاء إدخال", en: "Entry errors" } },
    ],
    faqs: [
      {
        q: { ar: "ما العمليات التي تصلح للأتمتة؟", en: "Which processes can be automated?" },
        a: {
          ar: "أي مهمة متكررة ولها قواعد واضحة: إدخال بيانات، مطابقة، تقارير، إشعارات، وموافقات.",
          en: "Any repetitive, rule-based task: data entry, reconciliation, reports, notifications and approvals.",
        },
      },
    ],
  },
  {
    slug: "ai",
    icon: "Sparkles",
    category: "software",
    title: { ar: "حلول الذكاء الاصطناعي", en: "AI Solutions" },
    short: {
      ar: "مساعدات ذكية، تحليل بيانات، وأتمتة معرفية تفهم العربية واللهجة السعودية.",
      en: "Smart assistants, data intelligence and cognitive automation fluent in Arabic and Saudi dialect.",
    },
    headline: {
      ar: "ذكاء اصطناعي يعمل لصالح أعمالك فعلًا",
      en: "AI that actually works for your business",
    },
    intro: {
      ar: "ننقل الذكاء الاصطناعي من العروض التجريبية إلى قيمة حقيقية: مساعدات خدمة عملاء تتحدث بلهجة عملائك، محركات بحث داخلية في مستنداتك، أنظمة توصية، وتحليلات تنبؤية. نبني حلولًا آمنة تحافظ على خصوصية بياناتك ومتوافقة مع ضوابط سدايا.",
      en: "We take AI from demos to real value: customer service assistants that speak your customers' dialect, internal search over your documents, recommendation engines and predictive analytics. Secure solutions that keep your data private and align with SDAIA guidelines.",
    },
    features: [
      {
        title: { ar: "مساعدات ذكية ووكلاء", en: "AI assistants & agents" },
        body: {
          ar: "شات بوت على واتساب والموقع يرد ويحجز وينفذ الطلبات.",
          en: "Chatbots on WhatsApp and web that answer, book and complete orders.",
        },
      },
      {
        title: { ar: "البحث في المعرفة (RAG)", en: "Knowledge search (RAG)" },
        body: {
          ar: "اسأل مستنداتك وسياساتك وعقودك واحصل على إجابات دقيقة بالمصادر.",
          en: "Ask your documents, policies and contracts and get cited, accurate answers.",
        },
      },
      {
        title: { ar: "التحليلات التنبؤية", en: "Predictive analytics" },
        body: {
          ar: "توقع الطلب والمبيعات والتدفقات النقدية بنماذج تعلم آلي.",
          en: "Forecast demand, sales and cash flow with machine learning.",
        },
      },
      {
        title: { ar: "الرؤية الحاسوبية", en: "Computer vision" },
        body: {
          ar: "قراءة المستندات، فحص الجودة، وتحليل الصور والفيديو.",
          en: "Document reading, quality inspection and image/video analysis.",
        },
      },
      {
        title: { ar: "أنظمة التوصية", en: "Recommendation engines" },
        body: {
          ar: "توصيات مخصصة لكل عميل ترفع متوسط قيمة السلة.",
          en: "Personalized recommendations that lift average order value.",
        },
      },
      {
        title: { ar: "استشارات وتدريب AI", en: "AI strategy & training" },
        body: {
          ar: "خارطة طريق لتبني الذكاء الاصطناعي وتدريب فرقك على أدواته.",
          en: "An AI adoption roadmap and hands-on team training.",
        },
      },
    ],
    deliverables: [
      { ar: "دراسة جدوى وحالات استخدام", en: "Feasibility and use-case study" },
      { ar: "نموذج أولي خلال أسبوعين", en: "Working prototype in two weeks" },
      { ar: "حل منشور ومتكامل مع أنظمتك", en: "Deployed solution integrated with your systems" },
      { ar: "مراقبة الجودة والتكلفة", en: "Quality and cost monitoring" },
    ],
    industries: [
      { ar: "خدمة العملاء", en: "Customer service" },
      { ar: "القانون والعقود", en: "Legal" },
      { ar: "التجزئة", en: "Retail" },
      { ar: "الخدمات المالية", en: "Financial services" },
    ],
    tech: ["Claude", "OpenAI", "Python", "LangGraph", "pgvector", "Whisper"],
    metrics: [
      { value: "70%", label: { ar: "استفسارات تُحل آليًا", en: "Inquiries auto-resolved" } },
      { value: "2 wk", label: { ar: "للنموذج الأولي", en: "To prototype" } },
      { value: "24/7", label: { ar: "خدمة بلا انقطاع", en: "Always-on service" } },
    ],
    faqs: [
      {
        q: { ar: "هل بياناتنا آمنة؟", en: "Is our data safe?" },
        a: {
          ar: "نعم، نستخدم بيئات خاصة ونماذج لا تتدرب على بياناتك، ويمكن الاستضافة داخل المملكة.",
          en: "Yes. We use private environments and models that never train on your data, with in-Kingdom hosting available.",
        },
      },
    ],
  },
  {
    slug: "financial-consulting",
    icon: "Landmark",
    category: "finance",
    title: { ar: "الاستشارات المالية والمحاسبة", en: "Financial Consulting & Accounting" },
    short: {
      ar: "محاسبون وخبراء ماليون معتمدون يديرون حساباتك وزكاتك وضرائبك بدلًا من قسم مالي كامل.",
      en: "Certified accountants and finance experts who run your books, zakat and tax instead of a full in-house department.",
    },
    headline: {
      ar: "قسم مالي متكامل، بدون تكلفة قسم مالي",
      en: "A complete finance department, without the overhead",
    },
    intro: {
      ar: "كثير من الشركات لا تحتاج قسمًا ماليًا كاملًا، لكنها تحتاج خبرة مالية حقيقية. فريقنا من المحاسبين القانونيين والمستشارين الماليين ذوي الخبرة الطويلة في السوق السعودي يتولى حساباتك اليومية، إقراراتك الزكوية والضريبية، وقوائمك المالية، ويقدم لك استشارات تساعدك على النمو بثقة. وميزتنا أننا نجمع بين الخبرة المالية والتقنية، فنؤتمت عملياتك المالية بأنظمة نبنيها لك.",
      en: "Many companies don't need a full finance department, but they do need real financial expertise. Our team of chartered accountants and consultants with deep Saudi market experience handles your daily books, zakat and VAT filings and financial statements, and advises you to grow with confidence. Our edge: we combine finance and technology, automating your finance operations with systems we build for you.",
    },
    features: [
      {
        title: { ar: "محاسب خارجي (Outsourcing)", en: "Outsourced accountant" },
        body: {
          ar: "محاسب أو فريق كامل بباقة شهرية، عن بُعد أو في مقرك.",
          en: "A dedicated accountant or full team on a monthly plan, remote or on-site.",
        },
      },
      {
        title: { ar: "الزكاة وضريبة القيمة المضافة", en: "Zakat & VAT" },
        body: {
          ar: "إعداد وتقديم الإقرارات لهيئة الزكاة والضريبة والجمارك ومتابعة الربوط.",
          en: "Preparing and filing returns with ZATCA and handling assessments.",
        },
      },
      {
        title: { ar: "القوائم المالية", en: "Financial statements" },
        body: {
          ar: "قوائم مالية وفق المعايير الدولية IFRS المعتمدة من الهيئة السعودية للمراجعين والمحاسبين.",
          en: "IFRS-compliant statements as endorsed by SOCPA.",
        },
      },
      {
        title: { ar: "مدير مالي عند الطلب", en: "CFO as a service" },
        body: {
          ar: "مدير مالي بدوام جزئي للتخطيط والميزانيات والتمويل.",
          en: "A part-time CFO for planning, budgeting and funding.",
        },
      },
      {
        title: { ar: "دراسات الجدوى", en: "Feasibility studies" },
        body: {
          ar: "دراسات جدوى ونماذج مالية مقبولة لدى البنوك وجهات التمويل.",
          en: "Feasibility studies and financial models accepted by banks and funders.",
        },
      },
      {
        title: { ar: "المراجعة الداخلية والحوكمة", en: "Internal audit & governance" },
        body: {
          ar: "تقييم الضوابط الداخلية وبناء السياسات والإجراءات المالية.",
          en: "Assessing internal controls and building financial policies and procedures.",
        },
      },
    ],
    deliverables: [
      { ar: "قيود يومية ومطابقات بنكية", en: "Daily bookkeeping and bank reconciliations" },
      { ar: "تقارير شهرية للإدارة", en: "Monthly management reports" },
      { ar: "إقرارات زكوية وضريبية في موعدها", en: "On-time zakat and VAT filings" },
      { ar: "قوائم مالية سنوية", en: "Annual financial statements" },
      { ar: "استشارة مالية شهرية", en: "Monthly advisory session" },
    ],
    industries: [
      { ar: "الشركات الناشئة", en: "Startups" },
      { ar: "المنشآت الصغيرة والمتوسطة", en: "SMEs" },
      { ar: "المطاعم والتجزئة", en: "F&B and retail" },
      { ar: "المقاولات والخدمات", en: "Contracting & services" },
    ],
    tech: ["Odoo", "Qoyod", "Zoho Books", "Excel", "Power BI", "ZATCA"],
    metrics: [
      { value: "+15", label: { ar: "سنة خبرة متوسطة", en: "Avg. years of experience" } },
      { value: "-60%", label: { ar: "مقارنة بتكلفة قسم داخلي", en: "vs. in-house cost" } },
      { value: "0", label: { ar: "غرامات تأخير", en: "Late-filing penalties" } },
    ],
    faqs: [
      {
        q: { ar: "هل المحاسبون معتمدون؟", en: "Are your accountants certified?" },
        a: {
          ar: "نعم، فريقنا يضم محاسبين حاصلين على زمالة SOCPA وCMA وCPA.",
          en: "Yes, our team includes SOCPA, CMA and CPA certified accountants.",
        },
      },
      {
        q: { ar: "كم تكلفة الخدمة؟", en: "How much does it cost?" },
        a: {
          ar: "تبدأ الباقات من مبلغ شهري ثابت حسب حجم العمليات وعدد القيود. احجز استشارة مجانية لنحدد الباقة المناسبة.",
          en: "Plans start at a fixed monthly fee based on transaction volume. Book a free consultation to find your plan.",
        },
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
