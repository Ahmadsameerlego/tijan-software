"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/content/projects";
import type { Locale } from "@/lib/i18n";

export function WorkGrid({ projects, filters, lang }: { projects: Project[]; filters: { id: string; label: string }[]; lang: Locale }) {
  const [f, setF] = useState("all");
  const list = f === "all" ? projects : projects.filter((p) => p.services.includes(f));
  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button
            key={x.id}
            onClick={() => setF(x.id)}
            className={clsx(
              "relative rounded-full px-5 py-2.5 text-sm transition-colors",
              f === x.id ? "text-ink-950" : "border border-white/10 text-slate-300 hover:border-gold-500/40 hover:text-white",
            )}
          >
            {f === x.id && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-gold-500" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative font-medium">{x.label}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ProjectCard p={p} lang={lang} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
