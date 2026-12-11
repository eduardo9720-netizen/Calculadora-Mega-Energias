import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogFrame from "@/components/BlogFrame";
import { ARTICLES } from "@/lib/blog/articles";
import { LANGS, type Lang } from "@/lib/meta";

const COPY = {
  es: { title: "Blog de energía solar en Los Cabos | Mega Energías", h1: "Energía solar en Los Cabos, explicada.", desc: "Guías cortas sobre costos, recibo de CFE, apagones y tipos de sistema solar en Baja California Sur." },
  en: { title: "Solar energy blog for Los Cabos | Mega Energías", h1: "Solar energy in Los Cabos, explained.", desc: "Short guides on costs, your CFE bill, outages and solar system types in Baja California Sur." },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const c = COPY[lang as Lang];
  return {
    title: c.title,
    description: c.desc,
    alternates: { canonical: `/${lang}/blog`, languages: { "es-MX": "/es/blog", en: "/en/blog", "x-default": "/es/blog" } },
    openGraph: { title: c.title, description: c.desc, url: `/${lang}/blog`, siteName: "Mega Energías", type: "website", locale: lang === "es" ? "es_MX" : "en_US", images: ["/img/og-mega.png"] },
  };
}

export default async function BlogIndex({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const c = COPY[l];
  return (
    <BlogFrame lang={l} path="/blog">
      <div className="bl">
        <Link className="crumb" href={`/${l}`}>← Mega Energías</Link>
        <h1 className="disp">{c.h1}</h1>
        <p>{c.desc}</p>
        <div className="bl-list">
          {ARTICLES.map((a) => (
            <Link key={a.slug} href={`/${l}/blog/${a.slug}`}>
              <div className="card">
                <h2 className="disp">{a[l].seoTitle}</h2>
                <p>{a[l].card}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </BlogFrame>
  );
}
