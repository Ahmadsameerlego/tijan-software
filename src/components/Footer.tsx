import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { href, ui, type Locale } from "@/lib/i18n";
import { brand, contact } from "@/content/site";

export function Footer({ lang }: { lang: Locale }) {
  const year = 2026;
  const t = {
    company: lang === "ar" ? "الشركة" : "Company",
    reach: lang === "ar" ? "تواصل" : "Get in touch",
    rights: lang === "ar" ? "جميع الحقوق محفوظة" : "All rights reserved",
    privacy: lang === "ar" ? "سياسة الخصوصية" : "Privacy policy",
    terms: lang === "ar" ? "الشروط والأحكام" : "Terms",
  };

  const links = [
    ...(["about", "work", "services", "contact"] as const).map((k) => ({ href: href(lang, `/${k}`), label: ui.nav[k][lang] })),
  ];

  return (
    <footer className="relative border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo lang={lang} />
            <p className="mt-5 max-w-xs text-sm leading-7 text-muted">{brand.short[lang]}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-fg">{t.company}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted transition-colors hover:text-gold-500">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-fg">{t.reach}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-gold-500" />
                <a href={`mailto:${contact.email}`} className="hover:text-gold-500">{contact.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-gold-500" />
                <a href={`tel:${contact.phoneHref}`} dir="ltr" className="hover:text-gold-500">{contact.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-gold-500" />
                <span>{contact.city[lang]}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {contact.socials.map((s) => (
                <a key={s.name} href={s.href} className="rounded-full border border-line px-3 py-1 text-xs text-fg-2 transition-colors hover:border-gold-500 hover:text-gold-500">
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-xs text-subtle sm:flex-row">
          <p>© {year} {brand.name[lang]}. {t.rights}.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-fg">{t.privacy}</a>
            <a href="#" className="hover:text-fg">{t.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
