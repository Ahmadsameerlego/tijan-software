import Image from "next/image";
import type { Locale } from "@/lib/i18n";

export function Logo({ lang, className = "" }: { lang: Locale; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <Image src="/brand/crown.png" alt="" width={393} height={295} className="h-8 w-auto drop-shadow-[0_0_18px_rgba(233,170,36,0.35)]" priority />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl font-bold text-gold-gradient">
          {lang === "ar" ? "تيجان" : "TIJAN"}
        </span>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.25em] text-slate-400">
          {lang === "ar" ? "للبرمجيات والاستشارات" : "Software · Advisory"}
        </span>
      </span>
    </span>
  );
}
