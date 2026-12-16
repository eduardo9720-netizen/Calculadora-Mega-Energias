import fs from "node:fs";
import path from "node:path";

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];

// The public address of the site. Change it here when the domain is final.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.megaenergias.com.mx";

export const meta: Record<Lang, { title: string; description: string }> = {
  es: {
    title: "Mega Energías | Resolviendo tus necesidades de energía",
    description:
      "Soluciones de energía para tu casa o negocio. Equipo local en San José del Cabo y Torreón. Calcula tu sistema en línea.",
  },
  en: {
    title: "Mega Energías | Solving your power needs",
    description:
      "Power solutions for your home or business. Local team in San José del Cabo and Torreón. Size your system online.",
  },
};

const dir = path.join(process.cwd(), "lib", "site");
const read = (f: string) => fs.readFileSync(path.join(dir, f), "utf8");

export function getShell(lang: Lang): string {
  // The server-rendered sections go below the region-specific content that the
  // page script fills in. They carry the same text a visitor sees.
  return read("shell.html")
    .replace('<div id="out"></div>', `<div id="out"></div><div id="seo">${read(`seo-${lang}.html`)}</div>`);
}

export function getFaq(lang: Lang): [string, string][] {
  return JSON.parse(read(`faq-${lang}.json`));
}

export function jsonLd(lang: Lang) {
  const faq = getFaq(lang);
  return [
    {
      "@context": "https://schema.org",
      "@type": "ElectricalContractor",
      name: "Mega Energías",
      url: `${SITE_URL}/${lang}`,
      image: `${SITE_URL}/img/og-mega.png`,
      telephone: "+1 435 714 0712",
      email: "eduardo@megaenergias.com.mx",
      description: meta[lang].description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "San José del Cabo",
        addressRegion: "Baja California Sur",
        addressCountry: "MX",
      },
      areaServed: [
        ...["San José del Cabo", "Cabo San Lucas", "Los Barriles", "Todos Santos"].map((n) => ({ "@type": "City", name: n })),
        { "@type": "Country", name: "México" },
      ],
      knowsAbout: ["Paneles solares", "Baterías de respaldo", "Sistemas off grid", "Interconexión con CFE", "Victron", "Sol-Ark", "Pylontech", "Solis", "Hoymiles", "Fronius"],
      makesOffer: ["Instalación de paneles solares", "Baterías de respaldo", "Sistemas off grid", "Trámite de interconexión con CFE"].map((n) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: n },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}
