import Image from "next/image";
import clsx from "clsx";
import { ArrowDown, Building2, GraduationCap } from "lucide-react";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { CTA } from "../CTA";
import { Counter } from "../Counter";
import { TiltOnScroll } from "./TiltOnScroll";
import { ModuleExplorer } from "./ModuleExplorer";
import { ChatBubbles, RouteLine, StepFlow, TypingSearch } from "./Signatures";
import { BackLink, LinkButtons, MetaList, MoreProjects, ProblemSolution, ResultsBand, ShippedAndStack } from "./CaseShared";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/projects";

type Shot = { src: string; title: { ar: string; en: string }; body?: { ar: string; en: string } };

/** Browser window that keeps the screenshot's own proportions. */
function Window({ src, alt, url, className, priority }: { src: string; alt: string; url?: string; className?: string; priority?: boolean }) {
  return (
    <div className={clsx("overflow-hidden rounded-xl border border-black/10 bg-[#11131a] shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:rounded-2xl", className)}>
      <div dir="ltr" className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2 sm:px-4 sm:py-2.5">
        <span className="size-2 rounded-full bg-[#ff5f57] sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#febc2e] sm:size-2.5" />
        <span className="size-2 rounded-full bg-[#28c840] sm:size-2.5" />
        {url && <span className="mx-auto rounded-md bg-white/5 px-6 py-0.5 text-[10px] text-white/50 sm:px-10">{url}</span>}
      </div>
      <Image src={src} alt={alt} width={2000} height={1145} sizes="(min-width: 1024px) 1000px, 100vw" priority={priority} className="block h-auto w-full bg-white" />
    </div>
  );
}

export function ShowcaseCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const web = p.gallery!.web;
  return (
    <>
      <Hero p={p} lang={lang} web={web} />
      <ResultsBand p={p} lang={lang} />
      <ProblemSolution p={p} lang={lang} />
      <Signature p={p} lang={lang} web={web} />
      <ShippedAndStack p={p} lang={lang} />
      <MoreProjects p={p} lang={lang} />
      <CTA lang={lang} />
    </>
  );
}

/* ---------------- HERO ---------------- */

function HeroText({ p, lang, center }: { p: Project; lang: Locale; center?: boolean }) {
  return (
    <>
      <span className="inline-flex rounded-full border px-4 py-1.5 text-xs font-semibold" style={{ borderColor: `${p.color}80`, color: p.accent }}>
        {p.category[lang]}
      </span>
      <h1 className="mt-7 text-6xl font-black text-fg sm:text-8xl">{p.name[lang]}</h1>
      <p className="mt-4 font-display text-2xl font-bold sm:text-3xl" style={{ color: p.accent }}>{p.tagline?.[lang]}</p>
      <p className={clsx("mt-6 max-w-2xl text-lg leading-9 text-fg-2", center && "mx-auto")}>{p.summary[lang]}</p>
      <div className={clsx("mt-8 flex", center && "justify-center")}>
        <LinkButtons p={p} lang={lang} />
      </div>
    </>
  );
}

