import { CITIES } from "@/lib/cities";
import { ARTICLES } from "@/lib/blog/articles";
import { SITE_URL } from "@/lib/meta";

// llms.txt: a short plain-text summary for AI assistants and crawlers.
export const dynamic = "force-static";

export function GET() {
  const body = `# Mega Energías

> Empresa de energía solar con base en San José del Cabo, Baja California Sur, México. Diseña e instala paneles solares, baterías de respaldo y sistemas off grid para casas y negocios. Atiende San José del Cabo, Cabo San Lucas, Los Barriles y Todos Santos; también hace proyectos en el interior del país (Torreón). Equipos: Victron, Sol-Ark, Pylontech, Solis, Hoymiles y Fronius. Hace el trámite con CFE (medidor bidireccional, UVIE, contrato de interconexión).

Contacto: WhatsApp +1 435 714 0712 · eduardo@megaenergias.com.mx
Cotización en línea: https://calculadora-mega-energias.vercel.app/

## Páginas
- [Inicio (español)](${SITE_URL}/es)
- [Home (English)](${SITE_URL}/en)
${CITIES.map((c) => `- [Paneles solares en ${c.name}](${SITE_URL}/es/solar/${c.slug})`).join("\n")}
- [Blog](${SITE_URL}/es/blog)

## Guías
${ARTICLES.map((a) => `- [${a.es.seoTitle}](${SITE_URL}/es/blog/${a.slug})`).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
