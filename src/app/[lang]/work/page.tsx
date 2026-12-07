import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { WorkGrid } from "@/components/WorkGrid";
import { CTA } from "@/components/CTA";
import { isLocale, ui } from "@/lib/i18n";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  return { title: lang === "ar" ? "أعمالنا" : "Our work" };
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ar = lang === "ar";
  const filters = [{ id: "all", label: ar ? "الكل" : "All" }, ...services.map((s) => ({ id: s.slug, label: s.title[lang] }))];
  return (
    <>
      <PageHero
        eyebrow={ui.nav.work[lang]}
        title={ar ? <>أعمال نفخر بها، <span className="text-gold-gradient">ونتائج تتحدث عنا</span></> : <>Work we're proud of, <span className="text-gold-gradient">results that speak</span></>}
        body={ar ? "من التطبيقات الفائقة إلى أنظمة المجموعات القابضة والإدارة المالية الكاملة، هذه نماذج مما بنيناه مع عملائنا." : "From super-apps to group-wide ERPs and fully managed finance, here's a selection of what we've built with our clients."}
      />
      <Section className="!pt-0">
        <WorkGrid projects={projects} filters={filters} lang={lang} />
      </Section>
      <CTA lang={lang} />
    </>
  );
}
