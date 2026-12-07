"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Bot, CircleCheck, Code2, TrendingUp } from "lucide-react";
import { Button } from "../Button";
import { href, ui, type Locale } from "@/lib/i18n";

const words = {
  ar: ["تطوير التطبيقات", "أنظمة ERP", "أنظمة CRM", "الأتمتة", "الذكاء الاصطناعي", "الاستشارات المالية"],
  en: ["App development", "ERP systems", "CRM systems", "Automation", "Artificial intelligence", "Financial advisory"],
};

const copy = {
  ar: {
    pre: "شركة سعودية للبرمجيات والاستشارات المالية",
    h1a: "نبني البرمجيات",
    h1b: "التي تُتوِّج",
    h1c: "أعمالك",
    sub: "من الفكرة إلى الإطلاق، نصمم ونطور مواقع وتطبيقات وأنظمة ذكية بمعايير عالمية، ونوفّر خبراء ماليين يديرون حساباتك بدقة. شريك واحد للتقنية والمال.",
    experts: "خبراء في",
    work: "شاهد أعمالنا",
    trust: "يثق بنا أكثر من ٨٥ عميلًا في الخليج",
  },
  en: {
    pre: "Saudi software house & financial advisory",
    h1a: "We build software",
    h1b: "that crowns",
    h1c: "your business",
    sub: "From idea to launch, we design and engineer world-class websites, apps and intelligent systems, and provide finance experts who run your books with precision. One partner for technology and finance.",
    experts: "Experts in",
    work: "See our work",
    trust: "Trusted by 85+ clients across the GCC",
  },
};

