import { Eyebrow } from "./Section";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, body, children }: { eyebrow: string; title: React.ReactNode; body?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-24">
      <div className="absolute inset-0 -z-10 bg-grid mask-fade opacity-60" />
      <div className="absolute -top-40 start-1/2 -z-10 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-gold-500/[0.12] blur-[130px] rtl:translate-x-1/2" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-4xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.2] text-white sm:text-6xl sm:leading-[1.15]">{title}</h1>
          {body && <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">{body}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
