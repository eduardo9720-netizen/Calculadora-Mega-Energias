import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/meta";
import { CITIES } from "@/lib/cities";
import { ARTICLES } from "@/lib/blog/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const langs = ["es", "en"];
  const alt = (path: string) => ({ languages: { "es-MX": `${SITE_URL}/es${path}`, en: `${SITE_URL}/en${path}` } });
  return [
    ...langs.map((l) => ({ url: `${SITE_URL}/${l}`, lastModified: new Date(), alternates: alt("") })),
    ...langs.map((l) => ({ url: `${SITE_URL}/${l}/blog`, lastModified: new Date(), alternates: alt("/blog") })),
    ...CITIES.flatMap((c) =>
      langs.map((l) => ({ url: `${SITE_URL}/${l}/solar/${c.slug}`, lastModified: new Date(), alternates: alt(`/solar/${c.slug}`) })),
    ),
    ...ARTICLES.flatMap((a) =>
      langs.map((l) => ({ url: `${SITE_URL}/${l}/blog/${a.slug}`, lastModified: new Date(a.date), alternates: alt(`/blog/${a.slug}`) })),
    ),
  ];
}
