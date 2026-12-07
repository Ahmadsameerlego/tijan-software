import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { href, ui, type Locale } from "@/lib/i18n";
import { services } from "@/content/services";
import { brand, contact } from "@/content/site";

export function Footer({ lang }: { lang: Locale }) {
  const year = 2026;
  const t = {
    services: ui.nav.services[lang],
    company: lang === "ar" ? "الشركة" : "Company",
    reach: lang === "ar" ? "تواصل" : "Get in touch",
    rights: lang === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved",
    privacy: lang === "ar" ? "سياسة الخصوصية" : "Privacy policy",
    terms: lang === "ar" ? "الشروط والأحكام" : "Terms",
    vision: lang === "ar" ? "فخورون بالمساهمة في التحول الرقمي لرؤية ٢٠٣٠" : "Proudly contributing to Vision 2030's digital transformation",
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <div className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-80 max-w-3xl rounded-full bg-gold-500/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo lang={lang} />
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">{brand.description[lang]}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {contact.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  className="rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-gold-500/50 hover:text-gold-300"
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.services}</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={href(lang, `/services/${s.slug}`)} className="text-sm text-slate-400 transition-colors hover:text-gold-300">
                    {s.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white">{t.company}</h3>
            <ul className="mt-5 space-y-3">
              {(["about", "work", "contact"] as const).map((k) => (
                <li key={k}>
                  <Link href={href(lang, `/${k}`)} className="text-sm text-slate-400 transition-colors hover:text-gold-300">
                    {ui.nav[k][lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white">{t.reach}</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <a href={`mailto:${contact.email}`} className="hover:text-gold-300">{contact.email}</a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <a href={`tel:${contact.phoneHref}`} dir="ltr" className="hover:text-gold-300">{contact.phone}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <span className="leading-6">{contact.address[lang]}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 select-none text-center font-display text-[18vw] font-black leading-none tracking-tight text-white/[0.025] lg:text-[200px]">
          {lang === "ar" ? "تيجان" : "TIJAN"}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {year} {brand.name[lang]}. {t.rights}. · {contact.cr[lang]}</p>
          <p className="text-gold-500/70">{t.vision}</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-slate-300">{t.privacy}</a>
            <a href="#" className="hover:text-slate-300">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
