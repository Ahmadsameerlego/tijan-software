import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import Script from "next/script";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { dir, isLocale, locales } from "@/lib/i18n";
import { brand } from "@/content/site";

const display = Alexandria({ subsets: ["arabic", "latin"], variable: "--font-alexandria", display: "swap" });
const body = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const dynamicParams = false;

// Tell browsers the site has its own light + dark themes, so Android forced-dark
// (Samsung Internet, Chrome auto-dark) does not repaint the light theme.
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    metadataBase: new URL("https://tijan.sa"),
    title: {
      default: `${brand.name[lang]} | ${brand.tagline[lang]}`,
      template: `%s | ${brand.name[lang]}`,
    },
    description: brand.description[lang],
    alternates: { languages: { ar: "/ar", en: "/en" } },
    openGraph: { siteName: brand.name[lang], locale: lang === "ar" ? "ar_SA" : "en_US", type: "website" },
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} dir={dir(lang)} className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="noise min-h-screen overflow-x-hidden">
        {/* apply saved theme before hydration (light is the default) */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("tijan-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`}
        </Script>
        <Navbar lang={lang} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
