import Link from "next/link";
import { ArrowUpRight, Calculator, Check, FileCheck2, Quote, Scale, TrendingUp } from "lucide-react";
import clsx from "clsx";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/Marquee";
import { Section, SectionHeading, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Counter } from "@/components/Counter";
import { ProjectCard } from "@/components/ProjectCard";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Button } from "@/components/Button";
import { href, isLocale, ui } from "@/lib/i18n";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { clients, faqs, process, stats, techStack, testimonials, values } from "@/content/site";
import { notFound } from "next/navigation";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Hero lang={lang} />

      {/* clients */}
      <div className="border-y border-white/[0.06] bg-ink-900/40 py-10">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-slate-500">
          {ar ? "شركاء نجاح نفخر بهم" : "Partners in success"}
        </p>
        <Marquee items={clients} />
      </div>

      {/* services bento */}
      <Section id="services">
        <SectionHeading
          eyebrow={ar ? "خدماتنا" : "What we do"}
          title={
            ar ? (
              <>كل ما تحتاجه شركتك <span className="text-gold-gradient">تقنيًا وماليًا</span> تحت سقف واحد</>
            ) : (
              <>Everything your company needs, <span className="text-gold-gradient">tech and finance</span>, under one roof</>
            )
          }
          body={
            ar
              ? "نجمع بين هندسة البرمجيات والخبرة المالية العميقة، فنبني لك الأنظمة ونشغّلها ونحوّل أرقامك إلى قرارات."
              : "We combine software engineering with deep financial expertise: we build your systems, run them, and turn your numbers into decisions."
          }
          action={<Button href={href(lang, "/services")} variant="ghost">{ui.common.allServices[lang]}</Button>}
        />
        <div className="grid gap-4 md:grid-cols-6">
          {services.map((s, i) => (
            <Reveal
              key={s.slug}
              delay={i * 0.06}
              className={i === 0 ? "md:col-span-4" : i === 5 ? "md:col-span-6" : "md:col-span-2"}
            >
              <Link
                href={href(lang, `/services/${s.slug}`)}
                className={clsx(
                  "group relative flex h-full min-h-72 flex-col overflow-hidden rounded-3xl border border-white/[0.08] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/40 sm:p-8",
                  s.category === "finance" ? "bg-gradient-to-br from-gold-500/[0.12] via-ink-900 to-ink-900" : "bg-ink-900/70",
                )}
              >
                <div className="absolute -end-20 -top-20 size-56 rounded-full bg-gold-500/0 blur-3xl transition-all duration-700 group-hover:bg-gold-500/15" />
                <div className="relative flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-2xl border border-gold-500/25 bg-gradient-to-b from-gold-500/20 to-gold-500/5 text-gold-300 transition-all duration-500 group-hover:scale-110 group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-ink-950">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <span className="font-display text-sm text-slate-600">0{i + 1}</span>
                </div>
                <h3 className="relative mt-8 text-xl font-bold text-white sm:text-2xl">{s.title[lang]}</h3>
                <p className="relative mt-3 max-w-lg text-sm leading-7 text-slate-400">{s.short[lang]}</p>
                {(i === 0 || i === 5) && (
                  <div className="relative mt-5 flex flex-wrap gap-2">
                    {s.features.slice(0, 4).map((f) => (
                      <span key={f.title.en} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300">
                        {f.title[lang]}
                      </span>
                    ))}
                  </div>
                )}
                <span className="relative mt-auto flex items-center gap-1.5 pt-8 text-sm font-medium text-gold-400">
                  {ui.common.learnMore[lang]}
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* stats */}
      <section className="relative py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={i} delay={i * 0.08} className="border-white/[0.06] p-8 text-center odd:border-e lg:border-e lg:last:border-e-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0">
                <div className="font-display text-4xl font-extrabold text-gold-gradient sm:text-6xl">
                  <Counter to={s.value} suffix={s.suffix} lang={lang} />
                </div>
                <div className="mt-3 text-sm text-slate-400">{s.label[lang]}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* featured work */}
      <Section id="work">
        <SectionHeading
          eyebrow={ar ? "أعمال مختارة" : "Selected work"}
          title={ar ? <>مشاريع <span className="text-gold-gradient">صنعت الفرق</span></> : <>Projects that <span className="text-gold-gradient">made a difference</span></>}
          body={ar ? "نماذج من منتجات وأنظمة بنيناها لعملائنا، ونتائج حقيقية يمكن قياسها." : "A selection of products and systems we've built for clients, with measurable results."}
          action={<Button href={href(lang, "/work")} variant="ghost">{ui.common.allWork[lang]}</Button>}
        />
        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 0.1}>
              <ProjectCard p={p} lang={lang} large />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* finance band */}
      <Section className="overflow-hidden">
        <div className="absolute inset-y-0 start-0 w-1/2 bg-gradient-to-r rtl:bg-gradient-to-l from-gold-500/[0.05] to-transparent" />
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>{ar ? "الاستشارات المالية" : "Financial advisory"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold leading-[1.3] text-white sm:text-5xl sm:leading-[1.2]">
              {ar ? (
                <>ما عندك محاسب؟ <span className="text-gold-gradient">عندنا نخبة منهم</span></>
              ) : (
                <>No accountant? <span className="text-gold-gradient">We have the best</span></>
              )}
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-400 sm:text-lg">
              {ar
                ? "فريقنا من المحاسبين القانونيين والمستشارين الماليين بخبرة تتجاوز ١٥ سنة في السوق السعودي يدير حساباتك، يقدّم إقراراتك في موعدها، ويعطيك صورة مالية واضحة لتتخذ قراراتك بثقة، بتكلفة أقل بكثير من قسم مالي داخلي."
                : "Our chartered accountants and financial advisors, with 15+ years in the Saudi market, run your books, file on time, and give you a clear financial picture to decide with confidence, at a fraction of the cost of an in-house team."}
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {(ar
                ? ["محاسب مخصص لشركتك", "إقرارات الزكاة وضريبة القيمة المضافة", "قوائم مالية معتمدة", "مدير مالي عند الطلب"]
                : ["A dedicated accountant", "Zakat & VAT filings", "Certified financial statements", "CFO on demand"]
              ).map((t) => (
                <li key={t} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="grid size-6 place-items-center rounded-full bg-gold-500/15 text-gold-400">
                    <Check className="size-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button href={href(lang, "/services/financial-consulting")}>{ui.common.learnMore[lang]}</Button>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="absolute inset-10 rounded-full bg-gold-500/15 blur-[90px]" />
            <div className="relative grid grid-cols-2 gap-4">
              {[
                { icon: Calculator, v: "12,400+", l: ar ? "قيد محاسبي شهريًا" : "Monthly journal entries" },
                { icon: FileCheck2, v: "100%", l: ar ? "إقرارات في موعدها" : "On-time filings" },
                { icon: TrendingUp, v: "-60%", l: ar ? "توفير مقارنة بقسم داخلي" : "Savings vs. in-house" },
                { icon: Scale, v: "IFRS", l: ar ? "قوائم وفق المعايير الدولية" : "Compliant statements" },
              ].map((c, i) => (
                <div key={i} className={clsx("rounded-3xl glass p-6 sm:p-7", i % 2 === 1 && "translate-y-8")}>
                  <c.icon className="size-6 text-gold-400" />
                  <div dir="ltr" className="mt-6 text-end font-display text-3xl font-bold text-white ltr:text-start">{c.v}</div>
                  <div className="mt-2 text-sm text-slate-400">{c.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* why */}
      <Section>
        <SectionHeading
          center
          eyebrow={ar ? "لماذا تيجان" : "Why Tijan"}
          title={ar ? <>لأن مشروعك <span className="text-gold-gradient">يستحق الأفضل</span></> : <>Because your project <span className="text-gold-gradient">deserves the best</span></>}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={i} delay={i * 0.08} className="group rounded-3xl border border-white/[0.08] bg-ink-900/60 p-7 transition-colors hover:border-gold-500/30">
              <span className="grid size-12 place-items-center rounded-xl bg-gold-500/10 text-gold-400 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                <Icon name={v.icon} className="size-6" />
              </span>
              <h3 className="mt-6 text-lg font-bold text-white">{v.title[lang]}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{v.body[lang]}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* process */}
      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow={ar ? "منهجية العمل" : "How we work"}
          title={ar ? <>من الفكرة إلى النمو، <span className="text-gold-gradient">بخمس خطوات واضحة</span></> : <>From idea to growth, <span className="text-gold-gradient">in five clear steps</span></>}
        />
        <div className="relative grid gap-6 lg:grid-cols-5">
          <div className="absolute top-7 hidden h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent lg:block" />
          {process.map((s, i) => (
            <Reveal key={i} delay={i * 0.1} className="relative">
              <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-gold-500/30 bg-ink-800 font-display text-lg font-bold text-gold-300 shadow-[0_0_30px_-5px] shadow-gold-500/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{s.title[lang]}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{s.body[lang]}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* tech */}
      <section className="py-16">
        <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-slate-500">
          {ar ? "تقنيات نتقنها" : "Technologies we master"}
        </p>
        <Marquee items={techStack} />
      </section>

      {/* testimonials */}
      <Section>
        <SectionHeading
          center
          eyebrow={ar ? "آراء العملاء" : "Testimonials"}
          title={ar ? <>كلام عملائنا <span className="text-gold-gradient">أبلغ من كلامنا</span></> : <>Our clients <span className="text-gold-gradient">say it best</span></>}
        />
        <div className="grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={(i % 2) * 0.1} className="relative rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-8 sm:p-10">
              <Quote className="size-9 text-gold-500/40 rtl:-scale-x-100" />
              <p className="mt-5 text-lg leading-9 text-slate-200">{t.quote[lang]}</p>
              <div className="mt-8 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 font-display text-lg font-bold text-ink-950">
                  {t.name[lang].replace(/^(م\.|أ\.|Eng\.)\s*/, "").charAt(0)}
                </span>
                <div>
                  <div className="font-semibold text-white">{t.name[lang]}</div>
                  <div className="text-sm text-slate-500">{t.role[lang]}</div>
                </div>
                <span className="ms-auto text-sm text-gold-400">★★★★★</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* faq */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>{ar ? "الأسئلة الشائعة" : "FAQ"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold leading-[1.3] text-white sm:text-5xl">
              {ar ? "عندك سؤال؟" : "Got questions?"}
              <br />
              <span className="text-gold-gradient">{ar ? "عندنا الإجابة" : "We've got answers"}</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              {ar ? "لم تجد إجابتك؟ فريقنا جاهز يرد عليك خلال ساعات." : "Didn't find your answer? Our team will get back to you within hours."}
            </p>
            <div className="mt-8">
              <Button href={href(lang, "/contact")} variant="ghost">{ui.common.talkToUs[lang]}</Button>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <FAQ items={faqs.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} />
          </Reveal>
        </div>
      </Section>

      <CTA lang={lang} />
    </>
  );
}
