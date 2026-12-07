import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { Button } from "@/components/Button";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { ProjectCard } from "@/components/ProjectCard";
import { href, isLocale, locales, ui } from "@/lib/i18n";
import { getService, services } from "@/content/services";
import { projects } from "@/content/projects";
import { process } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => services.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = getService(slug);
  if (!s || !isLocale(lang)) return {};
  return { title: s.title[lang], description: s.short[lang] };
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { lang, slug } = await params;
  const s = getService(slug);
  if (!s || !isLocale(lang)) notFound();
  const ar = lang === "ar";
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const related = projects.filter((p) => p.services.includes(s.slug)).slice(0, 2);
  const Back = ar ? ArrowRight : ArrowLeft;

  return (
    <>
      <PageHero eyebrow={s.title[lang]} title={s.headline[lang]} body={s.short[lang]}>
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-3">
          <Button href={href(lang, "/contact")}>{ui.common.bookCall[lang]}</Button>
          <Link href={href(lang, "/services")} className="flex items-center gap-2 px-4 text-sm text-slate-400 hover:text-white">
            <Back className="size-4" /> {ui.common.allServices[lang]}
          </Link>
        </Reveal>
        <Reveal delay={0.25} className="mt-14 grid grid-cols-3 gap-3 sm:max-w-2xl">
          {s.metrics.map((m) => (
            <div key={m.label.en} className="rounded-2xl glass p-4 sm:p-5">
              <div dir="ltr" className="font-display text-2xl font-bold text-gold-gradient sm:text-3xl rtl:text-end">{m.value}</div>
              <div className="mt-1 text-xs text-slate-400 sm:text-sm">{m.label[lang]}</div>
            </div>
          ))}
        </Reveal>
      </PageHero>

      {/* overview */}
      <Section className="!pt-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
          <Reveal>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{ar ? "نظرة عامة" : "Overview"}</h2>
            <p className="mt-6 text-lg leading-9 text-slate-300">{s.intro[lang]}</p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-gold-500/20 bg-gradient-to-b from-gold-500/[0.08] to-transparent p-7">
            <h3 className="font-bold text-white">{ar ? "ماذا تستلم" : "What you get"}</h3>
            <ul className="mt-5 space-y-3.5">
              {s.deliverables.map((d) => (
                <li key={d.en} className="flex gap-3 text-sm leading-6 text-slate-300">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-500 text-ink-950">
                    <Check className="size-3" />
                  </span>
                  {d[lang]}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* features */}
      <Section className="bg-ink-900/40">
        <SectionHeading
          eyebrow={ar ? "القدرات" : "Capabilities"}
          title={ar ? <>ماذا <span className="text-gold-gradient">نقدم لك</span></> : <>What we <span className="text-gold-gradient">deliver</span></>}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.features.map((f, i) => (
            <Reveal key={f.title.en} delay={i * 0.06} className="group rounded-3xl border border-white/[0.08] bg-ink-900/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/30">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-gold-500/10 text-gold-400">
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className="font-display text-sm text-slate-600">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-white">{f.title[lang]}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{f.body[lang]}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* process + industries + tech */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{ar ? "كيف ننفذ" : "How we deliver"}</h2>
            <ol className="mt-8 space-y-0">
              {process.map((p, i) => (
                <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < process.length - 1 && <span className="absolute top-10 bottom-0 start-5 w-px bg-gradient-to-b from-gold-500/50 to-white/5" />}
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-gold-500/40 bg-ink-800 text-sm font-bold text-gold-300">{i + 1}</span>
                  <div>
                    <h3 className="font-bold text-white">{p.title[lang]}</h3>
                    <p className="mt-1.5 text-sm leading-7 text-slate-400">{p.body[lang]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="space-y-6">
            <Reveal delay={0.1} className="rounded-3xl border border-white/[0.08] bg-ink-900/60 p-7">
              <h3 className="font-bold text-white">{ar ? "قطاعات نخدمها" : "Industries we serve"}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.industries.map((x) => (
                  <span key={x.en} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-200">{x[lang]}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15} className="rounded-3xl border border-white/[0.08] bg-ink-900/60 p-7">
              <h3 className="font-bold text-white">{ar ? "الأدوات والتقنيات" : "Tools & technologies"}</h3>
              <div dir="ltr" className="mt-5 flex flex-wrap gap-2 rtl:justify-end">
                {s.tech.map((x) => (
                  <span key={x} className="rounded-lg border border-gold-500/20 bg-gold-500/[0.06] px-3 py-1.5 font-mono text-xs text-gold-200">{x}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <FAQ items={s.faqs.map((f) => ({ q: f.q[lang], a: f.a[lang] }))} />
            </Reveal>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="!pt-0">
          <SectionHeading
            eyebrow={ar ? "من أعمالنا" : "Related work"}
            title={ar ? <>مشاريع <span className="text-gold-gradient">ذات صلة</span></> : <>Related <span className="text-gold-gradient">projects</span></>}
          />
          <div className="grid gap-6 md:grid-cols-2">
            {related.map((p) => <ProjectCard key={p.slug} p={p} lang={lang} />)}
          </div>
        </Section>
      )}

      <Section className="!py-0">
        <Link href={href(lang, `/services/${next.slug}`)} className="group flex items-center justify-between gap-6 rounded-3xl border border-white/[0.08] p-8 transition-colors hover:border-gold-500/40 sm:p-12">
          <div>
            <p className="text-sm text-slate-500">{ar ? "الخدمة التالية" : "Next service"}</p>
            <p className="mt-2 text-2xl font-bold text-white transition-colors group-hover:text-gold-300 sm:text-4xl">{next.title[lang]}</p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gold-500 text-ink-950 transition-transform duration-500 group-hover:scale-110">
            <Icon name={next.icon} className="size-7" />
          </span>
        </Link>
      </Section>

      <CTA lang={lang} />
    </>
  );
}
