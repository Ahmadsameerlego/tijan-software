import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { CTA } from "../CTA";
import { BrowserFrame } from "./Frames";
import { TiltOnScroll } from "./TiltOnScroll";
import { ModuleExplorer } from "./ModuleExplorer";
import { BackLink, LinkButtons, MetaList, MoreProjects, ProblemSolution, ResultsBand, ShippedAndStack } from "./CaseShared";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/projects";

export function ErpCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const web = p.gallery!.web;
  const ai = web[web.length - 1];
  const modules = web.map((w) => ({ src: w.src, title: w.title[lang], body: w.body?.[lang] ?? "" }));

  return (
    <>
      {/* HERO */}
      <section
        className="theme-dark relative overflow-hidden pt-32 sm:pt-40"
        style={{ background: `radial-gradient(60% 50% at 50% 0%, ${p.color}45, transparent 70%), ${p.ink}` }}
      >
        <div className="absolute inset-0 bg-grid mask-fade opacity-40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <BackLink lang={lang} />
          </Reveal>
          <Reveal className="mx-auto mt-10 max-w-4xl text-center">
            <span className="inline-flex rounded-full border px-4 py-1.5 text-xs font-semibold" style={{ borderColor: `${p.color}80`, color: p.accent }}>
              {p.category[lang]}
            </span>
            <h1 className="mt-7 text-6xl font-black text-fg sm:text-8xl">{p.name[lang]}</h1>
            <p className="mt-4 font-display text-2xl font-bold sm:text-4xl" style={{ color: p.accent }}>{p.tagline?.[lang]}</p>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-fg-2">{p.summary[lang]}</p>
            <div className="mt-8 flex justify-center">
              <LinkButtons p={p} lang={lang} />
            </div>
            <div className="mx-auto mt-10 max-w-3xl text-start">
              <MetaList p={p} lang={lang} />
            </div>
          </Reveal>
          <div className="relative mt-16">
            <div className="absolute -inset-x-10 -top-10 bottom-0 rounded-full blur-[100px]" style={{ background: `${p.color}30` }} />
            <TiltOnScroll>
              <BrowserFrame src={web[0].src} alt={web[0].title[lang]} url="business.tibragold.com" priority className="relative" />
            </TiltOnScroll>
          </div>
        </div>
        <div className="h-16" />
      </section>

      <ResultsBand p={p} lang={lang} />
      <ProblemSolution p={p} lang={lang} />

      {/* MODULES */}
      <section className="bg-surface-2 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-12 max-w-3xl">
            <Eyebrow>{ar ? "جولة في النظام" : "System tour"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "9 موديولات، " : "9 modules, "}
              <span style={{ color: p.color }}>{ar ? "نظام واحد" : "one system"}</span>
            </h2>
            <p className="mt-5 text-lg leading-9 text-muted">
              {ar ? "اختار أي موديول وشوف شاشته الحقيقية من النظام." : "Pick any module to see its real screen from the system."}
            </p>
          </Reveal>
          <ModuleExplorer modules={modules} color={p.color} url="business.tibragold.com" />
        </div>
      </section>

      {/* AI */}
      <section className="theme-dark relative overflow-hidden py-24 sm:py-32" style={{ background: `radial-gradient(60% 80% at 100% 50%, ${p.color}35, transparent 60%), ${p.ink}` }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <span className="grid size-14 place-items-center rounded-2xl" style={{ background: p.color, color: p.ink }}>
              <Sparkles className="size-7" />
            </span>
            <h2 className="mt-7 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "اسأل حساباتك… " : "Ask your books… "}
              <span style={{ color: p.accent }}>{ar ? "بالعربي" : "in plain language"}</span>
            </h2>
            <p className="mt-5 text-lg leading-9 text-fg-2">
              {ar
                ? "مساعد ذكي جوه النظام، يتوصل بحساب التاجر على Claude أو ChatGPT، ويجاوب على أسئلة زي: رصيدي من عيار 21 كام؟ مين أكتر عميل عليه مستحقات؟ إيه أكتر بند مصروفات الشهر ده؟ والبيانات بتفضل ملك التاجر."
                : "An AI assistant inside the system, connected to the trader's own Claude or ChatGPT account, answering questions like: how much 21K do I hold? Which customer owes the most? What's my biggest expense this month? The data stays the trader's."}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-black/50">
              <div className="relative aspect-[2000/1080]">
                <Image src={ai.src} alt={ai.title[lang]} fill sizes="(min-width: 1024px) 700px, 100vw" className="object-cover object-top" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ShippedAndStack p={p} lang={lang} />
      <MoreProjects p={p} lang={lang} />
      <CTA lang={lang} />
    </>
  );
}
