import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { CTA } from "../CTA";
import { AppTour } from "./AppTour";
import { BrowserFrame, PhoneFrame } from "./Frames";
import { BackLink, LinkButtons, LogoBadge, MoreProjects, ProblemSolution, ResultsBand, ShippedAndStack } from "./CaseShared";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/projects";

export function RealCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const g = p.gallery!;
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
            <BackLink lang={lang} />
          </Reveal>

          <div className="mt-10 grid items-end gap-12 lg:grid-cols-[1fr_1.1fr]">
            <Reveal>
              <div className="flex items-center gap-4">
                <LogoBadge p={p} />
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

              <div className="mt-8">
                <LinkButtons p={p} lang={lang} />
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

      <ResultsBand p={p} lang={lang} />
      <ProblemSolution p={p} lang={lang} />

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

      <ShippedAndStack p={p} lang={lang} />
      <MoreProjects p={p} lang={lang} />
      <CTA lang={lang} />
    </>
  );
}
