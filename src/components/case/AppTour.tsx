"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { PhoneFrame } from "./Frames";

type Step = { src: string; title: string; body: string };

/** Scroll-driven tour: a sticky phone that swaps screens as each step scrolls into view. */
export function AppTour({ steps, color }: { steps: Step[]; color: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-20">
      {/* steps */}
      <div>
        {steps.map((s, i) => (
          <div
            key={s.src}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-i={i}
            className="flex items-center py-10 lg:min-h-[62vh]"
          >
            <div className={clsx("transition-opacity duration-500", active === i ? "opacity-100" : "lg:opacity-30")}>
              <span
                className="inline-grid size-12 place-items-center rounded-2xl font-display text-lg font-bold text-white"
                style={{ background: color }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-3xl font-bold text-fg sm:text-4xl">{s.title}</h3>
              <p className="mt-4 max-w-lg text-lg leading-9 text-muted">{s.body}</p>
              {/* inline phone on small screens */}
              <PhoneFrame src={s.src} alt={s.title} className="mx-auto mt-10 w-60 lg:hidden" />
            </div>
          </div>
        ))}
      </div>

      {/* sticky phone */}
      <div className="hidden lg:block">
        <div className="sticky top-28 flex h-[calc(100vh-8rem)] items-center justify-center">
          <div className="relative w-[300px]">
            <div className="absolute -inset-16 rounded-full blur-[80px]" style={{ background: `${color}40` }} />
            <div className="relative aspect-[266/592] rounded-[2.6rem] border-[7px] border-[#161d2b] bg-[#0b111c] p-[3px] shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-white">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.04, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image src={steps[active].src} alt={steps[active].title} fill sizes="300px" className="object-cover object-top" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            {/* progress dots */}
            <div className="absolute -end-10 top-1/2 flex -translate-y-1/2 flex-col gap-2">
              {steps.map((_, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full transition-all duration-500"
                  style={{ height: active === i ? 28 : 8, background: active === i ? color : "color-mix(in srgb, var(--fg) 20%, transparent)" }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
