import Image from "next/image";
import { Button } from "./Button";
import { Reveal } from "./Reveal";
import { href, ui, type Locale } from "@/lib/i18n";
import { contact } from "@/content/site";

export function CTA({ lang }: { lang: Locale }) {
  const c =
    lang === "ar"
      ? { t1: "جاهز تبني شيئًا", t2: "يستحق التاج؟", b: "احكِ لنا عن فكرتك أو تحديك، وخلال ٢٤ ساعة يتواصل معك خبير لنرسم معًا خطة واضحة بالتكلفة والوقت." }
      : { t1: "Ready to build something", t2: "worthy of a crown?", b: "Tell us about your idea or challenge. Within 24 hours an expert will reach out to map a clear plan with cost and timeline." };
  return (
    <section className="theme-dark relative bg-transparent px-5 py-24 sm:px-8 sm:py-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-gold-500/20 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900 px-6 py-16 text-center sm:px-16 sm:py-24">
        <div className="absolute inset-0 bg-grid mask-fade opacity-60" />
        <div className="absolute -top-32 start-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-gold-500/25 blur-[100px] rtl:translate-x-1/2" />
        <Image src="/brand/crown.png" alt="" width={393} height={295} className="pointer-events-none absolute -bottom-10 -end-10 w-72 opacity-[0.06]" />
        <div className="relative">
          <h2 className="text-3xl font-extrabold leading-tight text-fg sm:text-6xl">
            {c.t1}
            <br />
            <span className="text-gold-gradient">{c.t2}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-fg-2 sm:text-lg">{c.b}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href={href(lang, "/contact")}>{ui.common.bookCall[lang]}</Button>
            <Button href={`https://wa.me/${contact.whatsapp}`} variant="ghost">
              {ui.common.whatsapp[lang]}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
