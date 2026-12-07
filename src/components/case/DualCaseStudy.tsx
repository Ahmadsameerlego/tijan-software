import { Bell, ClipboardList, Hammer, LayoutTemplate, LifeBuoy, ShieldCheck, ShoppingBag, Users } from "lucide-react";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { CTA } from "../CTA";
import { PhoneFrame } from "./Frames";
import { BrandSwitch, PhoneSteps } from "./Signatures";
import { BackLink, MetaList, MoreProjects, ProblemSolution, ResultsBand, ShippedAndStack } from "./CaseShared";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/projects";

export function DualCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const app = p.gallery!.app;
  const by = (n: number) => app.find((a) => a.src.endsWith(`/${n}.jpg`)) ?? app[0];
  const calc = [7, 8, 9, 10, 11].map(by);
  const journey = [by(4), by(5), by(6)];
  const tour = [by(1), by(2), by(3)];
  const gold = `linear-gradient(110deg, ${p.accent}, ${p.color} 45%, #fff1c2 60%, ${p.color})`;

  const brands = ar
    ? [
        { name: "بيتك", country: "مصر", facts: ["EGP", "VAT 14%", "+20"], bg: p.color, fg: "#0f0d0a" },
        { name: "تيجان", country: "السعودية", facts: ["SAR", "VAT 15%", "+966"], bg: "#1c2d55", fg: "#f3d27a" },
      ]
    : [
        { name: "Betak", country: "Egypt", facts: ["EGP", "VAT 14%", "+20"], bg: p.color, fg: "#0f0d0a" },
        { name: "Tijan", country: "Saudi Arabia", facts: ["SAR", "VAT 15%", "+966"], bg: "#1c2d55", fg: "#f3d27a" },
      ];

  const admin = [
    { icon: Users, t: ar ? "CRM والمبيعات" : "CRM & sales", d: ar ? "عملاء محتملين، فرص، عروض أسعار، عقود ومدفوعات." : "Leads, opportunities, quotes, contracts and payments." },
    { icon: Hammer, t: ar ? "مراحل المشروع" : "Project stages", d: ar ? "كل مرحلة بتحديثات مصورة يشوفها العميل في التطبيق." : "Every stage with photo updates the customer sees in the app." },
    { icon: ShieldCheck, t: ar ? "الاستلام والضمان" : "Handover & warranty", d: ar ? "محضر استلام وضمان مربوط بكل مشروع." : "Handover records and a warranty tied to each project." },
    { icon: ShoppingBag, t: ar ? "المتجر" : "Store", d: ar ? "طلبات، دفع Paymob، وشحن." : "Orders, Paymob payments and shipping." },
    { icon: LayoutTemplate, t: ar ? "المحتوى" : "Content", d: ar ? "بانرات، أقسام، باقات، Reels وسابقة أعمال." : "Banners, sections, packages, reels and portfolio." },
    { icon: LifeBuoy, t: ar ? "ما بعد البيع" : "After-sales", d: ar ? "تذاكر وزيارات صيانة لحد ما تتقفل." : "Tickets and maintenance visits through to closure." },
    { icon: Bell, t: ar ? "شات وإشعارات" : "Chat & notifications", d: ar ? "تواصل مباشر وإشعارات لحظية بـ Firebase." : "Direct chat and real-time Firebase notifications." },
    { icon: ClipboardList, t: ar ? "صلاحيات حسب العلامة" : "Brand-aware roles", d: ar ? "كل موظف يشوف علامته وصلاحياته بس." : "Each employee sees only their brand and permissions." },
  ];

  return (
    <div
      className="theme-dark"
      style={
        {
          background: p.ink,
          "--bg": p.ink,
          "--surface": "#191612",
          "--surface-2": "#201c16",
          "--line": "rgb(212 161 42 / 0.18)",
          "--glass-border": "rgb(212 161 42 / 0.2)",
        } as React.CSSProperties
      }
    >
      {/* HERO */}
      <section className="relative overflow-hidden pt-32 sm:pt-40" style={{ background: `radial-gradient(55% 60% at 50% 30%, ${p.color}38, transparent 70%), ${p.ink}` }}>
        <div className="absolute inset-0 bg-grid mask-fade opacity-25" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <BackLink lang={lang} />
          </Reveal>
          <Reveal className="mx-auto mt-8 max-w-4xl text-center">
            <p className="text-sm font-semibold tracking-[0.2em] text-subtle">{p.category[lang]}</p>
            <h1 className="mt-6 bg-clip-text pb-3 text-6xl font-black text-transparent sm:text-8xl" style={{ backgroundImage: gold }}>
              {p.name[lang]}
            </h1>
            <p className="mt-3 font-display text-2xl font-bold text-fg sm:text-3xl">{p.tagline?.[lang]}</p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-fg-2">{p.summary[lang]}</p>
            <div className="mt-8">
              <BrandSwitch brands={brands} />
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto mt-14 flex max-w-5xl items-end justify-center">
            <div className="absolute inset-x-[15%] bottom-0 h-2/3 rounded-full blur-[90px]" style={{ background: `${p.color}50` }} />
            {[by(3), by(1), by(11)].map((s, i) => (
              <PhoneFrame
                key={s.src}
                src={s.src}
                alt={s.title[lang]}
                priority
                className={
                  i === 1
                    ? "relative z-10 mx-[-2%] w-[38%] max-w-[290px] translate-y-6"
                    : `relative w-[30%] max-w-[230px] translate-y-20 opacity-90 ${i === 0 ? "-rotate-[8deg]" : "rotate-[8deg]"}`
                }
              />
            ))}
          </Reveal>
        </div>
      </section>

      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-10 sm:px-8">
        <MetaList p={p} lang={lang} />
      </div>
      <div className="pt-10">
        <ResultsBand p={p} lang={lang} />
      </div>
      <ProblemSolution p={p} lang={lang} />

      {/* ONE CORE */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>{ar ? "المعمارية" : "Architecture"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "قلب واحد… " : "One core, "}
              <span style={{ color: p.accent }}>{ar ? "و3 واجهات" : "three faces"}</span>
            </h2>
            <p className="mt-5 text-lg leading-9 text-muted">
              {ar ? "تطبيقين بنفس المزايا بالظبط، كل واحد بهويته وعملته وضريبته، ولوحة إدارة واحدة، وكلهم على باك إند واحد بيفصل بيانات كل علامة." : "Two apps with exactly the same features, each with its own identity, currency and tax, plus one admin, all on a single backend that keeps each brand's data apart."}
            </p>
          </Reveal>
          <div className="relative mt-16 grid gap-6 md:grid-cols-3">
            <div className="absolute inset-x-[16%] top-1/2 hidden h-px md:block" style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }} />
            {[
              { t: ar ? "تطبيق بيتك" : "Betak app", s: ar ? "مصر · iOS و Android" : "Egypt · iOS & Android", c: p.color, fg: "#0f0d0a", tags: ["EGP", "VAT 14%", "+20"] },
              { t: ar ? "Core API" : "Core API", s: "NestJS · Prisma · PostgreSQL · Redis", c: "#ffffff", fg: "#0f0d0a", tags: ["Paymob", "Firebase", "R2"], core: true },
              { t: ar ? "تطبيق تيجان" : "Tijan app", s: ar ? "السعودية · iOS و Android" : "Saudi Arabia · iOS & Android", c: "#1c2d55", fg: "#f3d27a", tags: ["SAR", "VAT 15%", "+966"] },
            ].map((n, i) => (
              <Reveal key={n.t} delay={i * 0.12} className={`relative rounded-3xl border p-7 text-center ${n.core ? "border-transparent md:-my-4 md:py-11" : "border-line bg-surface"}`} style={n.core ? { background: `linear-gradient(160deg, ${p.color}, #8a6514)` } : undefined}>
                <span className="mx-auto grid size-14 place-items-center rounded-2xl font-display text-lg font-black" style={{ background: n.c, color: n.fg }}>
                  {n.core ? "API" : n.t.split(" ").pop()!.slice(0, 1)}
                </span>
                <h3 className={`mt-5 text-2xl font-bold ${n.core ? "text-[#0f0d0a]" : "text-fg"}`}>{n.t}</h3>
                <p className={`mt-1 text-sm ${n.core ? "text-[#0f0d0a]/70" : "text-muted"}`}>{n.s}</p>
                <div dir="ltr" className="mt-5 flex flex-wrap justify-center gap-2">
                  {n.tags.map((t) => (
                    <span key={t} className={`rounded-full px-3 py-1 text-xs font-semibold ${n.core ? "bg-[#0f0d0a]/15 text-[#0f0d0a]" : "border border-line text-fg-2"}`}>{t}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mx-auto mt-6 max-w-md rounded-3xl border border-dashed border-line p-6 text-center">
            <h3 className="text-xl font-bold text-fg">{ar ? "لوحة الإدارة الموحدة" : "Unified admin"}</h3>
            <p className="mt-1 text-sm text-muted">{ar ? "Next.js · العلامتين من مكان واحد" : "Next.js · both brands from one place"}</p>
          </Reveal>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-24 sm:py-32" style={{ background: `radial-gradient(50% 70% at 70% 50%, ${p.color}22, transparent 70%)` }}>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mb-14 max-w-3xl">
            <Eyebrow>{ar ? "حاسبة المطبخ" : "Kitchen calculator"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "سعر مطبخك في " : "Your kitchen priced in "}
              <span style={{ color: p.accent }}>{ar ? "5 خطوات" : "5 steps"}</span>
            </h2>
            <p className="mt-5 text-lg leading-9 text-muted">
              {ar ? "بدل ما العميل يستنى مهندس يحسب، بيختار الفئة والخامة والمقاسات والإضافات ويطلع له سعر تقريبي فوري، ومنه يحجز معاينة على طول." : "Instead of waiting for an engineer, customers pick a tier, material, measurements and add-ons and get an instant estimate, then book an inspection straight from it."}
            </p>
          </Reveal>
          <PhoneSteps steps={calc.map((c) => ({ src: c.src, title: c.title[lang], body: c.body[lang] }))} color={p.color} ink={p.ink!} />
        </div>
      </section>

      {/* JOURNEY */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>{ar ? "رحلة العميل" : "The customer journey"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "شوف. " : "See. "}
              <span style={{ color: p.accent }}>{ar ? "اختار. " : "Choose. "}</span>
              {ar ? "احجز." : "Book."}
            </h2>
          </Reveal>
          <div className="relative mt-16 grid gap-14 md:grid-cols-3">
            <div className="absolute inset-x-[16%] top-[38%] hidden h-px md:block" style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }} />
            {journey.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.12} className="relative text-center">
                <PhoneFrame src={s.src} alt={s.title[lang]} className="mx-auto w-56" />
                <span className="relative z-10 mx-auto -mt-6 grid size-12 place-items-center rounded-full font-display text-lg font-black" style={{ background: p.color, color: p.ink }}>
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-bold text-fg">{s.title[lang]}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-8 text-muted">{s.body[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOME TOUR */}
      <section className="bg-surface-2 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow>{ar ? "داخل التطبيق" : "Inside the app"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{ar ? "كل خدمات البيت من شاشة واحدة" : "Every home service from one screen"}</h2>
            <ul className="mt-8 space-y-5">
              {tour.map((s) => (
                <li key={s.src}>
                  <h3 className="text-lg font-bold" style={{ color: p.accent }}>{s.title[lang]}</h3>
                  <p className="mt-1 leading-8 text-muted">{s.body[lang]}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="grid grid-cols-3 gap-4">
            {tour.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.1} className={i === 1 ? "translate-y-10" : ""}>
                <PhoneFrame src={s.src} alt={s.title[lang]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADMIN */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-14 max-w-3xl">
            <Eyebrow>{ar ? "لوحة الإدارة" : "The admin"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{ar ? "الشركة كلها بتشتغل من هنا" : "The whole company runs from here"}</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {admin.map((m, i) => (
              <Reveal key={m.t} delay={(i % 4) * 0.06} className="rounded-3xl border border-line bg-surface p-6">
                <m.icon className="size-7" style={{ color: p.color }} />
                <h3 className="mt-5 text-lg font-bold text-fg">{m.t}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{m.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ShippedAndStack p={p} lang={lang} />
      <MoreProjects p={p} lang={lang} />
      <CTA lang={lang} />
    </div>
  );
}
