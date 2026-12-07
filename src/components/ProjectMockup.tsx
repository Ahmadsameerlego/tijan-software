import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";
import Image from "next/image";

/** Generated, brand-colored product mockups (placeholders until real screenshots arrive). */
export function ProjectMockup({ p, lang, large = false }: { p: Project; lang: Locale; large?: boolean }) {
  if (p.gallery) return <RealCover p={p} lang={lang} />;
  const bg = `radial-gradient(120% 90% at 20% 0%, ${p.color}55, transparent 60%), radial-gradient(90% 80% at 100% 100%, ${p.accent}30, transparent 60%), #0a1424`;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute inset-0 bg-grid opacity-40" />
      {p.mock === "mobile" ? <Phones p={p} lang={lang} large={large} /> : <Browser p={p} lang={lang} />}
    </div>
  );
}

function Phones({ p, lang, large }: { p: Project; lang: Locale; large: boolean }) {
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-4 pt-8">
      <Phone p={p} lang={lang} className={`translate-y-10 -rotate-6 ${large ? "w-[34%]" : "w-[38%]"} opacity-80`} variant={1} />
      <Phone p={p} lang={lang} className={`z-10 translate-y-4 ${large ? "w-[36%]" : "w-[42%]"}`} variant={0} />
    </div>
  );
}

