"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./Logo";
import { Icon } from "./Icon";
import { Button } from "./Button";
import { ThemeToggle } from "./ThemeToggle";
import { href, ui, type Locale } from "@/lib/i18n";
import { services } from "@/content/services";
import { projects } from "@/content/projects";

export function Navbar({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMega(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // pages that open on a dark hero always get a solid navbar
  const solid = projects.some((p) => p.real && pathname.endsWith(`/work/${p.slug}`));
  const other: Locale = lang === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(/^\/(ar|en)/, `/${other}`);

  const links = [
    { href: href(lang, "/"), label: ui.nav.home[lang] },
    { href: href(lang, "/services"), label: ui.nav.services[lang], mega: true },
    { href: href(lang, "/work"), label: ui.nav.work[lang] },
    { href: href(lang, "/about"), label: ui.nav.about[lang] },
    { href: href(lang, "/contact"), label: ui.nav.contact[lang] },
  ];

  const isActive = (h: string) =>
    h === href(lang, "/") ? pathname === h : pathname.startsWith(h);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={clsx(
          "mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6",
          scrolled || open || solid
            ? "mx-3 border border-line bg-surface/75 shadow-2xl shadow-[#0b1a2e]/10 dark:shadow-black/40 backdrop-blur-xl sm:mx-auto"
            : "border border-transparent",
        )}
      >
        <Link href={href(lang, "/")} aria-label="Tijan">
          <Logo lang={lang} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setMega(false)}>
          {links.map((l) => (
            <div key={l.href} className="relative" onMouseEnter={() => setMega(!!l.mega)}>
              <Link
                href={l.href}
                className={clsx(
                  "flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-colors",
                  isActive(l.href) ? "text-gold-300" : "text-fg-2 hover:text-fg",
                )}
              >
                {l.label}
                {l.mega && <ChevronDown className={clsx("size-3.5 transition-transform", mega && "rotate-180")} />}
              </Link>
              {l.mega && (
                <AnimatePresence>
                  {mega && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full start-1/2 w-[640px] -translate-x-1/2 pt-4 rtl:translate-x-1/2"
                    >
                      <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-surface/95 p-3 shadow-2xl shadow-[#0b1a2e]/15 dark:shadow-black/60 backdrop-blur-xl">
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={href(lang, `/services/${s.slug}`)}
                            className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-fg/[0.04]"
                          >
                            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-gold-500/20 bg-gold-500/10 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                              <Icon name={s.icon} className="size-5" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-fg">{s.title[lang]}</span>
                              <span className="mt-1 line-clamp-2 block text-xs leading-5 text-muted">{s.short[lang]}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle lang={lang} />
          <Link
            href={switchHref}
            className="flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-xs text-fg-2 transition-colors hover:border-gold-500/40 hover:text-fg"
          >
            <Globe className="size-3.5" />
            {ui.nav.switchLang[lang]}
          </Link>
          <div className="hidden sm:block">
            <Button href={href(lang, "/contact")} className="!py-2.5">
              {ui.nav.cta[lang]}
            </Button>
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-line text-fg lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-3 mt-2 max-h-[80vh] overflow-y-auto rounded-2xl border border-line bg-surface/95 p-4 backdrop-blur-xl lg:hidden"
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <Link
                  href={l.href}
                  className={clsx(
                    "block rounded-xl px-4 py-3 text-lg font-medium",
                    isActive(l.href) ? "bg-gold-500/10 text-gold-300" : "text-fg",
                  )}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-4">
              {services.map((s) => (
                <Link key={s.slug} href={href(lang, `/services/${s.slug}`)} className="flex items-center gap-2 rounded-lg p-2 text-xs text-fg-2">
                  <Icon name={s.icon} className="size-4 text-gold-400" />
                  {s.title[lang]}
                </Link>
              ))}
            </div>
            <Button href={href(lang, "/contact")} className="mt-4 w-full">
              {ui.nav.cta[lang]}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