export function Hero({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words[lang].length), 2200);
    return () => clearInterval(t);
  }, [lang]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rx = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const ry = useTransform(sx, [-0.5, 0.5], [-10, 10]);
  const px = useTransform(sx, [-0.5, 0.5], [-24, 24]);
  const py = useTransform(sy, [-0.5, 0.5], [-24, 24]);

  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden pt-32 sm:pt-36"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* background */}
      <div className="absolute inset-0 -z-10 bg-grid mask-fade opacity-70" />
      <div className="absolute -top-40 start-1/2 -z-10 h-[620px] w-[920px] -translate-x-1/2 rounded-full bg-gold-500/[0.13] blur-[140px] rtl:translate-x-1/2" />
      <div className="absolute -bottom-40 -start-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
      <motion.div
        aria-hidden
        className="absolute top-0 start-[18%] -z-10 h-[70vh] w-px bg-gradient-to-b from-transparent via-gold-400/40 to-transparent"
        animate={{ opacity: [0, 1, 0], y: ["-20%", "40%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute top-0 end-[12%] -z-10 h-[60vh] w-px bg-gradient-to-b from-transparent via-gold-400/30 to-transparent"
        animate={{ opacity: [0, 1, 0], y: ["-30%", "50%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 pb-20 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/[0.07] py-1.5 pe-4 ps-1.5 text-xs text-gold-200">
              <span className="rounded-full bg-gold-500 px-2 py-0.5 text-[10px] font-bold text-ink-950">KSA</span>
              {c.pre}
            </span>
          </motion.div>

          <h1 className="mt-7 text-[2.6rem] font-extrabold leading-[1.15] tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.1]">
            {[c.h1a, c.h1b, c.h1c].map((line, k) => (
              <motion.span
                key={k}
                className={k === 1 ? "block text-gold-gradient animate-shimmer pb-2" : "block"}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, delay: 0.15 + k * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
          >
            {c.sub}
          </motion.p>

          <motion.div
            className="mt-6 flex items-center gap-3 text-sm text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span>{c.experts}</span>
            <span className="relative inline-flex h-9 min-w-48 items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] px-3">
              <AnimatePresence mode="wait">
                <motion.span
                  key={i}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="font-semibold text-gold-300"
                >
                  {words[lang][i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button href={href(lang, "/contact")}>{ui.nav.cta[lang]}</Button>
            <Button href={href(lang, "/work")} variant="ghost">{c.work}</Button>
          </motion.div>

          <motion.div
            className="mt-12 flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {["AG", "TG", "F", "T", "N"].map((a, k) => (
                <span
                  key={a}
                  className="grid size-9 place-items-center rounded-full border-2 border-ink-950 text-[10px] font-bold text-white"
                  style={{ background: ["#7c3aed", "#b8860b", "#2563eb", "#0f9d8a", "#ea580c"][k] }}
                >
                  {a}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              <span className="text-gold-400">★★★★★</span>
              <br />
              {c.trust}
            </p>
          </motion.div>
        </div>

        {/* emblem */}
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1200px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={{ rotateX: rx, rotateY: ry }} className="absolute inset-0 [transform-style:preserve-3d]">
            {/* rings */}
            <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
            <div className="absolute inset-[12%] rounded-full border border-dashed border-gold-500/20 animate-spin-slow" />
            <div className="absolute inset-[24%] rounded-full border border-white/[0.08]" />
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute top-0 start-1/2 size-2.5 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_20px_4px] shadow-gold-400/60" />
            </motion.div>
            <motion.div
              className="absolute inset-[12%]"
              animate={{ rotate: -360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute bottom-0 start-1/2 size-2 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_16px_4px] shadow-sky-400/50" />
            </motion.div>

            {/* core */}
            <div className="absolute inset-[27%] grid place-items-center rounded-full bg-gradient-to-b from-ink-700 to-ink-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_80px_-20px_rgba(233,170,36,0.45)] gold-border">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(233,170,36,0.25),transparent_60%)]" />
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
                <Image src="/brand/crown.png" alt="Tijan" width={393} height={295} priority className="relative w-[60%] mx-auto h-auto drop-shadow-[0_10px_40px_rgba(233,170,36,0.55)]" />
              </motion.div>
            </div>
          </motion.div>

          {/* floating cards */}
          <motion.div style={{ x: px, y: py }} className="absolute inset-0">
            <FloatCard className="top-[6%] -start-2 sm:-start-6" delay={1.1}>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <TrendingUp className="size-3.5 text-emerald-400" /> ERP · {lang === "ar" ? "الإيرادات" : "Revenue"}
              </div>
              <div dir="ltr" className="mt-1 text-lg font-bold text-white rtl:text-right">+32.4%</div>
              <svg viewBox="0 0 120 36" className="mt-1 h-8 w-32">
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#e9aa24" stopOpacity="0.5" />
                    <stop offset="1" stopColor="#e9aa24" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 30 L15 26 L30 28 L45 18 L60 20 L75 12 L90 14 L105 6 L120 4 L120 36 L0 36Z" fill="url(#g1)" />
                <path d="M0 30 L15 26 L30 28 L45 18 L60 20 L75 12 L90 14 L105 6 L120 4" fill="none" stroke="#f0bb3e" strokeWidth="2" />
              </svg>
            </FloatCard>

            <FloatCard className="top-[40%] -end-2 hidden sm:-end-10 sm:block" delay={1.3}>
              <div className="flex items-center gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-gold-500/15 text-gold-400">
                  <Bot className="size-4" />
                </span>
                <div className="text-[11px] text-slate-400">{lang === "ar" ? "المساعد الذكي" : "AI Assistant"}</div>
              </div>
              <div className="mt-2 max-w-44 rounded-xl rounded-ss-sm bg-white/[0.06] px-3 py-2 text-xs leading-5 text-slate-200">
                {lang === "ar" ? "أبشر! حجزت لك الموعد الساعة ٤ العصر ✨" : "Done! Your appointment is booked for 4 PM ✨"}
              </div>
            </FloatCard>

            <FloatCard className="bottom-[4%] start-[2%]" delay={1.5}>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <CircleCheck className="size-3.5 text-emerald-400" />
                {lang === "ar" ? "إقرار ضريبة القيمة المضافة" : "VAT return"}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{lang === "ar" ? "تم التقديم بنجاح" : "Filed successfully"}</div>
              <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-white/10">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold-400" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ delay: 1.8, duration: 1.6 }} />
              </div>
            </FloatCard>

            <FloatCard className="bottom-[18%] -end-2 hidden sm:end-0 sm:block" delay={1.7}>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <Code2 className="size-3.5 text-sky-400" /> deploy.ts
              </div>
              <pre dir="ltr" className="mt-1 font-mono text-[10px] leading-4 text-slate-300">
                <span className="text-fuchsia-400">await</span> tijan.<span className="text-sky-300">ship</span>({"{"}
                {"\n"}  quality: <span className="text-gold-300">&quot;world-class&quot;</span>
                {"\n"}{"}"})
              </pre>
            </FloatCard>
          </motion.div>
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 sm:block rtl:translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="h-10 w-6 rounded-full border border-white/20 p-1">
          <div className="mx-auto h-2 w-1 rounded-full bg-gold-400" />
        </div>
      </motion.div>
    </section>
  );
}

function FloatCard({ className, delay, children }: { className: string; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      className={`absolute z-10 rounded-2xl glass p-3.5 shadow-2xl shadow-black/40 ${className}`}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: [0, -10, 0], scale: 1 }}
      transition={{
        opacity: { delay, duration: 0.6 },
        scale: { delay, duration: 0.6 },
        y: { delay: delay + 0.6, duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.div>
  );
}
