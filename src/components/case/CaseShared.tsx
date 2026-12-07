import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, Clock, Globe, Smartphone } from "lucide-react";
import { Reveal } from "../Reveal";
import { Eyebrow } from "../Section";
import { Icon } from "../Icon";
import { ProjectCard } from "../ProjectCard";
import { href, ui, type Locale } from "@/lib/i18n";
import { projects, type Project } from "@/content/projects";
import { getService } from "@/content/services";

export type CaseLink = { href?: string; label: string; icon: typeof Globe; soon?: boolean };

export function caseLinks(p: Project, lang: Locale): CaseLink[] {
  const ar = lang === "ar";
  const out: CaseLink[] = [];
  if (p.links?.web) out.push({ href: p.links.web, label: ar ? "زور الموقع" : "Visit website", icon: Globe });
  if (p.links?.ios) out.push({ href: p.links.ios, label: "App Store", icon: Smartphone });
  else if (p.links?.iosSoon) out.push({ label: ar ? "App Store · قريبًا" : "App Store · Soon", icon: Clock, soon: true });
  if (p.links?.android) out.push({ href: p.links.android, label: "Google Play", icon: Smartphone });
  return out;
}

export function LinkButtons({ p, lang, primaryFirst = true }: { p: Project; lang: Locale; primaryFirst?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {caseLinks(p, lang).map((l, i) =>
        l.soon ? (
          <span key={l.label} className="inline-flex cursor-default items-center gap-2 rounded-full border border-dashed border-white/20 px-5 py-3 text-sm font-semibold text-white/60">
            <l.icon className="size-4" /> {l.label}
          </span>
        ) : (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              i === 0 && primaryFirst
                ? "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
                : "inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            }
            style={i === 0 && primaryFirst ? { background: p.color, color: p.layout === "luxury" || p.layout === "erp" || p.layout === "dual" ? "#0d0b07" : "#fff" } : undefined}
          >
            <l.icon className="size-4" />
            {l.label}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </a>
        ),
      )}
    </div>
  );
}

export function BackLink({ lang }: { lang: Locale }) {
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  return (
    <Link href={href(lang, "/work")} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
      <Back className="size-4" /> {ui.common.allWork[lang]}
    </Link>
  );
}

export function MetaList({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const items = [
    [ar ? "العميل" : "Client", p.client?.[lang]],
    [ar ? "السوق" : "Market", p.country?.[lang]],
    [ar ? "المنصات" : "Platforms", p.platforms.join(" · ")],
    [ar ? "السنة" : "Year", p.year],
  ].filter((x) => x[1]);
  return (
    <dl className="grid grid-cols-2 gap-4 border-y border-line py-5 text-sm sm:grid-cols-4">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt className="text-subtle">{k}</dt>
          <dd className="mt-1 font-semibold text-fg">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ResultsBand({ p, lang }: { p: Project; lang: Locale }) {
  const all = [...p.results, ...(p.moreResults ?? [])];
  return (
    <section className="relative z-10 -mt-px border-b border-line bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 md:grid-cols-3 lg:grid-cols-6">
        {all.map((r, i) => (
          <Reveal key={r.label.en} delay={i * 0.05} className="border-line px-4 py-10 text-center lg:[&:not(:last-child)]:border-e">
            <div dir="ltr" className="font-display text-3xl font-black sm:text-4xl" style={{ color: p.color }}>{r.value}</div>
            <div className="mt-2 text-sm leading-6 text-muted">{r.label[lang]}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProblemSolution({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const scattered = p.scattered?.[lang] ?? [];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
          <Eyebrow>{ar ? "المشكلة" : "The problem"}</Eyebrow>
          <h2 className="mt-6 text-3xl font-bold text-fg sm:text-4xl">{p.problemTitle?.[lang] ?? (ar ? "التحدي" : "The challenge")}</h2>
          <p className="mt-5 text-lg leading-9 text-muted">{p.challenge[lang]}</p>
          {scattered.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {scattered.map((t, i) => (
                <span key={t} className="rounded-full border border-dashed border-line px-3.5 py-1.5 text-sm text-subtle" style={{ transform: `rotate(${[-4, 3, -2, 5, -3, 2][i % 6]}deg)` }}>
                  {t}
                </span>
              ))}
            </div>
          )}
        </Reveal>
        <Reveal
          delay={0.1}
          className="theme-dark relative overflow-hidden rounded-[2rem] p-8 sm:p-12"
          style={{ background: `radial-gradient(80% 80% at 100% 0%, ${p.color}55, transparent 60%), ${p.ink ?? "#0b1530"}` }}
        >
          <span className="inline-flex rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ background: p.color, color: p.layout === "luxury" || p.layout === "erp" || p.layout === "dual" ? "#0d0b07" : "#fff" }}>
            {ar ? "اللي عملناه" : "What we built"}
          </span>
          <h2 className="mt-6 text-3xl font-bold text-fg sm:text-4xl">{p.solutionTitle?.[lang] ?? (ar ? "الحل" : "The solution")}</h2>
          <p className="mt-5 text-lg leading-9 text-fg-2">{p.solution[lang]}</p>
        </Reveal>
      </div>
    </section>
  );
}

export function ShippedAndStack({ p, lang }: { p: Project; lang: Locale }) {
  const ar = lang === "ar";
  const links = caseLinks(p, lang).filter((l) => !l.soon);
  return (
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
            <div className="theme-dark rounded-3xl p-7" style={{ background: `linear-gradient(135deg, ${p.color}, ${p.ink ?? "#0b1530"})` }}>
              <h3 className="text-xl font-bold text-fg">{ar ? `جرّب ${p.name.ar} بنفسك` : `Try ${p.name.en} yourself`}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur hover:bg-white/25">
                    <l.icon className="size-4" /> {l.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export function MoreProjects({ p, lang }: { p: Project; lang: Locale }) {
  const real = projects.filter((x) => x.real);
  const at = real.findIndex((x) => x.slug === p.slug);
  const others = [...real.slice(at + 1), ...real.slice(0, at)].slice(0, 2);
  return (
    <section className="pb-8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="mb-10 text-3xl font-bold text-fg">{lang === "ar" ? "مشاريع أخرى" : "More projects"}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((o) => <ProjectCard key={o.slug} p={o} lang={lang} />)}
        </div>
      </div>
    </section>
  );
}

export function LogoBadge({ p }: { p: Project }) {
  if (!p.logo) return null;
  return (
    <span className="relative size-16 overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-white/20">
      <Image src={p.logo} alt={p.name.en} fill sizes="64px" className="object-cover" />
    </span>
  );
}
