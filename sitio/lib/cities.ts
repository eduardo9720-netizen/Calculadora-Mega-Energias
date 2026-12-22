import type { Lang } from "@/lib/meta";

// One page per city we serve. Text here is general and factual: no client names,
// no prices, no savings percentages. Add real cases by zone only with the client's OK.
export type City = {
  slug: string;
  name: string;
  es: { h1: string; desc: string; intro: string; points: [string, string][] };
  en: { h1: string; desc: string; intro: string; points: [string, string][] };
};

const SHARED_ES: [string, string][] = [
  ["Conectado a CFE (interconexión)", "Paneles que bajan tu recibo. Nosotros hacemos los trámites: medidor bidireccional, UVIE y contrato de interconexión. Sin baterías, el sistema se apaga cuando se va la red, por seguridad."],
  ["Híbrido con baterías", "Paneles, inversor híbrido y baterías de litio para que tu casa siga prendida en un apagón. Cuántas horas dura depende de la capacidad instalada y de lo que quieras mantener prendido."],
  ["Off grid (sin CFE)", "Paneles y baterías que dan toda tu energía sin conectarte a la red, para terrenos donde no llega CFE o llegar cuesta demasiado."],
];
const SHARED_EN: [string, string][] = [
  ["Grid-tied (CFE interconnection)", "Panels that lower your bill. We handle the paperwork: bidirectional meter, UVIE inspection and interconnection contract. Without batteries, a grid-tied system shuts off when the grid goes down, for safety."],
  ["Hybrid with batteries", "Panels, a hybrid inverter and lithium batteries so your home stays on during an outage. How many hours it lasts depends on installed capacity and what you want to keep running."],
  ["Off grid (no CFE)", "Panels and batteries that supply all your power without a grid connection, for lots where CFE does not reach or the extension costs too much."],
];

export const CITIES: City[] = [
  {
    slug: "san-jose-del-cabo",
    name: "San José del Cabo",
    es: {
      h1: "Paneles solares en San José del Cabo",
      desc: "Instalación de paneles solares, baterías y sistemas off grid en San José del Cabo. Equipo local, trámite con CFE incluido. Calcula tu sistema en línea.",
      intro: "Mega Energías tiene su base en San José del Cabo. Diseñamos e instalamos paneles solares, baterías de respaldo y sistemas off grid para casas, condominios y negocios, con equipos Victron, Sol-Ark, Pylontech, Solis, Hoymiles y Fronius.",
      points: SHARED_ES,
    },
    en: {
      h1: "Solar panels in San José del Cabo",
      desc: "Solar panel, battery and off grid installation in San José del Cabo. Local team, CFE paperwork included. Size your system online.",
      intro: "Mega Energías is based in San José del Cabo. We design and install solar panels, backup batteries and off grid systems for homes, condos and businesses, with Victron, Sol-Ark, Pylontech, Solis, Hoymiles and Fronius equipment.",
      points: SHARED_EN,
    },
  },
  {
    slug: "cabo-san-lucas",
    name: "Cabo San Lucas",
    es: {
      h1: "Paneles solares en Cabo San Lucas",
      desc: "Paneles solares y baterías de respaldo en Cabo San Lucas, para casas, condominios y negocios. Trámite con CFE incluido. Calcula tu sistema en línea.",
      intro: "Atendemos Cabo San Lucas desde San José del Cabo. En condominios y desarrollos, la azotea suele ser área común, así que el primer paso es revisar con la administración dónde se puede instalar. Nosotros te ayudamos con ese diseño.",
      points: SHARED_ES,
    },
    en: {
      h1: "Solar panels in Cabo San Lucas",
      desc: "Solar panels and backup batteries in Cabo San Lucas for homes, condos and businesses. CFE paperwork included. Size your system online.",
      intro: "We serve Cabo San Lucas from San José del Cabo. In condos and developments the roof is often a common area, so the first step is checking with the HOA where panels can go. We help with that design.",
      points: SHARED_EN,
    },
  },
  {
    slug: "los-barriles",
    name: "Los Barriles",
    es: {
      h1: "Paneles solares en Los Barriles",
      desc: "Paneles solares, baterías y sistemas off grid en Los Barriles, Baja California Sur. Calcula tu sistema en línea o escríbenos por WhatsApp.",
      intro: "Instalamos en Los Barriles y la Región del Cabo. Si tu terreno no tiene CFE o el servicio es inestable, un sistema off grid o híbrido con baterías puede darte energía propia todo el año.",
      points: SHARED_ES,
    },
    en: {
      h1: "Solar panels in Los Barriles",
      desc: "Solar panels, batteries and off grid systems in Los Barriles, Baja California Sur. Size your system online or message us on WhatsApp.",
      intro: "We install in Los Barriles and the East Cape. If your lot has no CFE service or the service is unreliable, an off grid or hybrid system with batteries can give you your own power year round.",
      points: SHARED_EN,
    },
  },
  {
    slug: "todos-santos",
    name: "Todos Santos",
    es: {
      h1: "Paneles solares en Todos Santos",
      desc: "Paneles solares, baterías y sistemas off grid en Todos Santos, Baja California Sur. Calcula tu sistema en línea o escríbenos por WhatsApp.",
      intro: "Instalamos en Todos Santos y alrededores, en casas y terrenos con o sin conexión a CFE. Cada proyecto se dimensiona con tu consumo real y lo que quieras respaldar.",
      points: SHARED_ES,
    },
    en: {
      h1: "Solar panels in Todos Santos",
      desc: "Solar panels, batteries and off grid systems in Todos Santos, Baja California Sur. Size your system online or message us on WhatsApp.",
      intro: "We install in Todos Santos and the surrounding area, in homes and lots with or without CFE service. Every project is sized to your real usage and what you want to back up.",
      points: SHARED_EN,
    },
  },
];

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug);

export const CITY_COPY = {
  es: {
    systems: "Qué instalamos",
    outages: "Apagones en Baja California Sur",
    outagesText: "Según un conteo publicado por Zeta Tijuana, entre el 31 de mayo y el 14 de julio de 2026 hubo 71 apagones en Baja California Sur. Con inversor híbrido y baterías, tu casa sigue prendida.",
    brands: "Equipos que usamos",
    brandsText: "Victron, Sol-Ark, Pylontech, Solis, Hoymiles y Fronius. Garantías según cada fabricante: paneles 30 años de rendimiento, baterías 10 años e inversores 5 años.",
    cta: "Calcula tu sistema",
    wa: "Escríbenos por WhatsApp",
    other: "También atendemos",
  },
  en: {
    systems: "What we install",
    outages: "Outages in Baja California Sur",
    outagesText: "According to a count published by Zeta Tijuana, Baja California Sur had 71 outages between May 31 and July 14, 2026. With a hybrid inverter and batteries, your home stays on.",
    brands: "Equipment we use",
    brandsText: "Victron, Sol-Ark, Pylontech, Solis, Hoymiles and Fronius. Warranties follow each manufacturer: panels 30-year performance, batteries 10 years and inverters 5 years.",
    cta: "Size your system",
    wa: "Message us on WhatsApp",
    other: "We also serve",
  },
} as const satisfies Record<Lang, Record<string, string>>;
