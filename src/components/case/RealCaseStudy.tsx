import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, Globe, Smartphone } from "lucide-react";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { Icon } from "../Icon";
import { CTA } from "../CTA";
import { ProjectCard } from "../ProjectCard";
import { AppTour } from "./AppTour";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { href, ui, type Locale } from "@/lib/i18n";
import { projects, type Project } from "@/content/projects";
import { getService } from "@/content/services";

export function RealCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const g = p.gallery!;
  const Back = ar ? ArrowRight : ArrowLeft;
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 2);
  const allResults = [...p.results, ...(p.moreResults ?? [])];
  const links = [
    p.links?.web && { href: p.links.web, label: ar ? "زور الموقع" : "Visit website", icon: Globe },
    p.links?.ios && { href: p.links.ios, label: "App Store", icon: Smartphone },
    p.links?.android && { href: p.links.android, label: "Google Play", icon: Smartphone },
  ].filter(Boolean) as { href: string; label: string; icon: typeof Globe }[];

  const scattered = ar
    ? ["صفحات فيسبوك", "جروبات واتساب", "مكالمات", "زيارات للمعارض", "أسعار مش واضحة", "مستعمل من غير ضمان"]
    : ["Facebook pages", "WhatsApp groups", "Phone calls", "Showroom visits", "Unclear pricing", "Used, no guarantee"];

  return (
    <>
      {/* ---------- HERO (always navy, in the project's colors) ---------- */}
      <section
        className="theme-dark relative overflow-hidden pt-32 pb-0 sm:pt-40"
        style={{ background: `radial-gradient(70% 60% at 85% 10%, ${p.color}55, transparent 60%), radial-gradient(60% 60% at 0% 90%, ${p.color}30, transparent 60%), #0b1530` }}
      >
        <div className="absolute inset-0 bg-grid mask-fade opacity-50" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <Link href={href(lang, "/work")} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
              <Back className="size-4" /> {ui.common.allWork[lang]}
            </Link>
          </Reveal>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <div className="flex items-center gap-4">
                {p.logo && (
                  <span className="relative size-16 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-white/20">
                    <Image src={p.logo} alt={p.name[lang]} fill sizes="64px" className="object-cover" />
                  </span>
                )}
                <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: p.color }}>
                  {p.category[lang]}
                </span>
              </div>
              <h1 className="mt-8 text-6xl font-black text-fg sm:text-8xl">{p.name[lang]}</h1>
              {p.tagline && (
                <p className="mt-4 font-display text-2xl font-bold sm:text-3xl" style={{ color: p.accent }}>
                  {p.tagline[lang]}
                </p>
              )}
              <p className="mt-6 max-w-xl text-lg leading-9 text-fg-2">{p.summary[lang]}</p>

              <dl className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-y border-line py-5 text-sm">
                <div>
                  <dt className="text-subtle">{ar ? "العميل" : "Client"}</dt>
                  <dd className="mt-1 font-semibold text-fg">{p.client?.[lang]}</dd>
                </div>
                <div>
                  <dt className="text-subtle">{ar ? "السوق" : "Market"}</dt>
                  <dd className="mt-1 font-semibold text-fg">{p.country?.[lang]}</dd>
                </div>
                <div>
                  <dt className="text-subtle">{ar ? "المنصات" : "Platforms"}</dt>
                  <dd className="mt-1 font-semibold text-fg">{p.platforms.join(" · ")}</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      i === 0
                        ? "group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                        : "group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    }
                    style={i === 0 ? { background: p.color } : undefined}
                  >
                    <l.icon className="size-4" />
                    {l.label}
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </a>
                ))}
              </div>
            </Reveal>

            {/* composition */}
            <Reveal delay={0.15} className="relative h-[420px] sm:h-[560px]">
              {g.web[0] && (
                <div className="absolute inset-x-0 top-0 sm:top-6">
                  <BrowserFrame src={g.web[0].src} alt={g.web[0].title[lang]} priority className="rotate-[-2deg] opacity-90" />
                </div>
              )}
              <div className="absolute bottom-0 start-[4%] w-[26%] max-w-[170px] translate-y-[10%] rotate-[-7deg]">
                <PhoneFrame src={g.app[1].src} alt="" priority />
              </div>
              <div className="absolute bottom-0 start-1/2 z-10 w-[30%] max-w-[200px] -translate-x-1/2 rtl:translate-x-1/2">
                <PhoneFrame src={g.app[5].src} alt="" priority />
              </div>
              <div className="absolute bottom-0 end-[4%] w-[26%] max-w-[170px] translate-y-[10%] rotate-[7deg]">
                <PhoneFrame src={g.app[3].src} alt="" priority />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- RESULTS ---------- */}
      <section className="relative z-10 -mt-px border-b border-line bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-6">
          {allResults.map((r, i) => (
            <Reveal key={r.label.en} delay={i * 0.05} className="border-line px-4 py-10 text-center [&:not(:last-child)]:border-e">
              <div dir="ltr" className="font-display text-4xl font-black" style={{ color: p.color }}>{r.value}</div>
              <div className="mt-2 text-sm leading-6 text-muted">{r.label[lang]}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CHALLENGE → SOLUTION ---------- */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
              <Eyebrow>{ar ? "المشكلة" : "The problem"}</Eyebrow>
              <h2 className="mt-6 text-3xl font-bold text-fg sm:text-4xl">{ar ? "سوق ضخم… ومشتت" : "A huge market… scattered"}</h2>
              <p className="mt-5 text-lg leading-9 text-muted">{p.challenge[lang]}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {scattered.map((t, i) => (
                  <span
                    key={t}
                    className="rounded-full border border-dashed border-line px-3.5 py-1.5 text-sm text-subtle"
                    style={{ transform: `rotate(${[-4, 3, -2, 5, -3, 2][i % 6]}deg)` }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="theme-dark relative overflow-hidden rounded-[2rem] p-8 sm:p-12"
              style={{ background: `radial-gradient(80% 80% at 100% 0%, ${p.color}55, transparent 60%), #0b1530` }}
            >
              <span className="inline-flex rounded-full px-3.5 py-1.5 text-xs font-semibold text-white" style={{ background: p.color }}>
                {ar ? "اللي عملناه" : "What we built"}
              </span>
              <h2 className="mt-6 text-3xl font-bold text-fg sm:text-4xl">{ar ? "كل السوق في مكان واحد" : "The whole market in one place"}</h2>
              <p className="mt-5 text-lg leading-9 text-fg-2">{p.solution[lang]}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------- APP TOUR ---------- */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>{ar ? "جولة في التطبيق" : "App tour"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "من أول فتحة للتطبيق… " : "From first launch… "}
              <span style={{ color: p.color }}>{ar ? "لحد ما تكلم المعرض" : "to talking with the showroom"}</span>
            </h2>
          </Reveal>
          <AppTour color={p.color} steps={g.app.map((s) => ({ src: s.src, title: s.title[lang], body: s.body[lang] }))} />
        </div>
      </section>

      {/* ---------- SCREEN STRIP ---------- */}
      <section dir="ltr" className="overflow-hidden py-24">
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
          {[...g.app, ...g.app].map((s, i) => (
            <PhoneFrame key={i} src={s.src} alt="" className="w-52 shrink-0" />
          ))}
        </div>
      </section>

      {/* ---------- WEB ---------- */}
      <section className="bg-surface-2 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <Eyebrow>{ar ? "منصة الويب" : "Web platform"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "متجر كامل على الويب، " : "A full web store, "}
              <span style={{ color: p.color }}>{ar ? "بالدفع عند الاستلام" : "with cash on delivery"}</span>
            </h2>
            <p className="mt-5 text-lg leading-9 text-muted">
              {ar
                ? "نفس التجربة على الموقع: تصفح المنتجات بخصوماتها، اطلب تفصيل أثاث، واطلب أونلاين بشحن لكل محافظات مصر."
                : "The same experience on the web: browse discounted products, request custom furniture, and order online with delivery across Egypt."}
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10">
            {g.web.map((w, i) => (
              <Reveal key={w.src} delay={0.05} className={i % 2 ? "lg:ms-24" : "lg:me-24"}>
                <BrowserFrame src={w.src} alt={w.title[lang]} />
                <p className="mt-4 text-center text-sm text-muted">{w.title[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURES + STACK ---------- */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <h2 className="text-3xl font-bold text-fg">{ar ? "اللي اتبنى في المشروع" : "What we shipped"}</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f.en} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-fg-2">
                  <CircleCheck className="size-5 shrink-0" style={{ color: p.color }} />
                  {f[lang]}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6">
            <div className="rounded-3xl border border-line bg-surface p-7">
              <h3 className="font-bold text-fg">{ar ? "التقنيات" : "Tech stack"}</h3>
              <div dir="ltr" className="mt-5 flex flex-wrap gap-2 rtl:justify-end">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-lg border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-fg-2">{t}</span>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-surface p-7">
              <h3 className="font-bold text-fg">{ar ? "الخدمات" : "Services"}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.services.map((sl) => {
                  const s = getService(sl);
                  return s ? (
                    <Link key={sl} href={href(lang, `/services/${sl}`)} className="flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/[0.08] px-4 py-2 text-sm text-gold-300 hover:bg-gold-500/15">
                      <Icon name={s.icon} className="size-4" /> {s.title[lang]}
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
            {links.length > 0 && (
              <div className="theme-dark rounded-3xl p-7" style={{ background: `linear-gradient(135deg, ${p.color}, #0b1530)` }}>
                <h3 className="text-xl font-bold text-fg">{ar ? `جرّب ${p.name.ar} بنفسك` : `Try ${p.name.en} yourself`}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/25">
                      <l.icon className="size-4" /> {l.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ---------- MORE ---------- */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-10 text-3xl font-bold text-fg">{ar ? "مشاريع أخرى" : "More projects"}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((o) => <ProjectCard key={o.slug} p={o} lang={lang} />)}
          </div>
        </div>
      </section>
      <CTA lang={lang} />
    </>
  );
}
