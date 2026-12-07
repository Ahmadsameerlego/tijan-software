"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { CarFront, FileCheck, Gavel, Search, Ship, Truck } from "lucide-react";

/** Chat bubbles that pop in one by one when scrolled into view. */
export function ChatBubbles({ msgs, color }: { msgs: { me?: boolean; text: string }[]; color: string }) {
  return (
    <div className="flex flex-col gap-3">
      {msgs.map((m, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.3 + i * 0.55, type: "spring", bounce: 0.35 }}
          className={clsx(
            "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-7 shadow-xl",
            m.me ? "self-end rounded-ee-md text-white" : "self-start rounded-es-md bg-white text-[#1b1b1b]",
          )}
          style={m.me ? { background: color } : undefined}
        >
          {m.text}
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + msgs.length * 0.55 }}
        className="flex gap-1 self-start rounded-2xl bg-white px-4 py-3 shadow-xl"
      >
        {[0, 1, 2].map((d) => (
          <motion.span key={d} className="size-1.5 rounded-full bg-[#999]" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }} />
        ))}
      </motion.div>
    </div>
  );
}

/** Horizontal shipping route that draws itself, with a stop per stage. */
export function RouteLine({ stops, color, accent }: { stops: { title: string; body: string }[]; color: string; accent: string }) {
  const icons = [Gavel, Truck, Ship, FileCheck, CarFront];
  return (
    <div className="relative">
      <div className="absolute inset-x-[10%] top-8 hidden h-0.5 bg-white/10 md:block">
        <motion.div
          className="h-full origin-left rtl:origin-right"
          style={{ background: `linear-gradient(90deg, ${color}, ${accent})` }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      </div>
      <div className="grid gap-10 md:grid-cols-5 md:gap-4">
        {stops.map((s, i) => {
          const I = icons[i % icons.length];
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.2 + i * 0.4 }}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
            >
              <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl text-[#0a0f33] shadow-2xl" style={{ background: i === stops.length - 1 ? accent : "#fff" }}>
                <I className="size-7" />
                <span className="absolute -top-2 -end-2 grid size-6 place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: color }}>
                  {i + 1}
                </span>
              </span>
              <div>
                <h3 className="text-lg font-bold text-fg md:mt-5">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-7 text-fg-2">{s.body}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/** A search box that types queries on its own. */
export function TypingSearch({ queries, placeholder, color }: { queries: string[]; placeholder: string; color: string }) {
  const [q, setQ] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = queries[q];
    const t = setTimeout(
      () => {
        if (!del && n < word.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else {
          setDel(false);
          setQ((q + 1) % queries.length);
        }
      },
      !del && n === word.length ? 1400 : del ? 35 : 90,
    );
    return () => clearTimeout(t);
  }, [n, del, q, queries]);
  const text = queries[q].slice(0, n);
  return (
    <div className="flex items-center gap-3 rounded-full bg-white p-2 ps-6 shadow-2xl shadow-black/40">
      <span className={clsx("flex-1 truncate text-lg", text ? "text-[#1b1b1b]" : "text-[#999]")}>
        {text || placeholder}
        <span className="ms-0.5 inline-block h-5 w-0.5 animate-pulse align-middle" style={{ background: color }} />
      </span>
      <span className="grid size-12 place-items-center rounded-full text-white" style={{ background: color }}>
        <Search className="size-5" />
      </span>
    </div>
  );
}

/** Numbered steps across the top; the screen below follows the selected step (auto-advances until clicked). */
export function StepFlow({ steps, color, url }: { steps: { src: string; title: string; body: string }[]; color: string; url: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 4500);
    return () => clearInterval(t);
  }, [auto, steps.length]);
  return (
    <div>
      <div className="relative mx-auto max-w-4xl">
        <div className="absolute inset-x-[10%] top-6 h-0.5 bg-line">
          <motion.div className="h-full origin-left rtl:origin-right" style={{ background: color }} animate={{ scaleX: i / (steps.length - 1) }} transition={{ duration: 0.6 }} />
        </div>
        <div className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, k) => (
            <button
              key={s.src}
              onClick={() => {
                setI(k);
                setAuto(false);
              }}
              className="group flex flex-col items-center gap-3"
            >
              <span
                className={clsx("grid size-12 place-items-center rounded-full border-2 font-display font-bold transition-all", k <= i ? "text-white" : "border-line bg-surface text-muted group-hover:text-fg")}
                style={k <= i ? { background: color, borderColor: color, boxShadow: k === i ? `0 0 0 6px ${color}33` : undefined } : undefined}
              >
                {k + 1}
              </span>
              <span className={clsx("text-xs font-semibold sm:text-sm", k === i ? "text-fg" : "text-muted")}>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-2xl border border-black/10 bg-[#141018] shadow-2xl shadow-black/25 ring-1 ring-white/10">
        <div dir="ltr" className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
          {url && <span className="mx-auto rounded-md bg-white/5 px-10 py-0.5 text-[10px] text-white/50">{url}</span>}
        </div>
        <div className="relative aspect-[2000/1145] bg-white">
          <AnimatePresence initial={false}>
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              <Image src={steps[i].src} alt={steps[i].title} fill sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover object-top" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mx-auto mt-6 max-w-2xl text-center text-lg leading-9 text-muted">
          {steps[i].body}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

/** Step list beside a phone; the phone shows the selected step (auto-advances until clicked). */
export function PhoneSteps({ steps, color, ink }: { steps: { src: string; title: string; body: string }[]; color: string; ink: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 3800);
    return () => clearInterval(t);
  }, [auto, steps.length]);
  return (
    <div className="grid items-center gap-12 md:grid-cols-[1fr_300px] lg:gap-20">
      <ol className="space-y-3">
        {steps.map((s, k) => (
          <li key={s.src}>
            <button
              onClick={() => {
                setI(k);
                setAuto(false);
              }}
              className={clsx("relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border p-4 text-start transition-all sm:p-5", k === i ? "border-transparent bg-surface shadow-xl" : "border-line hover:bg-surface/60")}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full font-display font-bold" style={k <= i ? { background: color, color: ink } : undefined}>
                {k + 1}
              </span>
              <span>
                <span className={clsx("block text-lg font-bold", k === i ? "text-fg" : "text-muted")}>{s.title}</span>
                {k === i && <span className="mt-1 block leading-7 text-muted">{s.body}</span>}
              </span>
              {k === i && auto && (
                <motion.span key={`b${i}`} className="absolute bottom-0 start-0 h-0.5" style={{ background: color }} initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 3.8, ease: "linear" }} />
              )}
            </button>
          </li>
        ))}
      </ol>
      <div className="relative mx-auto w-[270px]">
        <div className="absolute -inset-10 rounded-full blur-3xl" style={{ background: `${color}40` }} />
        <div className="relative aspect-[739/1600] overflow-hidden rounded-[2.4rem] border-[7px] border-[#151310] bg-white shadow-2xl shadow-black/40">
          <AnimatePresence initial={false}>
            <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <Image src={steps[i].src} alt={steps[i].title} fill sizes="270px" className="object-cover object-top" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Flips the hero between the two brands the platform serves. */
export function BrandSwitch({ brands }: { brands: { name: string; country: string; facts: string[]; bg: string; fg: string }[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % brands.length), 3200);
    return () => clearInterval(t);
  }, [brands.length]);
  const b = brands[i];
  return (
    <div className="inline-flex flex-col items-center gap-4">
      <div className="relative inline-flex rounded-full border border-white/15 bg-white/5 p-1">
        {brands.map((x, k) => (
          <button key={x.name} onClick={() => setI(k)} className="relative rounded-full px-6 py-2 text-sm font-bold">
            {k === i && <motion.span layoutId="brand-pill" className="absolute inset-0 rounded-full" style={{ background: x.bg }} transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative" style={{ color: k === i ? x.fg : "rgba(255,255,255,.6)" }}>{x.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex flex-wrap justify-center gap-2">
          <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{b.country}</span>
          {b.facts.map((f) => (
            <span key={f} dir="ltr" className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{f}</span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
