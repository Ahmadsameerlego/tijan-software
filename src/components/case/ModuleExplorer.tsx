"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";

type Mod = { src: string; title: string; body: string };

/** Clickable list of ERP modules; the screen on the side swaps to the selected one (auto-advances until clicked). */
export function ModuleExplorer({ modules, color, url, fit = "cover" }: { modules: Mod[]; color: string; url?: string; fit?: "cover" | "contain" }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % modules.length), 5000);
    return () => clearInterval(t);
  }, [auto, modules.length]);

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {modules.map((m, k) => (
          <button
            key={m.src}
            onClick={() => {
              setI(k);
              setAuto(false);
            }}
            className={clsx(
              "relative shrink-0 overflow-hidden rounded-2xl border px-4 py-3 text-start transition-all lg:px-5 lg:py-4",
              i === k ? "border-transparent bg-surface shadow-lg" : "border-line hover:bg-surface/60",
            )}
          >
            {i === k && <motion.span layoutId="mod-bar" className="absolute inset-y-0 start-0 w-1" style={{ background: color }} />}
            <span className="flex items-center gap-3">
              <span className="font-display text-xs font-bold" style={{ color: i === k ? color : undefined }}>
                {String(k + 1).padStart(2, "0")}
              </span>
              <span className={clsx("whitespace-nowrap font-semibold", i === k ? "text-fg" : "text-muted")}>{m.title}</span>
            </span>
            {i === k && auto && (
              <motion.span
                key={`p${i}`}
                className="absolute bottom-0 start-0 h-0.5"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>

      <div>
        <div className="overflow-hidden rounded-2xl border border-black/10 bg-[#141110] shadow-2xl shadow-black/20 ring-1 ring-white/10">
          <div dir="ltr" className="flex items-center gap-1.5 border-b border-white/5 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
            {url && <span className="mx-auto rounded-md bg-white/5 px-10 py-0.5 text-[10px] text-white/50">{url}</span>}
          </div>
          <div className="relative aspect-[2000/1080] bg-white">
            <AnimatePresence initial={false}>
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={modules[i].src} alt={modules[i].title} fill sizes="(min-width: 1024px) 900px, 100vw" className={fit === "contain" ? "object-contain" : "object-cover object-top"} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mt-6">
            <h3 className="text-2xl font-bold text-fg">{modules[i].title}</h3>
            <p className="mt-2 max-w-3xl text-lg leading-9 text-muted">{modules[i].body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