function Phone({ p, lang, className, variant }: { p: Project; lang: Locale; className: string; variant: number }) {
  return (
    <div className={`aspect-[9/19] rounded-[2rem] border-[5px] border-[#1c2433] bg-[#0b111c] p-2 shadow-2xl shadow-black/60 transition-transform duration-700 group-hover:-translate-y-2 ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#f6f7fb]">
        <div className="absolute start-1/2 top-1.5 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black rtl:translate-x-1/2" />
        <div className="h-[34%] px-3 pt-7" style={{ background: `linear-gradient(160deg, ${p.color}, ${p.accent})` }}>
          <div className="flex items-center justify-between">
            <span className="grid size-6 place-items-center rounded-lg bg-white/25 text-[7px] font-bold text-white">{p.initials}</span>
            <span className="h-2 w-8 rounded-full bg-white/40" />
          </div>
          <div className="mt-2 text-[9px] font-bold text-white">{p.name[lang]}</div>
          <div className="mt-1 h-1.5 w-2/3 rounded-full bg-white/50" />
          <div className="mt-2 h-5 rounded-lg bg-white/90" />
        </div>
        <div className="space-y-1.5 p-2.5">
          {variant === 0 ? (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((k) => (
                  <div key={k} className="aspect-square rounded-lg" style={{ background: k === 0 ? `${p.color}22` : "#e8ebf2" }} />
                ))}
              </div>
              {[0, 1, 2, 3].map((k) => (
                <div key={k} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-sm">
                  <div className="size-5 rounded-md" style={{ background: `${p.color}${k % 2 ? "55" : "aa"}` }} />
                  <div className="flex-1 space-y-1">
                    <div className="h-1 w-3/4 rounded bg-slate-300" />
                    <div className="h-1 w-1/2 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="rounded-lg bg-white p-2 shadow-sm">
                <div className="flex h-10 items-end gap-1">
                  {[40, 65, 50, 80, 60, 95, 75].map((h, k) => (
                    <div key={k} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: k === 5 ? p.color : `${p.color}44` }} />
                  ))}
                </div>
              </div>
              {[0, 1, 2].map((k) => (
                <div key={k} className="h-7 rounded-lg bg-white shadow-sm" />
              ))}
            </>
          )}
        </div>
        <div className="absolute inset-x-2 bottom-2 flex justify-around rounded-xl bg-white py-1.5 shadow">
          {[0, 1, 2, 3].map((k) => (
            <span key={k} className="size-2 rounded-full" style={{ background: k === 0 ? p.color : "#cbd2de" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Browser({ p, lang }: { p: Project; lang: Locale }) {
  return (
    <div className="absolute inset-x-[7%] top-[12%] bottom-0 overflow-hidden rounded-t-xl border border-white/10 bg-[#0d1524] shadow-2xl shadow-black/60 transition-transform duration-700 group-hover:-translate-y-2">
      <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="mx-auto h-3 w-1/3 rounded bg-white/5" />
      </div>
      {p.mock === "dashboard" ? (
        <div className="flex h-full">
          <div className="w-[22%] space-y-2 border-e border-white/5 p-3">
            <div className="flex items-center gap-1.5">
              <span className="grid size-5 place-items-center rounded text-[6px] font-bold text-white" style={{ background: p.color }}>{p.initials}</span>
              <span className="h-1.5 flex-1 rounded bg-white/20" />
            </div>
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <div key={k} className="h-2 rounded" style={{ background: k === 1 ? `${p.color}88` : "rgba(255,255,255,0.06)" }} />
            ))}
          </div>
          <div className="flex-1 space-y-3 p-3">
            <div className="text-[9px] font-semibold text-white/80">{p.name[lang]}</div>
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((k) => (
                <div key={k} className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                  <div className="h-1 w-1/2 rounded bg-white/20" />
                  <div className="mt-1.5 h-2.5 w-2/3 rounded" style={{ background: k === 0 ? p.accent : "rgba(255,255,255,0.35)" }} />
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
              <div className="flex h-20 items-end gap-1.5">
                {[30, 45, 38, 60, 52, 70, 64, 85, 72, 92, 80, 98].map((h, k) => (
                  <div key={k} className="flex-1 rounded-t" style={{ height: `${h}%`, background: `linear-gradient(to top, ${p.color}55, ${p.accent})` }} />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-14 rounded-lg border border-white/5 bg-white/[0.03]" />
              <div className="grid h-14 place-items-center rounded-lg border border-white/5 bg-white/[0.03]">
                <div className="size-10 rounded-full" style={{ background: `conic-gradient(${p.accent} 0 65%, ${p.color}55 65% 85%, rgba(255,255,255,0.1) 85%)` }} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#f6f7fb]">
          <div className="flex items-center justify-between px-4 py-2">
            <span className="text-[9px] font-bold" style={{ color: p.color }}>{p.name[lang]}</span>
            <div className="flex gap-2">
              {[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-6 rounded bg-slate-300" />)}
            </div>
          </div>
          <div className="mx-3 rounded-xl p-4" style={{ background: `linear-gradient(120deg, ${p.color}, ${p.accent})` }}>
            <div className="h-2.5 w-1/2 rounded bg-white/90" />
            <div className="mt-1.5 h-1.5 w-1/3 rounded bg-white/60" />
            <div className="mt-3 h-4 w-16 rounded-full bg-white" />
          </div>
          <div className="grid grid-cols-4 gap-2 p-3">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <div key={k} className="rounded-lg bg-white p-1.5 shadow-sm">
                <div className="aspect-square rounded-md" style={{ background: `${p.color}${["22", "33", "18", "2a"][k % 4]}` }} />
                <div className="mt-1 h-1 w-3/4 rounded bg-slate-300" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Cover built from the project's real screenshots. */
function RealCover({ p }: { p: Project; lang: Locale }) {
  const g = p.gallery!;
  if (p.cover)
    return (
      <div className="relative h-full w-full overflow-hidden" style={{ background: p.ink }}>
        <Image src={p.cover} alt="" fill sizes="600px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
    );
  const phones = g.app.length >= 3 ? [g.app[1], g.app[g.app.length > 5 ? 5 : 2], g.app[3]] : [];
  const bg = `radial-gradient(120% 90% at 80% 0%, ${p.color}66, transparent 55%), radial-gradient(90% 80% at 0% 100%, ${p.color}40, transparent 60%), ${p.ink ?? "#0f1b3d"}`;
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: bg }}>
      <div className="absolute inset-0 bg-grid opacity-30" />
      {g.web[0] && (
        <div className={`absolute overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/50 transition-transform duration-700 group-hover:-translate-y-1 ${phones.length ? "inset-x-[6%] top-[10%]" : "inset-x-[8%] top-[12%]"}`}>
          <div className="relative aspect-[2000/1078]">
            <Image src={g.web[0].src} alt="" fill sizes="600px" className="object-cover object-top" />
          </div>
        </div>
      )}
      {!phones.length && g.web[1] && (
        <div className="absolute end-[4%] top-[42%] w-[46%] overflow-hidden rounded-lg border border-white/10 shadow-2xl shadow-black/60 transition-transform duration-700 group-hover:-translate-y-2">
          <div className="relative aspect-[2000/1078]">
            <Image src={g.web[g.web.length - 1].src} alt="" fill sizes="300px" className="object-cover object-top" />
          </div>
        </div>
      )}
      {phones.length > 0 && (
        <div className={`absolute inset-x-0 flex items-end justify-center gap-3 ${g.web[0] ? "bottom-0" : "bottom-0 top-[8%]"}`}>
          {phones.map((ph, i) => (
            <div
              key={ph.src + i}
              className={`relative aspect-[266/592] overflow-hidden rounded-[1.3rem] border-4 border-[#161d2b] shadow-2xl shadow-black/60 transition-transform duration-700 ${g.web[0] ? "w-[22%]" : "w-[27%]"} ${i === 1 ? "z-10 translate-y-[12%] group-hover:translate-y-[8%]" : "translate-y-[30%] group-hover:translate-y-[24%]"}`}
            >
              <Image src={ph.src} alt="" fill sizes="200px" className="object-cover object-top" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
