import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Analytics from "@/components/Analytics";
import { LANGS, SITE_URL, meta, type Lang } from "@/lib/meta";

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const m = meta[lang as Lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { "es-MX": "/es", en: "/en", "x-default": "/es" },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: `/${lang}`,
      siteName: "Mega Energías",
      type: "website",
      locale: lang === "es" ? "es_MX" : "en_US",
      images: ["/img/og-mega.png"],
    },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  return (
    <html lang={lang === "es" ? "es-MX" : "en"}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Contrail+One&family=Nunito+Sans:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/experience.css?v=20261210d" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