function Hero({ p, lang, web }: { p: Project; lang: Locale; web: Shot[] }) {
  const bg = { background: `radial-gradient(60% 55% at 50% 0%, ${p.color}50, transparent 70%), ${p.ink}` };
  const phone = p.gallery!.app[0];

  if (p.hero === "scene") {
    return (
      <section className="theme-dark relative overflow-hidden pt-32 pb-20 sm:pt-40" style={bg}>
        <div className="absolute inset-0 bg-grid mask-fade opacity-30" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <BackLink lang={lang} />
          </Reveal>
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
            <Reveal>
              <HeroText p={p} lang={lang} />
            </Reveal>
            <Reveal delay={0.15} className="relative">
              <div className="absolute -inset-6 rounded-[3rem] blur-3xl" style={{ background: `${p.color}40` }} />
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-black/50 ring-1 ring-white/10 lg:rotate-[-2deg] rtl:lg:rotate-[2deg]">
                <Image src={p.cover!} alt={p.name[lang]} width={2000} height={1333} priority sizes="(min-width: 1024px) 700px, 100vw" className="block h-auto w-full" />
              </div>
              {phone && (
                <div className="absolute -bottom-12 -start-4 w-[26%] overflow-hidden rounded-[1.6rem] border-[5px] border-[#161616] shadow-2xl shadow-black/60 sm:-start-10">
                  <Image src={phone.src} alt={phone.title[lang]} width={1080} height={1920} sizes="200px" className="block h-auto w-full" />
                </div>
              )}
            </Reveal>
          </div>
          <div className="mt-20">
            <MetaList p={p} lang={lang} />
          </div>
        </div>
      </section>
    );
  }

  if (p.hero === "control") {
    const chips = [
      { k: "SPI", v: "0.97" },
      { k: lang === "ar" ? "القيمة المكتسبة" : "Earned value", v: "100%" },
      { k: lang === "ar" ? "مدة المشروع" : "Duration", v: lang === "ar" ? "916 يوم" : "916 days" },
    ];
    return (
      <section className="theme-dark relative overflow-hidden pt-32 sm:pt-40" style={bg}>
        <div className="absolute inset-0 bg-grid mask-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <BackLink lang={lang} />
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-4xl text-center">
            <HeroText p={p} lang={lang} center />
            <div className="mx-auto mt-10 max-w-3xl text-start">
              <MetaList p={p} lang={lang} />
            </div>
          </Reveal>
          <div className="relative mt-16">
            <div className="absolute -inset-x-10 -top-10 bottom-0 rounded-full blur-[100px]" style={{ background: `${p.color}35` }} />
            <TiltOnScroll>
              <Window src={web[0].src} alt={web[0].title[lang]} url={p.url} priority className="relative" />
            </TiltOnScroll>
            <div className="pointer-events-none absolute inset-x-0 -bottom-8 flex justify-center gap-3 sm:gap-5">
              {chips.map((c, i) => (
                <Reveal key={c.k} delay={0.3 + i * 0.12} className="rounded-2xl border border-white/10 bg-[#0e0a1f]/90 px-4 py-3 text-center shadow-2xl backdrop-blur sm:px-6">
                  <div dir="ltr" className="font-display text-xl font-black sm:text-2xl" style={{ color: p.accent }}>{c.v}</div>
                  <div className="text-[11px] text-white/60 sm:text-xs">{c.k}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <div className="h-24" />
      </section>
    );
  }

  // stack: three screens fanned out
  const fan = [web[1] ?? web[0], web[0], web[2] ?? web[0]];
  return (
    <section className="theme-dark relative overflow-hidden pt-32 sm:pt-40" style={bg}>
      <div className="absolute inset-0 bg-grid mask-fade opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <BackLink lang={lang} />
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-4xl text-center">
          <HeroText p={p} lang={lang} center />
        </Reveal>
        <Reveal delay={0.15} className="relative mx-auto mt-16 h-[46vw] max-h-[560px] max-w-6xl">
          <div className="absolute inset-x-[15%] bottom-0 h-2/3 rounded-full blur-[100px]" style={{ background: `${p.color}55` }} />
          {fan.map((s, i) => (
            <div
              key={s.src + i}
              className={clsx(
                "absolute top-0 w-[62%]",
                i === 1 && "start-1/2 z-10 -translate-x-1/2 rtl:translate-x-1/2",
                i === 0 && "start-0 top-[8%] -rotate-6 opacity-80 rtl:rotate-6",
                i === 2 && "end-0 top-[8%] rotate-6 opacity-80 rtl:-rotate-6",
              )}
            >
              <Window src={s.src} alt={s.title[lang]} url={p.url} priority={i === 1} />
            </div>
          ))}
        </Reveal>
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <MetaList p={p} lang={lang} />
      </div>
    </section>
  );
}

/* ---------------- SIGNATURE SECTIONS ---------------- */

function SectionHead({ eyebrow, title, body, center }: { eyebrow: string; title: React.ReactNode; body?: string; center?: boolean }) {
  return (
    <Reveal className={clsx("mb-14 max-w-3xl", center && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-9 text-muted">{body}</p>}
    </Reveal>
  );
}

function Rows({ p, lang, shots }: { p: Project; lang: Locale; shots: Shot[] }) {
  return (
    <div className="space-y-24 sm:space-y-32">
      {shots.map((s, i) => (
        <div key={s.src} className="grid items-center gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Reveal className={clsx(i % 2 === 1 && "lg:order-2")}>
            <Window src={s.src} alt={s.title[lang]} url={p.url} />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="font-display text-6xl font-black opacity-25" style={{ color: p.color }}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-2 text-3xl font-bold text-fg">{s.title[lang]}</h3>
            <p className="mt-4 text-lg leading-9 text-muted">{s.body?.[lang]}</p>
          </Reveal>
        </div>
      ))}
    </div>
  );
}

function Signature({ p, lang, web }: { p: Project; lang: Locale; web: Shot[] }) {
  const ar = lang === "ar";
  const dark = { background: `radial-gradient(60% 80% at 100% 50%, ${p.color}35, transparent 60%), ${p.ink}` };

  switch (p.signature) {
    case "chat": {
      const chat = web[1];
      const phone = p.gallery!.app[0];
      const msgs = ar
        ? [{ text: "السلام عليكم، عندكم كشف بيطري للخيول يوم السبت؟" }, { me: true, text: "أهلًا بيك! أيوه متاح من 10 الصبح، أحجزلك؟" }, { text: "تمام، 11 لو سمحت 🐎" }]
        : [{ text: "Hi! Do you have a vet visit for horses on Saturday?" }, { me: true, text: "Hello! Yes, from 10 am. Shall I book you in?" }, { text: "Perfect, 11 please 🐎" }];
      return (
        <>
          <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={dark}>
            <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
              <Reveal>
                <Eyebrow>{ar ? "شات لحظي" : "Real-time chat"}</Eyebrow>
                <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{chat.title[lang]}</h2>
                <p className="mt-5 text-lg leading-9 text-fg-2">{chat.body?.[lang]}</p>
              </Reveal>
              <div className="relative">
                <Reveal>
                  <Window src={chat.src} alt={chat.title[lang]} url={p.url} />
                </Reveal>
                <div className="absolute -bottom-10 end-2 w-[72%] max-w-sm sm:-end-6">
                  <ChatBubbles msgs={msgs} color={p.color} />
                </div>
              </div>
            </div>
          </section>
          <section className="py-24 sm:py-32">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1fr_300px]">
              <Reveal>
                <Eyebrow>{ar ? "موبايل أولًا" : "Mobile first"}</Eyebrow>
                <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{phone.title[lang]}</h2>
                <p className="mt-5 max-w-lg text-lg leading-9 text-muted">{phone.body[lang]}</p>
              </Reveal>
              <Reveal delay={0.1} className="mx-auto w-64 overflow-hidden rounded-[2.2rem] border-[7px] border-[#161616] shadow-2xl shadow-black/30">
                <Image src={phone.src} alt={phone.title[lang]} width={1080} height={1920} sizes="260px" className="block h-auto w-full" />
              </Reveal>
            </div>
          </section>
        </>
      );
    }

    case "evm": {
      const tiles = [
        { to: 916, suffix: ar ? " يوم" : " days", k: ar ? "مدة المشروع" : "Project duration", d: ar ? "من تاريخ البداية المخطط لتاريخ النهاية." : "From baseline start to baseline finish." },
        { to: 46061693, k: ar ? "ميزانية المشروع" : "Project budget", d: ar ? "الميزانية المعتمدة موزعة على الأنشطة." : "Approved budget spread across activities." },
        { to: 47502348, k: ar ? "القيمة المخططة (PV)" : "Planned value (PV)", d: ar ? "المفروض يكون اتنفذ كام لحد النهارده." : "What should be done by today." },
        { to: 97, prefix: "0.", k: "SPI", d: ar ? "مؤشر أداء الجدول: أقل من 1 يعني فيه تأخير." : "Schedule performance: below 1 means behind." },
      ];
      return (
        <>
          <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={dark}>
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead
                eyebrow={ar ? "القيمة المكتسبة" : "Earned value"}
                title={
                  <>
                    {ar ? "الأرقام بتتحسب " : "The numbers calculate "}
                    <span style={{ color: p.accent }}>{ar ? "لوحدها" : "themselves"}</span>
                  </>
                }
                body={ar ? "كل ما المهندس يحدّث نسبة إنجاز نشاط، اللوحة بتعيد حساب المؤشرات دي فورًا. أرقام حقيقية من مشروع مول تجاري على النظام." : "Every time an engineer updates an activity's progress, the dashboard recalculates these instantly. Real figures from a shopping-mall project on the system."}
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {tiles.map((t, i) => (
                  <Reveal key={t.k} delay={i * 0.08} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                    <div className="text-sm text-fg-2">{t.k}</div>
                    <div className="mt-3 font-display text-3xl font-black" style={{ color: i === 3 ? "#fb7185" : p.accent }}>
                      <span dir="ltr" className="inline-block">
                        {t.prefix}
                        <Counter to={t.to} lang={lang} />
                      </span>
                      {t.suffix}
                    </div>
                    <p className="mt-3 text-sm leading-7 text-muted">{t.d}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section className="bg-surface-2 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead
                eyebrow={ar ? "جولة في النظام" : "System tour"}
                title={
                  <>
                    {ar ? "5 موديولات، " : "5 modules, "}
                    <span style={{ color: p.color }}>{ar ? "موقع واحد" : "one site"}</span>
                  </>
                }
                body={ar ? "اختار أي موديول وشوف شاشته الحقيقية." : "Pick any module to see its real screen."}
              />
              <ModuleExplorer modules={web.map((w) => ({ src: w.src, title: w.title[lang], body: w.body?.[lang] ?? "" }))} color={p.color} url={p.url} fit="contain" />
            </div>
          </section>
        </>
      );
    }

    case "route": {
      const stops = ar
        ? [
            { title: "المزاد", body: "مزايدة على العربية من مزادات أمريكا." },
            { title: "النقل الداخلي", body: "من ساحة المزاد لميناء الشحن." },
            { title: "الشحن البحري", body: "في حاوية لحد الميناء." },
            { title: "التخليص", body: "الأوراق والجمارك." },
            { title: "التسليم", body: "العربية عند العميل." },
          ]
        : [
            { title: "Auction", body: "Bid on the car at US auctions." },
            { title: "Inland", body: "From the auction yard to the port." },
            { title: "Ocean", body: "Containerized to the destination port." },
            { title: "Clearance", body: "Paperwork and customs." },
            { title: "Delivery", body: "The car reaches the customer." },
          ];
      return (
        <>
          <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={dark}>
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead
                center
                eyebrow={ar ? "رحلة العربية" : "The car's journey"}
                title={
                  <>
                    {ar ? "5 محطات… " : "5 stops… "}
                    <span style={{ color: p.accent }}>{ar ? "شاشة واحدة" : "one screen"}</span>
                  </>
                }
                body={ar ? "الموقع والتطبيق بيشرحوا الرحلة دي للتاجر، وبيخلوه يتابع كل عربية في أي محطة." : "The site and app explain this journey to dealers and let them follow every car at every stop."}
              />
              <RouteLine stops={stops} color={p.color} accent={p.accent} />
            </div>
          </section>
          <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead eyebrow={ar ? "الشاشات" : "The screens"} title={ar ? "هوية تليق بشركة شحن دولية" : "An identity worthy of a global shipper"} />
              <Rows p={p} lang={lang} shots={web} />
            </div>
          </section>
        </>
      );
    }

    case "search": {
      const queries = ar ? ["شاورما قريبة", "صيدلية مفتوحة دلوقتي", "محل موبايلات في عمّان", "كافيه للشغل"] : ["shawarma near me", "pharmacy open now", "phone shop in Amman", "café to work from"];
      const cats = ar
        ? [["مطاعم", "120"], ["ملابس", "180"], ["إلكترونيات", "95"], ["جمال", "60"], ["مقاهي", "140"], ["صيدليات", "75"], ["مجوهرات", "40"], ["خدمات", "90"]]
        : [["Restaurants", "120"], ["Fashion", "180"], ["Electronics", "95"], ["Beauty", "60"], ["Cafés", "140"], ["Pharmacies", "75"], ["Jewelry", "40"], ["Services", "90"]];
      return (
        <>
          <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={dark}>
            <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
              <SectionHead center eyebrow={ar ? "ابحث" : "Search"} title={ar ? "اكتب اللي محتاجه… والباقي علينا" : "Type what you need, we'll find it"} />
              <Reveal>
                <TypingSearch queries={queries} placeholder={ar ? "ابحث عن متجر أو خدمة" : "Search stores or services"} color={p.color} />
              </Reveal>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {cats.map(([c, n], i) => (
                  <Reveal key={c} delay={0.1 + i * 0.06} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3" style={{ rotate: `${[-3, 2, -1, 3, -2, 1, -3, 2][i]}deg` }}>
                    <span className="font-semibold text-fg">{c}</span>
                    <span className="ms-2 text-sm" style={{ color: p.accent }}>{n}+</span>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
          <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead eyebrow={ar ? "الشاشات" : "The screens"} title={ar ? "من البحث… لباب المحل" : "From search to the shop door"} body={ar ? "اسحب عشان تشوف الرحلة كلها." : "Swipe through the whole journey."} />
            </div>
            <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
              {web.map((s, i) => (
                <Reveal key={s.src} delay={i * 0.08} className="w-[85vw] max-w-3xl shrink-0 snap-center">
                  <Window src={s.src} alt={s.title[lang]} url={p.url} />
                  <h3 className="mt-6 text-2xl font-bold text-fg">
                    <span style={{ color: p.color }}>{String(i + 1).padStart(2, "0")} · </span>
                    {s.title[lang]}
                  </h3>
                  <p className="mt-2 text-muted leading-8">{s.body?.[lang]}</p>
                </Reveal>
              ))}
            </div>
          </section>
        </>
      );
    }

    case "twoSides": {
      const flow = ar ? ["طلب", "عروض", "مقارنة", "موافقة", "توريد", "تقرير"] : ["Request", "Offers", "Compare", "Approve", "Deliver", "Report"];
      const schools = ar ? ["تنشر طلبها في دقيقة", "تستقبل عروض من موردين موثقين", "تقارن وتوافق بموافقات موثقة", "تتابع الإنفاق بالتقارير"] : ["Post a request in a minute", "Receive offers from verified suppliers", "Compare and approve with a paper trail", "Track spending with reports"];
      const suppliers = ar ? ["إشعار فوري بكل طلب جديد", "تقديم وإدارة العروض", "وصول لمدارس جديدة", "دفع آمن ومنظم"] : ["Instant alert on every new request", "Submit and manage offers", "Reach new schools", "Secure, organized payment"];
      const Side = ({ icon: I, title, items, c }: { icon: typeof GraduationCap; title: string; items: string[]; c: string }) => (
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
          <span className="grid size-14 place-items-center rounded-2xl text-white" style={{ background: c }}>
            <I className="size-7" />
          </span>
          <h3 className="mt-6 text-2xl font-bold text-fg">{title}</h3>
          <ul className="mt-5 space-y-3">
            {items.map((x) => (
              <li key={x} className="flex items-center gap-3 text-fg-2">
                <span className="size-1.5 rounded-full" style={{ background: c }} />
                {x}
              </li>
            ))}
          </ul>
        </div>
      );
      return (
        <>
          <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={dark}>
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead
                center
                eyebrow={ar ? "طرفين" : "Two sides"}
                title={
                  <>
                    {ar ? "المدرسة " : "The school "}
                    <span style={{ color: p.accent }}>{ar ? "والمورد" : "and the supplier"}</span>
                    {ar ? "… على نفس الصفحة" : ", on the same page"}
                  </>
                }
              />
              <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
                <Reveal>
                  <Side icon={GraduationCap} title={ar ? "للمدارس" : "For schools"} items={schools} c={p.color} />
                </Reveal>
                <div className="flex flex-row flex-wrap justify-center gap-2 lg:flex-col lg:items-center">
                  {flow.map((f, i) => (
                    <Reveal key={f} delay={0.15 + i * 0.12} className="flex flex-col items-center">
                      <span className="rounded-full px-5 py-2 text-sm font-semibold text-white" style={{ background: i % 2 ? p.accent : p.color }}>{f}</span>
                      {i < flow.length - 1 && <ArrowDown className="my-1 hidden size-4 text-white/40 lg:block" />}
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={0.1}>
                  <Side icon={Building2} title={ar ? "للموردين" : "For suppliers"} items={suppliers} c={p.accent} />
                </Reveal>
              </div>
            </div>
          </section>
          <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <SectionHead eyebrow={ar ? "الشاشات" : "The screens"} title={ar ? "واجهة بتبني الثقة من أول سكرول" : "An interface that builds trust from the first scroll"} />
              <Rows p={p} lang={lang} shots={web.slice(1, 4)} />
            </div>
          </section>
        </>
      );
    }

    case "checkout":
      return (
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHead
              center
              eyebrow={ar ? "رحلة الشراء" : "The buying journey"}
              title={
                <>
                  {ar ? "5 خطوات " : "5 steps "}
                  <span style={{ color: p.color }}>{ar ? "من الفنجان للباب" : "from cup to door"}</span>
                </>
              }
              body={ar ? "دوس على أي خطوة وشوف شاشتها الحقيقية." : "Tap any step to see its real screen."}
            />
            <StepFlow steps={web.map((w) => ({ src: w.src, title: w.title[lang], body: w.body?.[lang] ?? "" }))} color={p.color} url={p.url ?? ""} />
          </div>
        </section>
      );

    default:
      return (
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Rows p={p} lang={lang} shots={web} />
          </div>
        </section>
      );
  }
}
