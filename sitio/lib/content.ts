export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];

export const SITE_URL = "https://www.megaenergias.com.mx";
export const WHATSAPP_NUMBER = "14357140712"; // +1 (435) 714-0712
export const CALCULATOR_URL = "https://calculadora-mega-energias.vercel.app";
// Paneles instalados (18,400 + 6,000). El dato de kWh generados se agrega
// aquí cuando Eduardo lo confirme; mientras sea null no se muestra.
export const PANELS_INSTALLED = "24,400";
export const KWH_GENERATED: string | null = null;

export function whatsappUrl(lang: Lang, source: string) {
  const text =
    lang === "es"
      ? "Hola, vi su sitio y quiero información sobre un sistema solar."
      : "Hi, I saw your website and I'd like information about a solar system.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}&utm_source=${source}`;
}

export function calculatorUrl(lang: Lang, content = "boton") {
  return `${CALCULATOR_URL}/?lang=${lang}&utm_source=sitio&utm_medium=web&utm_campaign=sitio_mega&utm_content=${content}`;
}

export const copy = {
  es: {
    meta: {
      title: "Paneles solares y baterías en Los Cabos | Mega Energías",
      description:
        "Sistemas solares en San José del Cabo y todo México. Respaldo con baterías, sistemas sin red y paneles con CFE. Calcula tu sistema en minutos.",
    },
    nav: { solutions: "Soluciones", tech: "Tecnología", projects: "Proyectos", contact: "Contacto" },
    topbar: "WhatsApp",
    hero: {
      title: "Tu luz resuelta, sin pendientes.",
      sub: "Cualquier sistema solar que necesites, hecho a tu medida y con tecnología. Tú solo te quedas tranquilo.",
      cta1: "Calcula tu sistema",
      cta2: "Escríbenos por WhatsApp",
      stats: { panels: "paneles instalados", kwh: "kWh generados", states: "estados" },
    },
    solutions: {
      title: "La solución que necesites",
      items: [
        { t: "Respaldo con baterías", d: "Se va la luz y tu casa sigue prendida.", i: "battery" },
        { t: "Sin red (off grid)", d: "Tu casa o rancho donde no llega CFE. También se puede.", i: "off" },
        { t: "Paneles con CFE", d: "Baja tu recibo y deja de preocuparte por él.", i: "grid" },
        { t: "Negocio e industria", d: "Menos gasto de luz en tu operación.", i: "biz" },
        { t: "Monitoreo y mantenimiento", d: "Vemos tu sistema contigo para que siga rindiendo.", i: "monitor" },
      ],
    },
    tech: {
      title: "Lo ves funcionar desde tu celular.",
      text: "Diseñamos tu sistema con lo que de verdad consumes, lo instalamos y lo conectamos a monitoreo en tiempo real. Los trámites con CFE los hacemos nosotros.",
      points: ["Diseño con tu consumo real", "Monitoreo en tiempo real", "Trámites con CFE incluidos", "Mantenimiento cuando lo necesites"],
    },
    calc: {
      title: "Calcula tu sistema en minutos.",
      text: "Dinos cuánto gastas de luz y te decimos qué necesitas.",
      cta: "Calcular ahora",
    },
    projects: {
      title: "Proyectos reales",
      sub: "Los Cabos primero, y luego el resto del país.",
      note: "Fotos de instalaciones por agregar.",
      cabos: "Los Cabos",
      mx: "Resto de México",
    },
    already: {
      title: "¿Ya tienes solar y tu recibo sigue alto?",
      text: "Lo podemos ampliar o agregarle baterías. Cuéntanos qué tienes.",
      cta: "Cuéntanos qué tienes",
    },
    where: {
      title: "Somos de San José del Cabo",
      text: "Pasamos a ver tu casa o tu negocio.",
      cabos: "Los Cabos",
      national: "Cobertura nacional",
      states: ["Coahuila", "Durango", "Nuevo León", "Zacatecas", "Aguascalientes", "Guanajuato", "Jalisco", "Tamaulipas", "Baja California Sur"],
      torreon: "Oficina Torreón",
    },
    contact: {
      title: "Cuéntanos qué necesitas y te contestamos por WhatsApp.",
      name: "Nombre",
      phone: "WhatsApp",
      type: "Qué necesitas",
      types: ["Respaldo con baterías", "Sin red (off grid)", "Paneles con CFE", "Negocio o industria", "Ya tengo solar", "No sé todavía"],
      send: "Enviar",
      sending: "Enviando...",
      ok: "Listo, te escribimos pronto por WhatsApp.",
      err: "No se pudo enviar. Escríbenos directo por WhatsApp.",
      required: "Nombre y WhatsApp son necesarios.",
    },
    footer: { rights: "Mega Energías", switch: "English", monitor: "Monitoreo de clientes" },
  },
  en: {
    meta: {
      title: "Solar panels and batteries in Los Cabos | Mega Energías",
      description:
        "Solar systems in San José del Cabo and across Mexico. Battery backup, off grid systems and grid tied panels. Size your system in minutes.",
    },
    nav: { solutions: "Solutions", tech: "Technology", projects: "Projects", contact: "Contact" },
    topbar: "WhatsApp",
    hero: {
      title: "Your power, handled.",
      sub: "Any solar system you need, built around you and powered by technology. You just relax.",
      cta1: "Size your system",
      cta2: "Message us on WhatsApp",
      stats: { panels: "panels installed", kwh: "kWh generated", states: "states" },
    },
    solutions: {
      title: "Whatever solution you need",
      items: [
        { t: "Battery backup", d: "The power goes out and your home stays on.", i: "battery" },
        { t: "Off grid", d: "Your home or ranch where the grid doesn't reach. It can be done.", i: "off" },
        { t: "Grid tied panels", d: "Cut your bill and stop worrying about it.", i: "grid" },
        { t: "Business and industry", d: "Less spent on power in your operation.", i: "biz" },
        { t: "Monitoring and maintenance", d: "We watch your system with you so it keeps performing.", i: "monitor" },
      ],
    },
    tech: {
      title: "Watch it work from your phone.",
      text: "We design your system around what you actually use, install it and connect it to real time monitoring. We handle the CFE paperwork.",
      points: ["Designed around your real usage", "Real time monitoring", "CFE paperwork included", "Maintenance when you need it"],
    },
    calc: {
      title: "Size your system in minutes.",
      text: "Tell us what you spend on power and we'll tell you what you need.",
      cta: "Calculate now",
    },
    projects: {
      title: "Real projects",
      sub: "Los Cabos first, then the rest of the country.",
      note: "Installation photos to be added.",
      cabos: "Los Cabos",
      mx: "Rest of Mexico",
    },
    already: {
      title: "Already have solar and your bill is still high?",
      text: "We can expand it or add batteries. Tell us what you have.",
      cta: "Tell us what you have",
    },
    where: {
      title: "We're from San José del Cabo",
      text: "We'll come see your home or your business.",
      cabos: "Los Cabos",
      national: "Nationwide coverage",
      states: ["Coahuila", "Durango", "Nuevo León", "Zacatecas", "Aguascalientes", "Guanajuato", "Jalisco", "Tamaulipas", "Baja California Sur"],
      torreon: "Torreón office",
    },
    contact: {
      title: "Tell us what you need and we'll reply on WhatsApp.",
      name: "Name",
      phone: "WhatsApp",
      type: "What do you need",
      types: ["Battery backup", "Off grid", "Grid tied panels", "Business or industry", "I already have solar", "Not sure yet"],
      send: "Send",
      sending: "Sending...",
      ok: "Done, we'll message you soon on WhatsApp.",
      err: "Couldn't send. Message us directly on WhatsApp.",
      required: "Name and WhatsApp are required.",
    },
    footer: { rights: "Mega Energías", switch: "Español", monitor: "Customer monitoring" },
  },
} as const;
