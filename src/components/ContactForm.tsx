"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, Send } from "lucide-react";
import clsx from "clsx";
import type { Locale } from "@/lib/i18n";
import { services } from "@/content/services";

const t = {
  ar: {
    name: "الاسم الكامل", company: "اسم الشركة", email: "البريد الإلكتروني", phone: "رقم الجوال",
    interest: "بماذا نساعدك؟", budget: "الميزانية المتوقعة", msg: "حدثنا عن مشروعك",
    msgPh: "الفكرة، الأهداف، والموعد المتوقع...", send: "أرسل الطلب",
    okT: "وصلنا طلبك!", okB: "شكرًا لثقتك. سيتواصل معك أحد خبرائنا خلال ٢٤ ساعة عمل.", again: "إرسال طلب آخر",
    budgets: ["أقل من ٥٠ ألف ريال", "٥٠ – ١٥٠ ألف", "١٥٠ – ٥٠٠ ألف", "أكثر من ٥٠٠ ألف"],
  },
  en: {
    name: "Full name", company: "Company", email: "Email", phone: "Mobile",
    interest: "How can we help?", budget: "Estimated budget", msg: "Tell us about your project",
    msgPh: "The idea, goals and expected timeline...", send: "Send request",
    okT: "Request received!", okB: "Thank you. One of our experts will reach out within 24 business hours.", again: "Send another",
    budgets: ["Under SAR 50K", "SAR 50–150K", "SAR 150–500K", "Over SAR 500K"],
  },
};

export function ContactForm({ lang }: { lang: Locale }) {
  const c = t[lang];
  const [picked, setPicked] = useState<string[]>([]);
  const [budget, setBudget] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const field = "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-gold-500/60 focus:bg-white/[0.05]";

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.09] bg-ink-900/80 p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[520px] flex-col items-center justify-center text-center">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }} className="grid size-20 place-items-center rounded-full bg-gold-500 text-ink-950 shadow-[0_0_60px] shadow-gold-500/50">
              <CircleCheck className="size-10" />
            </motion.span>
            <h3 className="mt-8 text-3xl font-bold text-white">{c.okT}</h3>
            <p className="mt-3 max-w-sm leading-7 text-slate-400">{c.okB}</p>
            <button onClick={() => { setState("idle"); setPicked([]); setBudget(null); }} className="mt-8 text-sm text-gold-400 underline-offset-4 hover:underline">{c.again}</button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onSubmit={(e) => {
              e.preventDefault();
              setState("sending");
              setTimeout(() => setState("done"), 1200); // mock submit: no backend yet
            }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input required className={field} placeholder={c.name} />
              <input className={field} placeholder={c.company} />
              <input required type="email" dir="ltr" className={clsx(field, "rtl:text-right")} placeholder={c.email} />
              <input required type="tel" dir="ltr" className={clsx(field, "rtl:text-right")} placeholder={`${c.phone}  +966`} />
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-slate-300">{c.interest}</p>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => {
                  const on = picked.includes(s.slug);
                  return (
                    <button
                      type="button"
                      key={s.slug}
                      onClick={() => setPicked(on ? picked.filter((x) => x !== s.slug) : [...picked, s.slug])}
                      className={clsx("rounded-full border px-4 py-2 text-sm transition-all", on ? "border-gold-500 bg-gold-500 text-ink-950" : "border-white/10 text-slate-300 hover:border-gold-500/40")}
                    >
                      {s.title[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-slate-300">{c.budget}</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {c.budgets.map((b, i) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(i)}
                    className={clsx("rounded-xl border px-3 py-3 text-xs transition-all sm:text-sm", budget === i ? "border-gold-500 bg-gold-500/10 text-gold-200" : "border-white/10 text-slate-400 hover:border-white/25")}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-sm font-medium text-slate-300">{c.msg}</p>
              <textarea rows={5} className={clsx(field, "resize-none")} placeholder={c.msgPh} />
            </div>
            <button
              disabled={state === "sending"}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-gold-300 to-gold-500 py-4 font-semibold text-ink-950 shadow-[0_10px_40px_-10px] shadow-gold-500/60 transition-all hover:-translate-y-0.5 disabled:opacity-70"
            >
              {state === "sending" ? (
                <span className="size-5 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
              ) : (
                <>
                  {c.send}
                  <Send className="size-4 transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
