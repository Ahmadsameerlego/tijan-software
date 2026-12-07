import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { isLocale, ui } from "@/lib/i18n";
import { contact } from "@/content/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ar" ? "تواصل معنا" : "Contact" };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const items = [
    { icon: Mail, label: ar ? "البريد" : "Email", value: contact.email, href: `mailto:${contact.email}`, ltr: true },
    { icon: Phone, label: ar ? "الهاتف" : "Phone", value: contact.phone, href: `tel:${contact.phoneHref}`, ltr: true },
    { icon: MessageCircle, label: ui.common.whatsapp[lang], value: contact.phone, href: `https://wa.me/${contact.whatsapp}`, ltr: true },
    { icon: MapPin, label: ar ? "المقر" : "Office", value: contact.address[lang] },
    { icon: Clock, label: ar ? "ساعات العمل" : "Hours", value: contact.hours[lang] },
  ];
  return (
    <>
      <PageHero
        eyebrow={ui.nav.contact[lang]}
        title={ar ? <>لنبدأ رحلة <span className="text-gold-gradient">نجاحك الرقمي</span></> : <>Let's start your <span className="text-gold-gradient">digital success</span></>}
        body={ar ? "املأ النموذج وسيتواصل معك أحد خبرائنا خلال ٢٤ ساعة عمل. الاستشارة الأولى مجانية بالكامل." : "Fill out the form and one of our experts will contact you within 24 business hours. The first consultation is completely free."}
      />
      <Section className="!pt-0">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ContactForm lang={lang} />
          </Reveal>
          <div className="space-y-4">
            {items.map((it, i) => {
              const inner = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-500/10 text-gold-400 transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                    <it.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">{it.label}</span>
                    <span dir={it.ltr ? "ltr" : undefined} className="mt-1 block text-sm leading-6 text-white">{it.value}</span>
                  </span>
                </>
              );
              return (
                <Reveal key={i} delay={i * 0.06}>
                  {it.href ? (
                    <a href={it.href} className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/60 p-5 transition-colors hover:border-gold-500/40">{inner}</a>
                  ) : (
                    <div className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/60 p-5">{inner}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={0.3} className="relative h-56 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900">
              <div className="absolute inset-0 bg-grid opacity-60" />
              <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 220" preserveAspectRatio="none">
                <path d="M0 140 Q100 120 180 150 T400 110" stroke="#e9aa24" strokeWidth="1.5" fill="none" />
                <path d="M60 0 L140 220" stroke="#64748b" strokeWidth="1" />
                <path d="M0 60 L400 90" stroke="#64748b" strokeWidth="1" />
                <path d="M280 0 L240 220" stroke="#64748b" strokeWidth="1" />
              </svg>
              <div className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold-500/40" />
                <span className="relative grid size-12 place-items-center rounded-full bg-gold-500 text-ink-950 shadow-[0_0_40px] shadow-gold-500/60">
                  <MapPin className="size-6" />
                </span>
              </div>
              <span className="absolute bottom-4 start-4 rounded-full bg-black/50 px-3 py-1.5 text-xs text-white backdrop-blur">{ar ? "الرياض، حي العليا" : "Riyadh, Al Olaya"}</span>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
