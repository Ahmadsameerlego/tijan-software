"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/[0.07] rounded-3xl border border-white/[0.08] bg-ink-900/60">
      {items.map((it, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-6 px-6 py-6 text-start sm:px-8"
            aria-expanded={open === i}
          >
            <span className={clsx("text-base font-semibold transition-colors sm:text-lg", open === i ? "text-gold-300" : "text-white")}>
              {it.q}
            </span>
            <span
              className={clsx(
                "grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300",
                open === i ? "rotate-45 border-gold-500 bg-gold-500 text-ink-950" : "border-white/15 text-white",
              )}
            >
              <Plus className="size-4" />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-7 text-sm leading-8 text-slate-400 sm:px-8 sm:text-base">{it.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
