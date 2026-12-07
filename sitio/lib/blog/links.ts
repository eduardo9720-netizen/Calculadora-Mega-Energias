import type { Lang } from "@/lib/meta";

export const CALC = "https://calculadora-mega-energias.vercel.app";
// Blog topics are about Baja California Sur, so they go to the BCS WhatsApp.
export const WA_BCS = "14357140712";

export const calcUrl = (lang: Lang, campaign: string) =>
  `${CALC}/?lang=${lang}&utm_source=blog&utm_medium=web&utm_campaign=${encodeURIComponent(campaign)}`;

export const waUrl = (lang: Lang, topic: string) => {
  const msg =
    lang === "es"
      ? `Hola, leí "${topic}" en su sitio y quiero calcular mi sistema solar.`
      : `Hi, I read "${topic}" on your site and I want to size my solar system.`;
  return `https://wa.me/${WA_BCS}?text=${encodeURIComponent(msg)}&utm_source=blog`;
};

export const T = {
  es: { blog: "Blog", home: "Mega Energías", calc: "Calcula tu sistema", wa: "Escríbenos por WhatsApp", faq: "Preguntas frecuentes", more: "Sigue leyendo", short: "Respuesta corta", all: "Todos los artículos", legal: "Aviso de privacidad" },
  en: { blog: "Blog", home: "Mega Energías", calc: "Size your system", wa: "Message us on WhatsApp", faq: "Frequently asked questions", more: "Keep reading", short: "Short answer", all: "All articles", legal: "Privacy notice" },
} as const;
