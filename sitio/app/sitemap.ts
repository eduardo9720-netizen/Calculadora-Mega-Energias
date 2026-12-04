import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/meta";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["es", "en"].map((l) => ({
    url: `${SITE_URL}/${l}`,
    lastModified: new Date(),
    alternates: { languages: { "es-MX": `${SITE_URL}/es`, en: `${SITE_URL}/en` } },
  }));
}
