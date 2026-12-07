import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Eye, Target } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Counter } from "@/components/Counter";
import { CTA } from "@/components/CTA";
import { isLocale, ui, type T } from "@/lib/i18n";
import { stats, values } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ar" ? "من نحن" : "About" };
}

// mock team
const team: { name: T; role: T; c: string }[] = [
  { name: { ar: "عبدالله الحربي", en: "Abdullah Al-Harbi" }, role: { ar: "المؤسس والرئيس التنفيذي", en: "Founder & CEO" }, c: "#e9aa24" },
  { name: { ar: "ريم العتيبي", en: "Reem Al-Otaibi" }, role: { ar: "المديرة التقنية", en: "CTO" }, c: "#2563eb" },
  { name: { ar: "محمد السبيعي", en: "Mohammed Al-Subaie" }, role: { ar: "رئيس الاستشارات المالية", en: "Head of Financial Advisory" }, c: "#16a34a" },
  { name: { ar: "لمى الزهراني", en: "Lama Al-Zahrani" }, role: { ar: "مديرة التصميم", en: "Design Director" }, c: "#db2777" },
];

const timeline: { y: string; t: T }[] = [
  { y: "2019", t: { ar: "تأسيس تيجان في الرياض كمكتب استشارات مالية", en: "Tijan founded in Riyadh as a financial advisory firm" } },
  { y: "2020", t: { ar: "إطلاق قسم البرمجيات وأول نظام ERP لعميل", en: "Software division launched with our first client ERP" } },
  { y: "2022", t: { ar: "تجاوز ٥٠ مشروعًا وافتتاح فريق تطوير التطبيقات", en: "50+ projects and a dedicated mobile team" } },
  { y: "2024", t: { ar: "إطلاق وحدة الذكاء الاصطناعي والأتمتة", en: "AI & automation unit launched" } },
  { y: "2026", t: { ar: "أكثر من ١٢٠ مشروعًا و٨٥ عميلًا في الخليج", en: "120+ projects and 85 clients across the GCC" } },
];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return (
    <>
      <PageHero
        eyebrow={ui.nav.about[lang]}
        title={ar ? <>شريكك في <span className="text-gold-gradient">التقنية والمال</span></> : <>Your partner in <span className="text-gold-gradient">tech and finance</span></>}
        body={
          ar
            ? "تيجان، جمع تاج، اسم اخترناه لأننا نؤمن أن كل عمل يستحق أن يكون في القمة. بدأنا كمكتب استشارات مالية، ثم أدركنا أن عملاءنا يحتاجون أنظمة تقنية تحوّل الأرقام إلى قرارات، فجمعنا الخبرتين تحت سقف واحد."
            : "Tijan means \"crowns\" in Arabic, a name we chose because we believe every business deserves to be at the top. We started as a financial advisory firm, then realized clients needed technology that turns numbers into decisions, so we brought both under one roof."
        }
      />

      <Section className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr_1fr]">
          <Reveal className="relative grid min-h-80 place-items-center overflow-hidden rounded-3xl border border-gold-500/20 bg-gradient-to-br from-ink-700 to-ink-900">
            <div className="absolute inset-0 bg-grid mask-fade opacity-60" />
            <div className="absolute size-60 rounded-full bg-gold-500/20 blur-[80px]" />
            <Image src="/brand/logo-trim.png" alt="Tijan" width={475} height={563} className="relative w-40 drop-shadow-[0_10px_40px_rgba(233,170,36,0.5)]" />
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-white/[0.08] bg-ink-900/60 p-8">
            <Target className="size-8 text-gold-400" />
            <h2 className="mt-6 text-2xl font-bold text-white">{ar ? "رسالتنا" : "Our mission"}</h2>
            <p className="mt-4 leading-8 text-slate-400">
              {ar
                ? "تمكين الشركات في المملكة والخليج من النمو بثقة، عبر حلول تقنية بمعايير عالمية وإدارة مالية دقيقة وشفافة."
                : "Empowering companies across the Kingdom and the GCC to grow with confidence, through world-class technology and precise, transparent financial management."}
            </p>
          </Reveal>
          <Reveal delay={0.2} className="rounded-3xl border border-white/[0.08] bg-ink-900/60 p-8">
            <Eye className="size-8 text-gold-400" />
            <h2 className="mt-6 text-2xl font-bold text-white">{ar ? "رؤيتنا" : "Our vision"}</h2>
            <p className="mt-4 leading-8 text-slate-400">
              {ar
                ? "أن نكون الشريك الأول للتحول الرقمي والمالي في المنطقة، ومساهمًا فاعلًا في تحقيق مستهدفات رؤية المملكة ٢٠٣٠."
                : "To be the region's leading partner for digital and financial transformation, and an active contributor to Saudi Vision 2030."}
            </p>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.06} className="rounded-3xl border border-white/[0.08] p-7">
              <div className="font-display text-4xl font-extrabold text-gold-gradient">
                <Counter to={s.value} suffix={s.suffix} lang={lang} />
              </div>
              <div className="mt-2 text-sm text-slate-400">{s.label[lang]}</div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-ink-900/40">
        <SectionHeading eyebrow={ar ? "قيمنا" : "Our values"} title={ar ? <>ما يميّز <span className="text-gold-gradient">طريقة عملنا</span></> : <>What defines <span className="text-gold-gradient">how we work</span></>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={i} delay={i * 0.06} className="rounded-3xl border border-white/[0.08] bg-ink-900/70 p-7">
              <Icon name={v.icon} className="size-7 text-gold-400" />
              <h3 className="mt-6 text-lg font-bold text-white">{v.title[lang]}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{v.body[lang]}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow={ar ? "رحلتنا" : "Our journey"} title={ar ? <>من مكتب صغير إلى <span className="text-gold-gradient">شريك إقليمي</span></> : <>From a small office to a <span className="text-gold-gradient">regional partner</span></>} />
        <div className="relative">
          <div className="absolute top-0 bottom-0 start-[7px] w-px bg-gradient-to-b from-gold-500 via-gold-500/30 to-transparent sm:start-1/2" />
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <Reveal key={t.y} delay={i * 0.05} className={`relative grid gap-2 ps-10 sm:grid-cols-2 sm:ps-0 ${i % 2 ? "" : ""}`}>
                <span className="absolute top-2 start-0 size-[15px] rounded-full border-2 border-gold-500 bg-ink-950 sm:start-1/2 sm:-ms-[7px]" />
                <div className={i % 2 ? "sm:order-2 sm:ps-12" : "sm:pe-12 sm:text-end"}>
                  <div className="font-display text-3xl font-bold text-gold-gradient">{t.y}</div>
                </div>
                <div className={i % 2 ? "sm:order-1 sm:pe-12 sm:text-end" : "sm:ps-12"}>
                  <p className="text-lg leading-8 text-slate-200">{t.t[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section className="!pt-0">
        <SectionHeading eyebrow={ar ? "فريق القيادة" : "Leadership"} title={ar ? <>العقول <span className="text-gold-gradient">خلف تيجان</span></> : <>The minds <span className="text-gold-gradient">behind Tijan</span></>} />
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={i} delay={i * 0.07} className="group overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60">
              <div className="relative grid aspect-square place-items-center overflow-hidden" style={{ background: `radial-gradient(circle at 50% 30%, ${m.c}55, transparent 70%), #0b1a2e` }}>
                <span className="font-display text-6xl font-black text-white/90 transition-transform duration-700 group-hover:scale-110">{m.name[lang].charAt(0)}</span>
              </div>
              <div className="p-5">
                <div className="font-bold text-white">{m.name[lang]}</div>
                <div className="mt-1 text-sm text-slate-500">{m.role[lang]}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA lang={lang} />
    </>
  );
}
