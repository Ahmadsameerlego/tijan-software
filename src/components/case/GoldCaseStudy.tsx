import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { CTA } from "../CTA";
import { PhoneFrame } from "./Frames";
import { BackLink, LinkButtons, MetaList, MoreProjects, ProblemSolution, ResultsBand, ShippedAndStack } from "./CaseShared";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/content/projects";

const ticker = ["XAU/USD 3,765.79 ▲0.4%", "عيار 24 · 6,765 ج.م", "عيار 21 · 5,920 ج.م", "عيار 18 · 5,074 ج.م", "الجنيه الذهب · 47,360 ج.م", "أقل مصنعية · 100 ج.م"];
const tickerEn = ["XAU/USD 3,765.79 ▲0.4%", "24K · EGP 6,765", "21K · EGP 5,920", "18K · EGP 5,074", "Gold pound · EGP 47,360", "Lowest workmanship · EGP 100"];

export function GoldCaseStudy({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const app = p.gallery!.app;
  const by = (n: string) => app.find((a) => a.src.endsWith(`/${n}.jpg`)) ?? app[0];
  const journey = [by("1"), by("5"), by("10")];
  const bento = [by("3"), by("4"), by("7"), by("6"), by("11")];
  const reel = by("9");
  const gold = `linear-gradient(110deg, ${p.accent}, ${p.color} 45%, #fff1c2 60%, ${p.color})`;

  return (
    <div
      className="theme-dark"
      style={
        {
          background: p.ink,
          "--bg": p.ink,
          "--surface": "#17130b",
          "--surface-2": "#1f1a10",
          "--line": "rgb(212 165 55 / 0.18)",
          "--glass-border": "rgb(212 165 55 / 0.2)",
        } as React.CSSProperties
      }
    >
      {/* HERO */}
      <section className="relative overflow-hidden pt-28 sm:pt-32" style={{ background: `radial-gradient(50% 60% at 50% 35%, ${p.color}40, transparent 70%), ${p.ink}` }}>
        {/* live ticker */}
        <div dir="ltr" className="relative mt-4 overflow-hidden border-y py-2.5" style={{ borderColor: `${p.color}40` }}>
          <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-sm font-semibold" style={{ color: p.accent }}>
            {[...(ar ? ticker : tickerEn), ...(ar ? ticker : tickerEn), ...(ar ? ticker : tickerEn), ...(ar ? ticker : tickerEn)].map((t, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full" style={{ background: p.color }} />
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pt-10 sm:px-8">
          <Reveal>
            <BackLink lang={lang} />
          </Reveal>
          <Reveal className="mx-auto mt-8 max-w-4xl text-center">
            <p className="text-sm font-semibold tracking-[0.3em] text-subtle">{p.category[lang]}</p>
            <h1 className="mt-6 bg-clip-text pb-3 text-6xl font-black text-transparent sm:text-9xl" style={{ backgroundImage: gold }}>
              {p.name[lang]}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-9 text-fg-2">{p.tagline?.[lang]}</p>
            <div className="mt-8 flex justify-center">
              <LinkButtons p={p} lang={lang} />
            </div>
          </Reveal>

          {/* phone arc */}
          <Reveal delay={0.15} className="relative mx-auto mt-16 flex max-w-5xl items-end justify-center">
            <div className="absolute inset-x-[15%] bottom-0 h-2/3 rounded-full blur-[90px]" style={{ background: `${p.color}55` }} />
            {[by("4"), by("1"), by("5")].map((s, i) => (
              <PhoneFrame
                key={s.src}
                src={s.src}
                alt={s.title[lang]}
                priority
                className={
                  i === 1
                    ? "relative z-10 mx-[-2%] w-[38%] max-w-[300px] translate-y-6 ring-2"
                    : `relative w-[30%] max-w-[240px] translate-y-20 opacity-90 ${i === 0 ? "-rotate-[8deg]" : "rotate-[8deg]"}`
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

      {/* JOURNEY */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow>{ar ? "رحلة الشراء" : "The buying journey"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">
              {ar ? "قارن. " : "Compare. "}
              <span style={{ color: p.accent }}>{ar ? "احجز. " : "Reserve. "}</span>
              {ar ? "استلم." : "Collect."}
            </h2>
          </Reveal>
          <div className="relative mt-16 grid gap-14 md:grid-cols-3">
            <div className="absolute inset-x-[16%] top-[38%] hidden h-px md:block" style={{ background: `linear-gradient(90deg, transparent, ${p.color}, transparent)` }} />
            {journey.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.12} className="relative text-center">
                <PhoneFrame src={s.src} alt={s.title[lang]} className="mx-auto w-56" />
                <span className="mx-auto -mt-6 relative z-10 grid size-12 place-items-center rounded-full font-display text-lg font-black" style={{ background: p.color, color: p.ink }}>
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-bold text-fg">{s.title[lang]}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-8 text-muted">{s.body[lang]}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REELS */}
      <section className="relative overflow-hidden py-24 sm:py-32" style={{ background: `radial-gradient(50% 70% at 30% 50%, ${p.color}30, transparent 70%)` }}>
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1fr_320px]">
          <Reveal>
            <Eyebrow>Reels</Eyebrow>
            <h2 className="mt-5 text-4xl font-bold text-fg sm:text-6xl">{reel.title[lang]}</h2>
            <p className="mt-6 max-w-lg text-xl leading-10 text-fg-2">{reel.body[lang]}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <PhoneFrame src={reel.src} alt={reel.title[lang]} className="mx-auto w-72 ring-2" />
          </Reveal>
        </div>
      </section>

      {/* BENTO */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="mb-14 max-w-3xl">
            <Eyebrow>{ar ? "داخل التطبيق" : "Inside the app"}</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold text-fg sm:text-5xl">{ar ? "تفاصيل تليق بالدهب" : "Details worthy of gold"}</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
            {bento.map((s, i) => (
              <Reveal key={s.src} delay={i * 0.06} className={`group rounded-[2rem] border p-5 ${i % 2 ? "md:translate-y-10" : ""}`} style={{ borderColor: `${p.color}30`, background: `linear-gradient(180deg, ${p.color}12, transparent)` }}>
                <PhoneFrame src={s.src} alt={s.title[lang]} className="w-full transition-transform duration-500 group-hover:-translate-y-2" />
                <h3 className="mt-5 text-lg font-bold text-fg">{s.title[lang]}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{s.body[lang]}</p>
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
