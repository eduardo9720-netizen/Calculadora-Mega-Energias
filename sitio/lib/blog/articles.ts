// Blog articles, Spanish and English. Same slug in both languages.
// **bold** inside a string renders as bold.
import type { Lang } from "@/lib/meta";
import { NEW_ARTICLES } from "@/lib/blog/articles-new";
import { EXTRA } from "@/lib/blog/articles-extra";

export type Block = { t: "p"; x: string } | { t: "ul"; x: string[] } | { t: "ol"; x: string[] };
export type Section = { h: string; blocks: Block[] };
export type Version = {
  seoTitle: string; // also the H1
  desc: string; // meta description, 155 characters at most
  short: string; // the direct answer that goes first
  sections: Section[];
  faq: [string, string][];
  next: string; // closing line before the buttons
  card: string; // short line for the blog index
};
export type Article = { slug: string; date: string; es: Version; en: Version };

export const ARTICLES: Article[] = [
  {
    slug: "como-leer-recibo-cfe-cuantos-paneles-necesitas",
    date: "2026-12-07",
    es: {
      seoTitle: "Cómo leer tu recibo de CFE y calcular cuántos paneles solares necesitas",
      desc: "Tres datos de tu recibo de CFE bastan para dimensionar un sistema solar: consumo en kWh, tarifa y periodo. Te explicamos dónde verlos.",
      card: "Tres datos de tu recibo bastan para dimensionar tu sistema.",
      short:
        "Para saber cuántos paneles necesitas, busca en tu recibo de CFE el consumo en kWh del periodo, tu tarifa y el historial de los últimos meses. Con esos tres datos se calcula la potencia del sistema.",
      sections: [
        {
          h: "Los tres datos que importan",
          blocks: [
            {
              t: "ol",
              x: [
                "**Consumo en kWh:** aparece como energía consumida del periodo. En CFE el cobro doméstico es bimestral en la mayoría de los casos.",
                "**Tarifa:** viene impresa en el recibo, por ejemplo 1F para zonas de clima cálido, o DAC. Cada tarifa tiene un límite de consumo y si lo pasas, el kWh se encarece.",
                "**Historial:** la gráfica de barras de los últimos periodos. En zonas turísticas el consumo cambia mucho entre temporada alta y baja, y el sistema se dimensiona sobre el consumo real, no sobre un solo mes.",
              ],
            },
          ],
        },
        {
          h: "¿Cómo paso de kWh a paneles?",
          blocks: [
            {
              t: "p",
              x: "Primero saca tu consumo diario: el consumo del periodo entre los días del periodo (en un recibo bimestral, unos 60 días). Un panel moderno de 550 a 650 W produce en Baja California Sur entre 2.5 y 3.5 kWh por día, según la época. Divide tu consumo diario entre esa producción y obtienes el número de paneles, que luego se ajusta por sombras, orientación y espacio en el techo.",
            },
          ],
        },
        {
          h: "¿Qué más conviene revisar?",
          blocks: [
            {
              t: "ul",
              x: [
                "**Si estás en tarifa DAC:** es donde más rápido se paga un sistema solar, porque el kWh es más caro.",
                "**Si tienes casa de descanso:** el consumo bajo con picos al llegar tú pide otro diseño, con monitoreo remoto.",
                "**Si vas a agregar aire acondicionado, alberca o auto eléctrico:** avísanos antes, porque cambia el tamaño.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "¿Cuántos paneles necesita una casa en Los Cabos?",
          "Depende de tu consumo. Una casa con aire acondicionado consume bastante más que una sin él, y con tu recibo lo calculamos.",
        ],
        ["¿Necesito el recibo completo?", "Basta una foto de la primera página y de la gráfica de consumo."],
        [
          "¿Puedo bajar a cero mi recibo?",
          "Con medidor bidireccional el recibo baja mucho, y siempre queda un cargo mínimo de CFE.",
        ],
      ],
      next: "Sube la foto de tu recibo en la calculadora de Mega y te decimos cuántos paneles necesitas.",
    },
    en: {
      seoTitle: "How to read your CFE bill and work out how many solar panels you need",
      desc: "Three numbers on your CFE bill are enough to size a solar system: usage in kWh, rate and billing period. Here is where to find them.",
      card: "Three numbers on your bill are enough to size your system.",
      short:
        "To know how many panels you need, find three things on your CFE bill: the kWh used in the period, your rate, and the history of the last few months. With those three numbers the system size can be worked out.",
      sections: [
        {
          h: "The three numbers that matter",
          blocks: [
            {
              t: "ol",
              x: [
                "**Usage in kWh:** shown as energy consumed in the period. CFE bills homes every two months in most cases.",
                "**Rate:** printed on the bill, for example 1F for hot climate zones, or DAC. Each rate has a usage limit, and if you go over it the kWh gets more expensive.",
                "**History:** the bar chart of the last periods. In tourist areas usage swings between high and low season, and the system is sized on real usage, not on a single month.",
              ],
            },
          ],
        },
        {
          h: "How do I go from kWh to panels?",
          blocks: [
            {
              t: "p",
              x: "First get your daily usage: the kWh of the period divided by the days in the period (about 60 on a two month bill). A modern 550 to 650 W panel produces between 2.5 and 3.5 kWh per day in Baja California Sur, depending on the season. Divide your daily usage by that output and you get the number of panels, which is then adjusted for shade, orientation and roof space.",
            },
          ],
        },
        {
          h: "What else is worth checking?",
          blocks: [
            {
              t: "ul",
              x: [
                "**If you are on the DAC rate:** this is where a solar system pays back fastest, because the kWh costs more.",
                "**If you have a vacation home:** low usage with peaks when you arrive calls for a different design, with remote monitoring.",
                "**If you plan to add air conditioning, a pool or an electric car:** tell us first, because it changes the size.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "How many panels does a home in Los Cabos need?",
          "It depends on your usage. A home with air conditioning uses a lot more than one without it, and with your bill we work it out.",
        ],
        ["Do I need the full bill?", "A photo of the first page and of the usage chart is enough."],
        [
          "Can I bring my bill to zero?",
          "With a bidirectional meter the bill drops a lot, and CFE always keeps a minimum charge.",
        ],
      ],
      next: "Upload a photo of your bill in the Mega calculator and we will tell you how many panels you need.",
    },
  },
  {
    slug: "cuanto-cuesta-sistema-solar-off-grid-los-cabos",
    date: "2026-12-07",
    es: {
      seoTitle: "Cuánto cuesta un sistema solar off grid en Los Cabos (guía 2026)",
      desc: "Qué define el precio de un sistema solar sin red en Baja California Sur: paneles, baterías, inversor e instalación, con un ejemplo real.",
      card: "Las cuatro piezas que definen el precio, con un ejemplo real.",
      short:
        "El precio de un sistema off grid en Los Cabos depende de cuatro piezas: los paneles, las baterías, el inversor y la instalación. Las baterías suelen ser la parte más grande del presupuesto, porque definen cuántas horas puedes vivir sin red. Cada casa es distinta, así que el precio real sale de tu consumo y de la autonomía que quieras.",
      sections: [
        {
          h: "Las cuatro piezas que definen el precio",
          blocks: [
            {
              t: "ol",
              x: [
                "**Paneles (kW):** generan la energía del día. Más consumo, más paneles.",
                "**Baterías (kWh):** guardan la energía para la noche y los días nublados. Es la decisión que más mueve el precio.",
                "**Inversor (kW):** convierte la energía y define cuántos aparatos puedes usar al mismo tiempo, por ejemplo el aire acondicionado y la bomba de agua.",
                "**Instalación y monitoreo:** estructura, cableado, protecciones y la app para ver tu sistema desde el celular.",
              ],
            },
          ],
        },
        {
          h: "Un ejemplo real",
          blocks: [
            {
              t: "p",
              x: "Una casa off grid en la zona con 9 paneles de 655 W (5.89 kW), 32.1 kWh de baterías y un inversor de 3.0 kW produce unos 10,541 kWh al año. Ese tamaño alcanza para una casa con refrigerador, internet, iluminación, bomba y aire acondicionado con horario.",
            },
          ],
        },
        {
          h: "¿Por qué cambia tanto de una casa a otra?",
          blocks: [
            {
              t: "ul",
              x: [
                "**Cuánto consumes:** el aire acondicionado puede duplicar el tamaño del sistema.",
                "**Cuánta autonomía quieres:** una noche, dos noches o una semana sin sol.",
                "**Dónde está la casa:** un terreno lejos de la red puede costar más conectar a CFE que instalar solar.",
                "**Si vas a crecer:** con baterías modulares puedes empezar con poco y agregar después.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "¿Cuánto tarda la instalación?",
          "Depende del tamaño del sistema y del terreno. Te lo decimos en la propuesta, antes de empezar.",
        ],
        [
          "¿Puedo empezar pequeño y crecer?",
          "Sí, con baterías modulares agregas capacidad cuando la necesites.",
        ],
        [
          "¿Necesito permiso de CFE si estoy off grid?",
          "Si no te conectas a la red, no hay interconexión con CFE. Si después te conectas, sí.",
        ],
        [
          "¿Cómo sé cuánto necesito?",
          "Con tu consumo de aparatos o tu recibo. En Mega lo calculamos contigo sin costo.",
        ],
      ],
      next: "Si quieres saber cuánto costaría el tuyo, usa la calculadora de Mega o escríbenos por WhatsApp. Somos de San José del Cabo y siempre estamos pendientes.",
    },
    en: {
      seoTitle: "How much does an off grid solar system cost in Los Cabos (2026 guide)",
      desc: "What sets the price of an off grid solar system in Baja California Sur: panels, batteries, inverter and installation, with a real example.",
      card: "The four parts that set the price, with a real example.",
      short:
        "The price of an off grid system in Los Cabos depends on four parts: the panels, the batteries, the inverter and the installation. Batteries are usually the biggest part of the budget, because they decide how many hours you can live without the grid. Every home is different, so the real price comes from your usage and the autonomy you want.",
      sections: [
        {
          h: "The four parts that set the price",
          blocks: [
            {
              t: "ol",
              x: [
                "**Panels (kW):** they generate the day's energy. More usage, more panels.",
                "**Batteries (kWh):** they store energy for the night and cloudy days. This is the decision that moves the price the most.",
                "**Inverter (kW):** it converts the energy and sets how many appliances you can run at once, for example the air conditioner and the water pump.",
                "**Installation and monitoring:** structure, wiring, protections and the app to see your system from your phone.",
              ],
            },
          ],
        },
        {
          h: "A real example",
          blocks: [
            {
              t: "p",
              x: "An off grid home in the area with 9 panels of 655 W (5.89 kW), 32.1 kWh of batteries and a 3.0 kW inverter produces about 10,541 kWh a year. That size covers a home with a refrigerator, internet, lighting, a pump and scheduled air conditioning.",
            },
          ],
        },
        {
          h: "Why does it change so much from one home to another?",
          blocks: [
            {
              t: "ul",
              x: [
                "**How much you use:** air conditioning can double the size of the system.",
                "**How much autonomy you want:** one night, two nights or a week without sun.",
                "**Where the home is:** a lot far from the grid can cost more to connect to CFE than to install solar.",
                "**If you plan to grow:** with modular batteries you can start small and add later.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "How long does the installation take?",
          "It depends on the size of the system and the site. We tell you in the proposal, before we start.",
        ],
        [
          "Can I start small and grow?",
          "Yes, with modular batteries you add capacity when you need it.",
        ],
        [
          "Do I need a CFE permit if I am off grid?",
          "If you do not connect to the grid there is no CFE interconnection. If you connect later, there is.",
        ],
        [
          "How do I know how much I need?",
          "From your appliance usage or your bill. At Mega we work it out with you at no cost.",
        ],
      ],
      next: "If you want to know what yours would cost, use the Mega calculator or message us on WhatsApp. We are from San José del Cabo and always close by.",
    },
  },
  {
    slug: "apagones-los-cabos-como-respaldar-tu-casa",
    date: "2026-12-07",
    es: {
      seoTitle: "Apagones en Los Cabos: cómo respaldar tu casa con paneles solares y baterías",
      desc: "Qué respaldar, cuántas horas de autonomía buscar y qué equipo evita que un apagón dañe tu refrigerador, tu clima y tu bomba de agua.",
      card: "Qué respaldar y qué equipo evita que un apagón te deje sin nada.",
      short:
        "Para no quedarte sin luz en un apagón necesitas un inversor híbrido con baterías, dimensionado a lo que realmente quieres mantener prendido. Los paneles solos no dan respaldo: sin red, un sistema interconectado se apaga por seguridad.",
      sections: [
        {
          h: "¿Qué pasa en tu casa cuando se va la luz?",
          blocks: [
            {
              t: "p",
              x: "En temporada de calor, un apagón en San José del Cabo o Cabo San Lucas no es solo incomodidad. Se detiene el clima, se descongela el refrigerador, se apaga la bomba de agua y los picos de voltaje al regresar la luz pueden dañar equipos caros. Por eso lo primero es decidir qué no puede apagarse.",
            },
          ],
        },
        {
          h: "¿Qué cargas debo definir primero?",
          blocks: [
            {
              t: "p",
              x: "Haz una lista corta: refrigerador, internet, iluminación, bomba y, si quieres, uno o dos minisplit. Cada equipo tiene un consumo en watts y un tiempo de uso. Con eso se calculan las horas de autonomía que dan las baterías. Respaldar toda la casa es posible, pero cuesta mucho más que respaldar lo esencial.",
            },
          ],
        },
        {
          h: "¿Qué equipo hace el respaldo?",
          blocks: [
            {
              t: "ul",
              x: [
                "**Inversor híbrido:** toma la energía de los paneles, carga las baterías y cambia a respaldo en fracciones de segundo cuando falla CFE.",
                "**Baterías de litio:** guardan la energía para la noche o para el apagón. Las modulares permiten crecer la capacidad después.",
                "**Paneles:** recargan las baterías durante el día, así que el respaldo no se acaba si el apagón dura varios días.",
              ],
            },
          ],
        },
        {
          h: "¿Planta de gasolina o solar con baterías?",
          blocks: [
            {
              t: "p",
              x: "Una planta cubre el apagón mientras tenga combustible, hace ruido y requiere mantenimiento y arranque. El sistema solar con baterías entra en silencio y además te baja el recibo todos los días, no solo cuando hay apagón.",
            },
          ],
        },
      ],
      faq: [
        [
          "¿Mi sistema solar actual me da luz en un apagón?",
          "Si es interconectado y no tiene baterías ni inversor híbrido, no. Se apaga cuando se va la red. Se puede agregar respaldo con un inversor híbrido y baterías, y lo revisamos contigo.",
        ],
      ],
      next: "Cuéntanos qué quieres mantener prendido y calculamos la autonomía en la calculadora o por WhatsApp.",
    },
    en: {
      seoTitle: "Power outages in Los Cabos: how to back up your home with solar panels and batteries",
      desc: "What to back up, how many hours of autonomy to aim for, and what equipment keeps an outage from damaging your fridge, AC and water pump.",
      card: "What to back up and what equipment keeps an outage from leaving you with nothing.",
      short:
        "To keep the lights on during an outage you need a hybrid inverter with batteries, sized for what you really want to keep running. Panels alone give no backup: without the grid, a grid tied system shuts down for safety.",
      sections: [
        {
          h: "What happens in your home when the power goes out?",
          blocks: [
            {
              t: "p",
              x: "In hot season, an outage in San José del Cabo or Cabo San Lucas is more than an inconvenience. The air conditioning stops, the fridge thaws, the water pump shuts off, and voltage spikes when power returns can damage expensive equipment. That is why the first step is deciding what cannot go off.",
            },
          ],
        },
        {
          h: "Which loads should I define first?",
          blocks: [
            {
              t: "p",
              x: "Make a short list: refrigerator, internet, lighting, pump and, if you want, one or two minisplit units. Each device has a draw in watts and a running time. From that we work out the hours of autonomy the batteries give. Backing up the whole home is possible, but it costs far more than backing up the essentials.",
            },
          ],
        },
        {
          h: "What equipment does the backup?",
          blocks: [
            {
              t: "ul",
              x: [
                "**Hybrid inverter:** it takes energy from the panels, charges the batteries and switches to backup in a fraction of a second when CFE fails.",
                "**Lithium batteries:** they store energy for the night or the outage. Modular ones let you grow the capacity later.",
                "**Panels:** they recharge the batteries during the day, so the backup does not run out if the outage lasts several days.",
              ],
            },
          ],
        },
        {
          h: "Gas generator or solar with batteries?",
          blocks: [
            {
              t: "p",
              x: "A generator covers the outage as long as it has fuel, it is noisy, and it needs maintenance and starting. A solar system with batteries kicks in silently and also lowers your bill every day, not only when there is an outage.",
            },
          ],
        },
      ],
      faq: [
        [
          "Does my current solar system give me power during an outage?",
          "If it is grid tied and has no batteries or hybrid inverter, no. It shuts down when the grid goes out. Backup can be added with a hybrid inverter and batteries, and we review it with you.",
        ],
      ],
      next: "Tell us what you want to keep running and we calculate the autonomy in the calculator or on WhatsApp.",
    },
  },
  {
    slug: "off-grid-hibrido-o-interconectado",
    date: "2026-12-07",
    es: {
      seoTitle: "Sistema solar off grid, híbrido o interconectado: diferencias y cuál elegir en Baja California Sur",
      desc: "Tres tipos de sistema solar explicados para casa, negocio y terreno sin red, para que elijas según tu situación.",
      card: "Tres tipos de sistema explicados, y cómo elegir en tres preguntas.",
      short:
        "Si ya tienes CFE y quieres bajar el recibo, interconectado. Si además quieres respaldo en apagones, híbrido. Si no hay red en tu terreno o no quieres depender de ella, off grid.",
      sections: [
        {
          h: "¿Qué es un sistema interconectado?",
          blocks: [
            {
              t: "p",
              x: "Los paneles producen y el excedente se manda a la red. Es el más económico porque no lleva baterías. Su límite: cuando se va la luz, se apaga. Sirve para quien tiene recibo alto y pocos apagones.",
            },
          ],
        },
        {
          h: "¿Qué es un sistema híbrido?",
          blocks: [
            {
              t: "p",
              x: "Combina paneles, inversor híbrido y baterías, y sigue conectado a CFE. Baja el recibo y mantiene encendido lo importante en un apagón. Es la opción que más encaja en casas de Los Cabos.",
            },
          ],
        },
        {
          h: "¿Qué es un sistema off grid?",
          blocks: [
            {
              t: "p",
              x: "Sin conexión a CFE. Todo sale de los paneles y las baterías, con un dimensionamiento más cuidadoso porque no hay red de respaldo. Es el camino para terrenos, ranchos y casas donde llevar la línea cuesta demasiado o tarda años. Aquí también conviene considerar un generador de apoyo para días muy nublados.",
            },
          ],
        },
        {
          h: "¿Cómo decido en tres preguntas?",
          blocks: [
            {
              t: "ul",
              x: [
                "¿Tienes red de CFE en el predio? Si no, off grid.",
                "¿Los apagones te cuestan dinero o equipos? Híbrido.",
                "¿Solo quieres bajar el recibo? Interconectado.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "¿Puedo empezar interconectado y agregar baterías después?",
          "Se puede si el inversor es compatible. Por eso conviene elegir el inversor pensando en lo que quieres a futuro.",
        ],
      ],
      next: "Manda una foto de tu recibo por WhatsApp o usa la calculadora y te decimos qué tipo encaja contigo.",
    },
    en: {
      seoTitle: "Off grid, hybrid or grid tied solar system: differences and which to choose in Baja California Sur",
      desc: "Three types of solar system explained for homes, businesses and land without grid, so you can choose based on your situation.",
      card: "Three system types explained, and how to choose in three questions.",
      short:
        "If you already have CFE and want a lower bill, grid tied. If you also want backup during outages, hybrid. If there is no grid on your land or you do not want to depend on it, off grid.",
      sections: [
        {
          h: "What is a grid tied system?",
          blocks: [
            {
              t: "p",
              x: "The panels produce and the surplus goes to the grid. It is the most economical because it has no batteries. Its limit: when the power goes out, it shuts down. It suits someone with a high bill and few outages.",
            },
          ],
        },
        {
          h: "What is a hybrid system?",
          blocks: [
            {
              t: "p",
              x: "It combines panels, a hybrid inverter and batteries, and stays connected to CFE. It lowers the bill and keeps the important things on during an outage. It is the option that fits Los Cabos homes best.",
            },
          ],
        },
        {
          h: "What is an off grid system?",
          blocks: [
            {
              t: "p",
              x: "No connection to CFE. Everything comes from the panels and the batteries, with more careful sizing because there is no grid to fall back on. It is the path for land, ranches and homes where running the line costs too much or takes years. Here it is also worth considering a backup generator for very cloudy days.",
            },
          ],
        },
        {
          h: "How do I decide in three questions?",
          blocks: [
            {
              t: "ul",
              x: [
                "Is there CFE grid at your property? If not, off grid.",
                "Do outages cost you money or equipment? Hybrid.",
                "Do you only want a lower bill? Grid tied.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "Can I start grid tied and add batteries later?",
          "You can if the inverter is compatible. That is why it pays to choose the inverter with your future plans in mind.",
        ],
      ],
      next: "Send a photo of your bill on WhatsApp or use the calculator and we will tell you which type fits you.",
    },
  },
];

for (const a of NEW_ARTICLES) {
  const x = EXTRA[a.slug];
  if (x) {
    a.es.sections = [...a.es.sections, ...x.es];
    a.en.sections = [...a.en.sections, ...x.en];
  }
}
ARTICLES.push(...NEW_ARTICLES);

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
export const version = (a: Article, lang: Lang): Version => a[lang];
