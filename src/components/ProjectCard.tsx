import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import { ProjectMockup } from "./ProjectMockup";
import type { Project } from "@/content/projects";
import { href, type Locale } from "@/lib/i18n";

export function ProjectCard({ p, lang, large = false }: { p: Project; lang: Locale; large?: boolean }) {
  return (
    <Link
      href={href(lang, `/work/${p.slug}`)}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-500 hover:border-gold-500/30 hover:shadow-[0_30px_80px_-30px] hover:shadow-gold-500/25"
    >
      <div className={clsx("relative overflow-hidden", large ? "aspect-[16/10]" : "aspect-[4/3]")}>
        <ProjectMockup p={p} lang={lang} large={large} />
        <div className="absolute inset-x-0 bottom-0 hidden h-1/3 bg-gradient-to-t from-surface to-transparent dark:block" />
        <div className="absolute top-4 start-4 flex flex-wrap gap-1.5">
          {p.platforms.map((pl) => (
            <span key={pl} className="rounded-full border border-[#ffffff1a] bg-black/40 px-2.5 py-1 text-[10px] font-medium text-[#ffffffcc] backdrop-blur">
              {pl}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold" style={{ color: p.color }}>{p.category[lang]}</p>
            <h3 className="mt-2 text-2xl font-bold text-fg">{p.name[lang]}</h3>
          </div>
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-fg transition-all duration-300 group-hover:rotate-45 group-hover:border-gold-500 group-hover:bg-gold-500 group-hover:text-ink-950 rtl:group-hover:-rotate-45">
            <ArrowUpRight className="size-5 rtl:-scale-x-100" />
          </span>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted">{p.summary[lang]}</p>
        <div className="mt-auto grid grid-cols-3 gap-3 border-t border-line pt-5 mt-6">
          {p.results.map((r) => (
            <div key={r.label.en}>
              <div dir="ltr" className="text-start text-base font-bold text-fg rtl:text-end">{r.value}</div>
              <div className="mt-0.5 text-[11px] text-subtle">{r.label[lang]}</div>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
