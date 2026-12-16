import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogFrame from "@/components/BlogFrame";
import { CITIES, CITY_COPY, getCity } from "@/lib/cities";
import { calcUrl, waUrl } from "@/lib/blog/links";
import { LANGS, SITE_URL, type Lang } from "@/lib/meta";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => CITIES.map((c) => ({ lang, city: c.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; city: string }> }): Promise<Metadata> {
  const { lang, city } = await params;
  const c = getCity(city);
  if (!c || !LANGS.includes(lang as Lang)) return {};
  const v = c[lang as Lang];
  const p = `/${lang}/solar/${city}`;
  return {
    title: `${v.h1} | Mega Energías`,
    description: v.desc,
    alternates: { canonical: p, languages: { "es-MX": `/es/solar/${city}`, en: `/en/solar/${city}`, "x-default": `/es/solar/${city}` } },
    openGraph: { title: v.h1, description: v.desc, url: p, siteName: "Mega Energías", type: "website", locale: lang === "es" ? "es_MX" : "en_US", images: ["/img/og-mega.png"] },
  };
}

export default async function CityPage({ params }: { params: Promise<{ lang: string; city: string }> }) {
  const { lang, city } = await params;
  const c = getCity(city);
  if (!c || !LANGS.includes(lang as Lang)) notFound();
  const l = lang as Lang;
  const v = c[l];
  const t = CITY_COPY[l];
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: v.h1,
    serviceType: l === "es" ? "Instalación de paneles solares y baterías" : "Solar panel and battery installation",
    areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: "Baja California Sur" } },
    provider: { "@type": "ElectricalContractor", name: "Mega Energías", url: `${SITE_URL}/${l}` },
    url: `${SITE_URL}/${l}/solar/${city}`,
  };
  return (
    <BlogFrame lang={l} path={`/solar/${city}`}>
      <div className="bl">
        <Link className="crumb" href={`/${l}`}>← Mega Energías</Link>
        <h1 className="disp">{v.h1}</h1>
        <p>{v.intro}</p>
        <h2 className="disp">{t.systems}</h2>
        {v.points.map(([h, p]) => (
          <div key={h}>
            <h3>{h}</h3>
            <p>{p}</p>
          </div>
        ))}
        <h2 className="disp">{t.outages}</h2>
        <p>{t.outagesText}</p>
        <h2 className="disp">{t.brands}</h2>
        <p>{t.brandsText}</p>
        <p>
          <a className="btn p" href={calcUrl(l, `ciudad-${city}`)}>{t.cta}</a>{" "}
          <a className="btn" href={waUrl(l, v.h1)}>{t.wa}</a>
        </p>
        <p>
          {t.other}:{" "}
          {CITIES.filter((x) => x.slug !== city).map((x, i) => (
            <span key={x.slug}>{i ? " · " : ""}<Link href={`/${l}/solar/${x.slug}`}>{x.name}</Link></span>
          ))}
        </p>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </BlogFrame>
  );
}
