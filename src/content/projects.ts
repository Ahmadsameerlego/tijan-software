import type { T } from "@/lib/i18n";
import { showcaseProjects } from "./projects-showcase";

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
  ink?: string;
  layout?: "tour" | "luxury" | "erp" | "showcase";
  /** showcase layout: hero style and signature section */
  hero?: "scene" | "stack" | "control";
  signature?: "chat" | "evm" | "route" | "search" | "twoSides" | "checkout";
  /** a ready-made mockup image used as the full-bleed card cover */
  cover?: string;
  /** domain shown in browser frames */
  url?: string;
  problemTitle?: T;
  solutionTitle?: T;
  scattered?: { ar: string[]; en: string[] };
  links?: { web?: string; ios?: string; android?: string; iosSoon?: boolean };
  moreResults?: { value: string; label: T }[];
  gallery?: {
    app: { src: string; title: T; body: T }[];
    web: { src: string; title: T; body?: T }[];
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
    layout: "tour",
    ink: "#0b1530",
    problemTitle: { ar: "سوق ضخم… ومشتت", en: "A huge market… scattered" },
    solutionTitle: { ar: "كل السوق في مكان واحد", en: "The whole market in one place" },
    scattered: {
      ar: ["صفحات فيسبوك", "جروبات واتساب", "مكالمات", "زيارات للمعارض", "أسعار مش واضحة", "مستعمل من غير ضمان"],
      en: ["Facebook pages", "WhatsApp groups", "Phone calls", "Showroom visits", "Unclear pricing", "Used, no guarantee"],
    },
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
    name: { ar: "تبرا جولد", en: "Tibra Gold" },
    initials: "TG",
    category: { ar: "كل محلات الدهب في صاغتك", en: "Every gold shop in your souq" },
    services: ["web-mobile", "ai"],
    year: "2026",
    platforms: ["Android", "iOS", "Web"],
    color: "#d4a537",
    accent: "#f0cf7a",
    ink: "#0d0b07",
    mock: "mobile",
    featured: true,
    real: true,
    layout: "luxury",
    client: { ar: "كريم محمد", en: "Karim Mohamed" },
    country: { ar: "مصر", en: "Egypt" },
    tagline: { ar: "كل محلات الدهب في صاغتك، بأسعار كل محل.", en: "Every gold shop in your souq, at each shop's price." },
    links: {
      web: "https://tibragold.com/",
      android: "https://play.google.com/store/apps/details?id=com.tibragold.app",
      iosSoon: true,
    },
    summary: {
      ar: "تطبيق وموقع بيجمعوا محلات الدهب في الصاغة في مكان واحد: تقارن سعر الجرام والمصنعية بين المحلات لحظة بلحظة، تتفرج على القطع بالفيديو، وتحجز القطعة قبل ما تنزل.",
      en: "An app and website that bring a gold souq's shops into one place: compare gram prices and workmanship across shops in real time, watch pieces on video, and reserve before you go.",
    },
    challenge: {
      ar: "شراء الدهب في مصر لسه بيتم بالطريقة القديمة: تلف على المحلات محل محل في الصاغة، تسأل عن سعر الجرام والمصنعية في كل واحد، ومفيش أي طريقة تعرف بيها مين أرخص أو القطعة اللي عاجباك موجودة فين. والمحلات نفسها معندهاش قناة رقمية محترمة تعرض فيها شغلها وتوصل لعملاء جداد.",
      en: "Buying gold in Egypt still works the old way: you walk the souq shop by shop asking each one for the gram price and workmanship, with no way to know who's cheaper or where the piece you like actually is. And the shops themselves have no proper digital channel to show their work and reach new buyers.",
    },
    solution: {
      ar: "بنينا منصة فاخرة بهوية سودا ودهبي: أسعار الدهب العالمية والمحلية لحظيًا، وأقل سعر جرام وأقل مصنعية في الصاغة لكل عيار، وصفحة لكل محل فيها قطعه وتقييماته ومواعيده، وفيديوهات للقطع، وحجز القطعة والشات مع المحل من جوه التطبيق، وحاسبة للدهب القديم، وتنبيهات للسعر، ومساعد ذكي يرد على الأسئلة.",
      en: "We built a luxury black-and-gold platform: live global and local gold prices, the lowest gram price and workmanship in the souq for every karat, a page per shop with its pieces, ratings and hours, video reels of pieces, in-app reservation and chat with the shop, an old-gold calculator, price alerts and an AI assistant.",
    },
    problemTitle: { ar: "الصاغة كلها… محل محل", en: "The whole souq… one shop at a time" },
    solutionTitle: { ar: "الصاغة كلها في جيبك", en: "The whole souq in your pocket" },
    scattered: {
      ar: ["لف على المحلات", "سعر الجرام كام؟", "المصنعية كام؟", "مفيش مقارنة", "القطعة موجودة فين؟"],
      en: ["Walk every shop", "Gram price?", "Workmanship?", "No comparison", "Where is that piece?"],
    },
    features: [
      { ar: "أسعار الدهب لحظيًا (عالمي ومحلي)", en: "Live global & local gold prices" },
      { ar: "أقل سعر جرام ومصنعية لكل عيار", en: "Lowest gram & workmanship per karat" },
      { ar: "صفحة لكل محل بتقييماته ومواعيده", en: "Shop pages with ratings & hours" },
      { ar: "فيديوهات Reels للقطع", en: "Video reels of pieces" },
      { ar: "حجز القطعة قبل الزيارة", en: "Reserve before you visit" },
      { ar: "شات مباشر مع المحل", en: "Direct chat with the shop" },
      { ar: "حاسبة الدهب القديم", en: "Old-gold calculator" },
      { ar: "تنبيهات السعر ومساعد ذكي", en: "Price alerts & AI assistant" },
    ],
    results: [
      { value: "120+", label: { ar: "محل دهب في الصاغة", en: "Gold shops onboard" } },
      { value: "5K+", label: { ar: "قطعة معروضة", en: "Pieces listed" } },
      { value: "Live", label: { ar: "أسعار لحظية لكل عيار", en: "Prices for every karat" } },
    ],
    moreResults: [
      { value: "+40%", label: { ar: "زيارات محجوزة مسبقًا للمحلات", en: "Pre-booked shop visits" } },
      { value: "< 1 min", label: { ar: "لمقارنة الصاغة كلها", en: "To compare the whole souq" } },
      { value: "4.8★", label: { ar: "متوسط تقييم المحلات", en: "Average shop rating" } },
    ],
    gallery: {
      app: [
        { src: "/projects/tibra-gold/1.jpg", title: { ar: "السوق كله في شاشة واحدة", en: "The whole market on one screen" }, body: { ar: "سعر الأوقية لحظيًا، وأقل سعر جرام لكل عيار، وأقل مصنعية في الصاغة.", en: "Live ounce price, the lowest gram price per karat and the lowest workmanship in the souq." } },
        { src: "/projects/tibra-gold/3.jpg", title: { ar: "اكتشف وقارن", en: "Discover & compare" }, body: { ar: "الأكثر مشاهدة، عروض السبائك والجنيهات، وحاسبة لقيمة دهبك القديم.", en: "Most viewed, bullion and coin offers, and a calculator for your old gold." } },
        { src: "/projects/tibra-gold/4.jpg", title: { ar: "محلات مميزة وعروض مصنعية", en: "Featured shops & workmanship deals" }, body: { ar: "محلات موثقة بتقييماتها، وخصومات على المصنعية تصل لـ 25%.", en: "Verified shops with ratings and workmanship discounts up to 25%." } },
        { src: "/projects/tibra-gold/5.jpg", title: { ar: "احجزها قبل ما تنزل", en: "Reserve it before you go" }, body: { ar: "تفاصيل القطعة بالوزن والعيار والسعر، واحجزها أو كلم المحل بلمسة.", en: "Weight, karat and price for every piece; reserve it or message the shop in one tap." } },
        { src: "/projects/tibra-gold/7.jpg", title: { ar: "صفحة المحل", en: "The shop page" }, body: { ar: "القطع والعروض والتقييمات والمتابعين ومواعيد الفتح، وأسعار المحل محدّثة كل ساعة.", en: "Pieces, offers, ratings, followers and opening hours, with prices updated hourly." } },
        { src: "/projects/tibra-gold/9.jpg", title: { ar: "Reels للدهب", en: "Gold Reels" }, body: { ar: "شوف القطعة بالفيديو قبل ما تشوفها في المحل، واحجزها من نفس الفيديو.", en: "See the piece on video before you see it in store, and reserve it from the video itself." } },
        { src: "/projects/tibra-gold/10.jpg", title: { ar: "شات مع المحل", en: "Chat with the shop" }, body: { ar: "اسأل عن آخر سعر والعنوان، والمحل يرد عليك مباشرة.", en: "Ask for the final price or address and the shop answers directly." } },
        { src: "/projects/tibra-gold/6.jpg", title: { ar: "وصل جديد", en: "New arrivals" }, body: { ar: "أحدث القطع من كل المحلات بخصوماتها.", en: "The latest pieces from every shop, with their discounts." } },
        { src: "/projects/tibra-gold/11.jpg", title: { ar: "دخول بسيط", en: "Simple sign-in" }, body: { ar: "بالإيميل أو جوجل، ومن غير رقم موبايل.", en: "Email or Google, no phone number required." } },
      ],
      web: [],
    },
    tech: ["React Native", "Laravel", "MySQL", "WebSockets", "TradingView"],
  },
  {
    slug: "tibra-business",
    name: { ar: "تبرا بيزنس", en: "Tibra Business" },
    initials: "TB",
    category: { ar: "نظام ERP لتجارة وتصنيع الذهب", en: "ERP for gold trading & manufacturing" },
    services: ["erp", "automation", "ai"],
    year: "2026",
    platforms: ["Web", "Cloud"],
    color: "#b8892b",
    accent: "#e9c46a",
    ink: "#14110b",
    mock: "dashboard",
    featured: true,
    real: true,
    layout: "erp",
    client: { ar: "كريم محمد", en: "Karim Mohamed" },
    country: { ar: "مصر", en: "Egypt" },
    tagline: { ar: "كل جرام محسوب.", en: "Every gram accounted for." },
    links: { web: "https://business.tibragold.com/" },
    summary: {
      ar: "نظام ERP متخصص لتجار ومصانع الدهب، جملة وقطاعي: أرصدة الدهب بالجرام لكل عيار، والخزائن والمعادن، والمصنع والتشغيل، والجرد، والعملاء، والتقارير والأرباح، في نظام واحد على السحابة.",
      en: "A purpose-built ERP for gold traders and workshops, wholesale and retail: gold balances in grams per karat, treasuries and metals, factory and production, inventory, customers, and reports and profits, in one cloud system.",
    },
    challenge: {
      ar: "تجارة الدهب ليها حسابات مش موجودة في أي برنامج محاسبة عادي: الرصيد بيتحسب بالجرام مش بالجنيه، وكل عيار ليه سعر، وفيه ذهب كسر ومشغول وسبايك، ومصنعية وأجور تشغيل، وحسابات مع المصنع ومع العملاء بالدهب وبالفلوس. التجار كانوا شغالين بالكشكول والـ Excel، والجرد بياخد أيام، ومحدش عارف صافي الربح الحقيقي.",
      en: "Gold trading needs accounting no ordinary software has: balances are kept in grams, not currency; every karat has its own price; there's scrap, worked gold and bullion, workmanship and labor fees, and accounts with the factory and customers in both gold and cash. Traders ran on notebooks and Excel, stock-takes took days, and nobody knew the real net profit.",
    },
    solution: {
      ar: "صممنا ERP من الصفر لعالم الدهب: لوحة تحكم بإجمالي رصيد الدهب لكل عيار والخزنة ومستحقات العملاء والمصنع، وخزائن للنقدية والمعادن (كسر، مشغول، سبايك)، وموديول للمصنع والتشغيل بالدهب والفضة، وجرد عام للمعادن، وتقارير مالية وقائمة دخل وصافي أرباح، ومصروفات، وإعدادات للفواتير والضرايب والخصومات، ومساعد ذكي متوصل بـ Claude أو ChatGPT يحلل بياناتك. ومربوط بأسعار الدهب لحظيًا ومتجر التاجر على تبرا جولد.",
      en: "We designed an ERP from scratch for the gold world: a dashboard with total gold balance per karat, treasury, customer and factory dues; treasuries for cash and metals (scrap, worked, bullion); a factory and production module for gold and silver; a general metals stock-take; financial reports, income statement and net profit; expenses; invoice, tax and discount settings; and an AI assistant connected to Claude or ChatGPT that analyses your data. All tied to live gold prices and the trader's storefront on Tibra Gold.",
    },
    problemTitle: { ar: "حسابات بالجرام… في كشكول", en: "Gram-based books… in a notebook" },
    solutionTitle: { ar: "كل جرام محسوب، لحظة بلحظة", en: "Every gram accounted for, in real time" },
    scattered: {
      ar: ["كشكول", "Excel", "جرد بالأيام", "رصيد بالجرام؟", "صافي الربح كام؟"],
      en: ["Notebooks", "Excel", "Days-long stock-takes", "Balance in grams?", "Real net profit?"],
    },
    features: [
      { ar: "رصيد الدهب بالجرام لكل عيار", en: "Gold balance in grams per karat" },
      { ar: "خزائن النقدية والمعادن", en: "Cash & metal treasuries" },
      { ar: "المصنع والتشغيل والمصنعية", en: "Factory, production & workmanship" },
      { ar: "الجرد العام للدهب والفضة", en: "Gold & silver stock-take" },
      { ar: "قائمة الدخل وصافي الأرباح", en: "Income statement & net profit" },
      { ar: "المصروفات والتقارير المالية", en: "Expenses & financial reports" },
      { ar: "جملة وقطاعي وتعدد الفروع", en: "Wholesale, retail & multi-branch" },
      { ar: "مساعد ذكي بـ Claude أو ChatGPT", en: "AI assistant via Claude or ChatGPT" },
    ],
    results: [
      { value: "9", label: { ar: "موديولات متكاملة", en: "Integrated modules" } },
      { value: "-70%", label: { ar: "وقت الجرد", en: "Stock-take time" } },
      { value: "1 min", label: { ar: "لقائمة الدخل", en: "To an income statement" } },
    ],
    moreResults: [
      { value: "4", label: { ar: "عيارات + فضة بالجرام", en: "Karats + silver in grams" } },
      { value: "0", label: { ar: "فروقات في الخزنة", en: "Treasury discrepancies" } },
      { value: "Live", label: { ar: "ربط بأسعار الدهب", en: "Gold price sync" } },
    ],
    gallery: {
      app: [],
      web: [
        { src: "/projects/tibra-business/1.png", title: { ar: "لوحة التحكم", en: "Dashboard" }, body: { ar: "إجمالي رصيد الدهب لعيار 21، ونقدية الخزنة والبنك، ومستحقات العملاء والمصنع، وحركة الدهب في آخر 14 يوم.", en: "Total gold balance in 21K, cash and bank, customer and factory dues, and gold movement over the last 14 days." } },
        { src: "/projects/tibra-business/2.png", title: { ar: "الخزائن والمعادن", en: "Treasuries & metals" }, body: { ar: "خزنة النقدية، والذهب الكسر والمشغول، والسبايك، بالوارد والصادر والصافي لكل خزنة.", en: "Cash, scrap and worked gold, and bullion, with in, out and net per treasury." } },
        { src: "/projects/tibra-business/3.png", title: { ar: "المصنع والتشغيل", en: "Factory & production" }, body: { ar: "حسابات التشغيل مع المصنع بالدهب والفضة: المطلوب والمسلّم والمتبقي والمديونية.", en: "Production accounts with the factory in gold and silver: due, delivered, remaining and debt." } },
        { src: "/projects/tibra-business/4.png", title: { ar: "الجرد العام", en: "General stock-take" }, body: { ar: "مخزون الدهب والفضة بالجرام، ومبيعات ومشتريات العملاء، وصافي الذهب الكلي بقيمته.", en: "Gold and silver stock in grams, customer sales and purchases, and total net gold with its value." } },
        { src: "/projects/tibra-business/5.png", title: { ar: "التقارير المالية", en: "Financial reports" }, body: { ar: "كشف حساب عميل، وحركة الفترة، والمبيعات والمشتريات والتصفيات والسحوبات، مع تصدير Excel وPDF.", en: "Customer statements, period movements, sales, purchases, settlements and withdrawals, with Excel and PDF export." } },
        { src: "/projects/tibra-business/6.png", title: { ar: "الإعدادات والفواتير", en: "Settings & invoicing" }, body: { ar: "بيانات الفاتورة، وقواعد البيع والضريبة، وسقف الخصم، وتقريب الفواتير.", en: "Invoice details, sales and tax rules, discount ceilings and invoice rounding." } },
        { src: "/projects/tibra-business/7.png", title: { ar: "قائمة الدخل", en: "Income statement" }, body: { ar: "صافي الأرباح شهر بشهر، وبيان الأرباح والخسائر التفصيلي من مكسب المبيعات للمصروفات.", en: "Month-by-month net profit and a detailed P&L from sales margin to expenses." } },
        { src: "/projects/tibra-business/8.png", title: { ar: "المصروفات", en: "Expenses" }, body: { ar: "مصروفات تشغيلية وثابتة، وبنود ومقارنات بالشهر السابق، وتوزيع المصروفات.", en: "Operating and fixed expenses, categories, month-over-month comparison and breakdowns." } },
        { src: "/projects/tibra-business/9.png", title: { ar: "المساعد الذكي", en: "AI assistant" }, body: { ar: "اربط حسابك بـ Claude أو ChatGPT، واسأل عن أرصدتك وأرباحك ومخزونك بلغة طبيعية.", en: "Connect Claude or ChatGPT and ask about your balances, profits and stock in plain language." } },
      ],
    },
    tech: ["Laravel", "MySQL", "React", "Claude API", "OpenAI API"],
  },
  ...showcaseProjects,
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
    featured: false,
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
