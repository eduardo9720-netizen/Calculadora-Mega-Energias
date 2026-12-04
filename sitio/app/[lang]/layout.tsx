import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Poppins, Contrail_One } from "next/font/google";
import "../globals.css";
import Analytics from "@/components/Analytics";
import { copy, LANGS, SITE_URL, type Lang } from "@/lib/content";

const bodyFont = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const displayFont = Contrail_One({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const m = copy[lang as Lang].meta;
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { "es-MX": "/es", en: "/en", "x-default": "/es" },
    },
    openGraph: { title: m.title, description: m.description, url: `/${lang}`, siteName: "Mega Energías", type: "website", locale: lang === "es" ? "es_MX" : "en_US" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return (
    <html lang={lang === "es" ? "es-MX" : "en"} className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="min-h-screen font-sans text-brand-950 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
