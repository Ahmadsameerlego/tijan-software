import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { CTA } from "@/components/CTA";
import { href, isLocale, ui } from "@/lib/i18n";
import { services } from "@/content/services";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ar" ? "الخدمات" : "Services" };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  return (
    <>
      <PageHero
        eyebrow={ui.nav.services[lang]}
        title={ar ? <>حلول متكاملة <span className="text-gold-gradient">تنمو مع أعمالك</span></> : <>Integrated solutions <span className="text-gold-gradient">that grow with you</span></>}
        body={ar ? "ست خدمات متخصصة يقدمها فريق واحد يفهم التقنية والمال معًا. اختر ما تحتاجه، أو دعنا نصمم لك الحل الكامل." : "Six specialized services from one team that understands both technology and finance. Pick what you need, or let us design the complete solution."}
      />
      <Section className="!pt-0">
        <div className="space-y-5">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={0.04 * i}>
              <Link
                href={href(lang, `/services/${s.slug}`)}
                className="group relative grid gap-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 p-7 transition-all duration-500 hover:border-gold-500/35 sm:p-10 lg:grid-cols-[auto_1fr_1fr_auto] lg:items-center"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/0 via-gold-500/[0.04] to-gold-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex items-center gap-5">
                  <span className="font-display text-5xl font-black text-white/[0.06]">0{i + 1}</span>
                  <span className="grid size-16 place-items-center rounded-2xl border border-gold-500/25 bg-gold-500/10 text-gold-300 transition-all duration-500 group-hover:bg-gold-500 group-hover:text-ink-950">
                    <Icon name={s.icon} className="size-7" />
                  </span>
                </div>
                <div className="relative">
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">{s.title[lang]}</h2>
                  <p className="mt-3 leading-7 text-slate-400">{s.short[lang]}</p>
                </div>
                <ul className="relative grid gap-2.5 sm:grid-cols-2">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f.title.en} className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="size-4 shrink-0 text-gold-400" />
                      {f.title[lang]}
                    </li>
                  ))}
                </ul>
                <span className="relative grid size-14 place-items-center rounded-full border border-white/10 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-ink-950 rtl:group-hover:-rotate-45">
                  <ArrowUpRight className="size-6 rtl:-scale-x-100" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA lang={lang} />
    </>
  );
}
