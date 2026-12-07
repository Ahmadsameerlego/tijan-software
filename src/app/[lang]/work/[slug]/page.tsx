import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/Section";
import { ProjectMockup } from "@/components/ProjectMockup";
import { ProjectCard } from "@/components/ProjectCard";
import { CTA } from "@/components/CTA";
import { Icon } from "@/components/Icon";
import { href, isLocale, locales, ui } from "@/lib/i18n";
import { getProject, projects } from "@/content/projects";
import { getService } from "@/content/services";
import { RealCaseStudy } from "@/components/case/RealCaseStudy";
import { GoldCaseStudy } from "@/components/case/GoldCaseStudy";
import { ErpCaseStudy } from "@/components/case/ErpCaseStudy";
import { ShowcaseCaseStudy } from "@/components/case/ShowcaseCaseStudy";
import { DualCaseStudy } from "@/components/case/DualCaseStudy";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLocale(lang)) return {};
  return { title: p.name[lang], description: p.summary[lang] };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLocale(lang)) notFound();
  if (p.real && p.gallery) {
    if (p.layout === "luxury") return <GoldCaseStudy p={p} lang={lang} />;
    if (p.layout === "erp") return <ErpCaseStudy p={p} lang={lang} />;
    if (p.layout === "dual") return <DualCaseStudy p={p} lang={lang} />;
    if (p.layout === "showcase") return <ShowcaseCaseStudy p={p} lang={lang} />;
    return <RealCaseStudy p={p} lang={lang} />;
  }
  const ar = lang === "ar";
  const Back = ar ? ArrowRight : ArrowLeft;
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <section className="relative overflow-hidden pt-36 sm:pt-44">
        <div className="absolute -top-40 start-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full blur-[140px] rtl:translate-x-1/2" style={{ background: `${p.color}33` }} />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Link href={href(lang, "/work")} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              <Back className="size-4" /> {ui.common.allWork[lang]}
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Eyebrow>{p.category[lang]}</Eyebrow>
              <span className="text-sm text-subtle">{p.year}</span>
            </div>
            <h1 className="mt-6 text-5xl font-extrabold text-fg sm:text-7xl">{p.name[lang]}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-fg-2">{p.summary[lang]}</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-14 grid gap-4 border-y border-line py-8 sm:grid-cols-3">
            <Meta label={ar ? "الخدمات" : "Services"} value={p.services.map((s) => getService(s)?.title[lang]).join(" · ")} />
            <Meta label={ar ? "المنصات" : "Platforms"} value={p.platforms.join(" · ")} />
            <Meta label={ar ? "التقنيات" : "Stack"} value={p.tech.join(" · ")} />
          </Reveal>
          <Reveal delay={0.2} className="group mt-12 aspect-[16/9] overflow-hidden rounded-[2rem] border border-line shadow-2xl shadow-[#0b1a2e]/15 dark:shadow-black/50 sm:aspect-[16/8]">
            <ProjectMockup p={p} lang={lang} large />
          </Reveal>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 sm:grid-cols-3">
          {p.results.map((r, i) => (
            <Reveal key={r.label.en} delay={i * 0.08} className="rounded-3xl border border-line bg-surface/60 p-8">
              <div dir="ltr" className="font-display text-4xl font-extrabold sm:text-5xl rtl:text-end" style={{ color: p.accent }}>{r.value}</div>
              <div className="mt-3 text-muted">{r.label[lang]}</div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold-400">{ar ? "التحدي" : "The challenge"}</h2>
            <p className="mt-5 text-2xl leading-[1.7] text-fg">{p.challenge[lang]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-gold-400">{ar ? "الحل" : "Our solution"}</h2>
            <p className="mt-5 text-lg leading-9 text-fg-2">{p.solution[lang]}</p>
          </Reveal>
        </div>

        <Reveal className="mt-20 rounded-3xl border border-line bg-gradient-to-br from-fg/[0.04] to-transparent p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-fg">{ar ? "أبرز المزايا" : "Key features"}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.features.map((f) => (
              <li key={f.en} className="flex items-center gap-3 rounded-2xl border border-line bg-surface/60 p-4 text-fg-2">
                <CircleCheck className="size-5 shrink-0" style={{ color: p.accent }} />
                {f[lang]}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            {p.services.map((sl) => {
              const s = getService(sl);
              return s ? (
                <Link key={sl} href={href(lang, `/services/${sl}`)} className="flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/[0.06] px-4 py-2 text-sm text-gold-200 hover:bg-gold-500/15">
                  <Icon name={s.icon} className="size-4" /> {s.title[lang]}
                </Link>
              ) : null;
            })}
          </div>
        </Reveal>
      </Section>

      <Section className="!pt-0">
        <h2 className="mb-10 text-3xl font-bold text-fg">{ar ? "مشاريع أخرى" : "More projects"}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((o) => <ProjectCard key={o.slug} p={o} lang={lang} />)}
        </div>
      </Section>
      <CTA lang={lang} />
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-subtle">{label}</div>
      <div className="mt-2 text-sm leading-6 text-fg-2">{value}</div>
    </div>
  );
}
