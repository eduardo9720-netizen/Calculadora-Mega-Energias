// Extra sections with sourced data, appended to the articles in articles-new.ts.
// Rule: every figure here comes from the linked source. Do not add numbers without a source.
import type { Section } from "@/lib/blog/articles";

const NHC = "https://www.nhc.noaa.gov/climo/";
const ODILE = "https://en.wikipedia.org/wiki/Hurricane_Odile";
const CABO = "https://en.wikipedia.org/wiki/Cabo_San_Lucas";
const LOSCABOS = "https://en.wikipedia.org/wiki/Los_Cabos_Municipality";
const US5000 = "https://portal.segen.co.uk/reseller/docs/US5000%20spec.pdf";
const LFP = "https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery";
const CELLEFF = "https://en.wikipedia.org/wiki/Solar_cell_efficiency";
const LG = "https://www.lg.com/us/solar/solar/files/resources/LG_Solar_Wind-Hail-Fire-Flyer_06092021.pdf";
const VESS = "https://www.victronenergy.com/media/pg/Energy_Storage_System/en/index-en.html";
const VRM = "https://www.victronenergy.com/media/pg/Cerbo_GX/en/vrm-portal.html";

export const EXTRA: Record<string, { es: Section[]; en: Section[] }> = {
  "paneles-solares-en-los-cabos-lo-que-debes-saber": {
    es: [
      {
        h: "El clima de Los Cabos en datos",
        blocks: [
          {
            t: "ul",
            x: [
              "**Sol:** el municipio de Los Cabos se describe como uno de los lugares más soleados del mundo, con un promedio de 320 días soleados al año ([Wikipedia, municipio de Los Cabos](" + LOSCABOS + ")).",
              "**Calor:** en Cabo San Lucas, el promedio de las máximas diarias va de 26.6 °C en enero a 34.7 °C en agosto, con 30.9 °C de promedio anual (normales 1991 a 2020, [Wikipedia, Cabo San Lucas](" + CABO + ")).",
              "**Lluvia:** apenas 265 mm al año en unos 14 días de lluvia, concentrados en agosto (85 mm) y septiembre (110 mm) (misma fuente). El resto del año el polvo y el salitre se quedan en los paneles.",
              "**Gente y consumo:** el municipio tenía 351,111 habitantes en el censo de 2020 y el turismo es su principal actividad económica, con más de dos millones de visitantes al año ([Wikipedia](" + LOSCABOS + ")). Más casas, hoteles y rentas significan más aire acondicionado y más recibo de luz.",
            ],
          },
        ],
      },
      {
        h: "Qué pasa con la eficiencia cuando hace calor",
        blocks: [
          {
            t: "p",
            x: "La eficiencia de una celda solar baja cuando sube su temperatura. Para el silicio, la referencia que se cita es una baja de alrededor de 0.45% por cada grado centígrado de aumento ([Wikipedia, eficiencia de celdas solares](" + CELLEFF + ")). El valor exacto de cada panel viene en su ficha técnica como coeficiente de temperatura, y es un dato que conviene pedir al comparar cotizaciones.",
          },
          {
            t: "p",
            x: "En la práctica: en una zona con máximas de 30 a 35 °C, la celda trabaja bastante más caliente que el aire. Por eso se deja espacio de ventilación bajo el panel y se calcula la producción con datos reales de la zona, no con los de laboratorio.",
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          {
            t: "ul",
            x: [
              "[Municipio de Los Cabos, Wikipedia](" + LOSCABOS + ")",
              "[Cabo San Lucas, clima, Wikipedia](" + CABO + ")",
              "[Eficiencia de celdas solares, Wikipedia](" + CELLEFF + ")",
            ],
          },
        ],
      },
    ],
    en: [
      {
        h: "Los Cabos climate in numbers",
        blocks: [
          {
            t: "ul",
            x: [
              "**Sun:** the Los Cabos municipality is described as one of the sunniest places in the world, with an average of 320 sunny days a year ([Wikipedia, Los Cabos Municipality](" + LOSCABOS + ")).",
              "**Heat:** in Cabo San Lucas, average daily highs range from 26.6 °C in January to 34.7 °C in August, with a 30.9 °C annual average (1991 to 2020 normals, [Wikipedia, Cabo San Lucas](" + CABO + ")).",
              "**Rain:** only 265 mm a year over about 14 rainy days, concentrated in August (85 mm) and September (110 mm) (same source). The rest of the year, dust and salt stay on the panels.",
              "**People and power use:** the municipality had 351,111 residents in the 2020 census and tourism is its main economic activity, with over two million visitors a year ([Wikipedia](" + LOSCABOS + ")). More homes, hotels and rentals mean more air conditioning and bigger power bills.",
            ],
          },
        ],
      },
      {
        h: "What heat does to efficiency",
        blocks: [
          {
            t: "p",
            x: "Solar cell efficiency drops as cell temperature rises. For silicon, the figure cited is a drop of about 0.45% for each degree Celsius of increase ([Wikipedia, solar cell efficiency](" + CELLEFF + ")). Each panel's exact value is in its datasheet as the temperature coefficient, and it is worth asking for when you compare quotes.",
          },
          {
            t: "p",
            x: "In practice: where highs run 30 to 35 °C, the cell runs well above air temperature. That is why panels are mounted with ventilation space below and output is estimated with real local data, not lab numbers.",
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          {
            t: "ul",
            x: [
              "[Los Cabos Municipality, Wikipedia](" + LOSCABOS + ")",
              "[Cabo San Lucas, climate, Wikipedia](" + CABO + ")",
              "[Solar cell efficiency, Wikipedia](" + CELLEFF + ")",
            ],
          },
        ],
      },
    ],
  },

  "baterias-solares-para-tu-casa-en-los-cabos": {
    es: [
      {
        h: "Un módulo real, con números de su ficha técnica",
        blocks: [
          {
            t: "p",
            x: "Como ejemplo tomamos el Pylontech US5000, una batería de litio de 48 V que usamos en proyectos. Su ficha técnica indica ([Pylontech, hoja de especificaciones](" + US5000 + ")):",
          },
          {
            t: "ul",
            x: [
              "**Capacidad nominal:** 4,800 Wh (4.8 kWh), con 4,560 Wh de energía utilizable y 95% de profundidad de descarga.",
              "**Ciclos:** más de 6,000 a 25 °C.",
              "**Corriente máxima de carga y descarga:** 100 A (50 A recomendados).",
              "**Temperatura de operación:** carga de 0 a 55 °C y descarga de -10 a 55 °C.",
              "**Ampliable:** se pueden conectar hasta 16 módulos en paralelo en un mismo grupo.",
            ],
          },
          {
            t: "p",
            x: "Con esos números, cuatro módulos suman 19.2 kWh nominales, un tamaño típico para respaldar lo esencial de una casa y parte del aire acondicionado por la noche.",
          },
        ],
      },
      {
        h: "Por qué el litio fosfato de hierro (LiFePO4)",
        blocks: [
          {
            t: "ul",
            x: [
              "**Más ciclos de vida:** la química LFP maneja entre 2,500 y más de 9,000 ciclos según las condiciones, contra unos 1,000 a 2,300 de las químicas NMC ([Wikipedia, batería de litio fosfato de hierro](" + LFP + ")).",
              "**Más estable térmicamente:** su descomposición ocurre a temperaturas más altas que la de otras químicas de litio, y se considera incombustible en condiciones normales (misma fuente).",
              "**Es el estándar en almacenamiento fijo:** según esa fuente, LFP tuvo cerca de 85% del mercado de almacenamiento estacionario en 2025, y su menor densidad de energía importa poco cuando la batería no se mueve.",
            ],
          },
        ],
      },
      {
        h: "Ejemplo de cálculo de respaldo",
        blocks: [
          {
            t: "p",
            x: "Supón que quieres respaldar refrigerador, internet, luces y bomba de agua, y que juntos consumen en promedio 0.5 kW. Con 4.56 kWh utilizables de un módulo US5000, el respaldo dura aproximadamente 9 horas (4.56 entre 0.5). Con cuatro módulos, unas 36 horas, y con paneles que recargan de día, el sistema puede seguir durante un apagón largo. Es una cuenta de referencia: el dato real sale de la lista de tus equipos.",
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          {
            t: "ul",
            x: [
              "[Pylontech US5000, hoja de especificaciones](" + US5000 + ")",
              "[Batería de litio fosfato de hierro, Wikipedia](" + LFP + ")",
            ],
          },
        ],
      },
    ],
    en: [
      {
        h: "A real module, with datasheet numbers",
        blocks: [
          {
            t: "p",
            x: "As an example, take the Pylontech US5000, a 48 V lithium battery we use in projects. Its datasheet states ([Pylontech, specifications sheet](" + US5000 + ")):",
          },
          {
            t: "ul",
            x: [
              "**Nominal capacity:** 4,800 Wh (4.8 kWh), with 4,560 Wh usable energy and 95% depth of discharge.",
              "**Cycle life:** more than 6,000 at 25 °C.",
              "**Maximum charge and discharge current:** 100 A (50 A recommended).",
              "**Operating temperature:** charge 0 to 55 °C and discharge -10 to 55 °C.",
              "**Expandable:** up to 16 modules can be paralleled in one battery group.",
            ],
          },
          {
            t: "p",
            x: "With those numbers, four modules add up to 19.2 kWh nominal, a typical size to back up the essentials of a home and part of the air conditioning overnight.",
          },
        ],
      },
      {
        h: "Why lithium iron phosphate (LiFePO4)",
        blocks: [
          {
            t: "ul",
            x: [
              "**More cycle life:** LFP chemistry handles between 2,500 and over 9,000 cycles depending on conditions, versus about 1,000 to 2,300 for NMC chemistries ([Wikipedia, lithium iron phosphate battery](" + LFP + ")).",
              "**More thermally stable:** it decomposes at higher temperatures than other lithium chemistries and is considered incombustible under normal conditions (same source).",
              "**The standard in stationary storage:** per that source, LFP held about 85% of the stationary storage market in 2025, and its lower energy density matters little when the battery does not move.",
            ],
          },
        ],
      },
      {
        h: "Example backup calculation",
        blocks: [
          {
            t: "p",
            x: "Say you want to back up a refrigerator, internet, lights and a water pump, which together average 0.5 kW. With the 4.56 kWh usable from one US5000 module, backup lasts about 9 hours (4.56 divided by 0.5). With four modules, about 36 hours, and with panels recharging by day the system can keep going through a long outage. It is a reference calculation: the real figure comes from your equipment list.",
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          {
            t: "ul",
            x: [
              "[Pylontech US5000, specifications sheet](" + US5000 + ")",
              "[Lithium iron phosphate battery, Wikipedia](" + LFP + ")",
            ],
          },
        ],
      },
    ],
  },

  "paneles-solares-cero-exportacion-que-es": {
    es: [
      {
        h: "Cómo se configura en la práctica",
        blocks: [
          {
            t: "p",
            x: "Los equipos para esto existen y están documentados. El manual del sistema de almacenamiento de Victron, por ejemplo, incluye una sección de entrada a red (feed-in) y otra titulada \"Zero and limited feed-in with PV inverters\", con configuraciones para inversores como Fronius y otros ([manual Victron ESS](" + VESS + ")). En términos simples, el equipo mide lo que entra y sale de la red y regula la producción para que el flujo hacia CFE sea cero.",
          },
        ],
      },
      {
        h: "Una guía rápida para decidir",
        blocks: [
          {
            t: "ul",
            x: [
              "**Consumo fuerte de día y sin planes de baterías:** cero exportación suele ser suficiente.",
              "**Consumo fuerte de noche:** conviene sumar baterías para aprovechar lo que producen los paneles al mediodía.",
              "**Quieres respaldo en apagones:** necesitas inversor con función de respaldo y baterías, no solo paneles.",
              "**Quieres tener la opción de vender sobrante:** hay que revisar el esquema de conexión que aplique con CFE en tu proyecto antes de diseñar.",
            ],
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          { t: "ul", x: ["[Manual del sistema de almacenamiento (ESS), Victron Energy](" + VESS + ")"] },
        ],
      },
    ],
    en: [
      {
        h: "How it is set up in practice",
        blocks: [
          {
            t: "p",
            x: "The equipment for this exists and is documented. Victron's energy storage system manual, for example, has a grid feed-in section and another titled \"Zero and limited feed-in with PV inverters\", with setups for inverters such as Fronius and others ([Victron ESS manual](" + VESS + ")). In simple terms, the equipment measures what flows to and from the grid and regulates production so the flow to CFE is zero.",
          },
        ],
      },
      {
        h: "A quick guide to decide",
        blocks: [
          {
            t: "ul",
            x: [
              "**Heavy daytime use and no battery plans:** zero export is usually enough.",
              "**Heavy night use:** add batteries to put the midday production to work.",
              "**You want backup in outages:** you need an inverter with backup function and batteries, not just panels.",
              "**You want the option to sell surplus:** check which connection scheme applies with CFE for your project before designing.",
            ],
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          { t: "ul", x: ["[Energy storage system (ESS) manual, Victron Energy](" + VESS + ")"] },
        ],
      },
    ],
  },

  "paneles-solares-y-huracanes-en-baja-california-sur": {
    es: [
      {
        h: "La temporada de huracanes, en datos",
        blocks: [
          {
            t: "ul",
            x: [
              "**Fechas:** la temporada de huracanes del Pacífico oriental va del 15 de mayo al 30 de noviembre ([Centro Nacional de Huracanes de EE. UU., NOAA](" + NHC + ")).",
              "**Promedio de una temporada (1991 a 2020):** unas 15 tormentas con nombre, 8 huracanes y 4 huracanes mayores, de categoría 3 o más (misma fuente).",
              "**Cuándo se activa más:** la actividad llega a su punto más alto a finales de agosto y la mayoría de las tormentas se forman entre finales de junio y principios de octubre (misma fuente).",
            ],
          },
        ],
      },
      {
        h: "Un caso real: Odile, 2014",
        blocks: [
          {
            t: "p",
            x: "El huracán Odile tocó tierra cerca de Cabo San Lucas el 15 de septiembre de 2014 como categoría 3, con vientos de 205 km/h. Por lo menos 239,000 personas se quedaron sin luz en Baja California Sur, cerca del 92% de la población del estado. La energía regresó al 95% de los usuarios de la península en nueve días y se completó a principios de octubre ([Wikipedia, huracán Odile](" + ODILE + ")).",
          },
          {
            t: "p",
            x: "Moraleja práctica: la red puede tardar días en regresar tras un huracán fuerte. Un sistema con baterías y paneles puede mantener refrigerador, comunicación y agua mientras tanto.",
          },
        ],
      },
      {
        h: "Qué dicen las pruebas de los paneles",
        blocks: [
          {
            t: "p",
            x: "Los paneles se prueban con cargas mecánicas que simulan viento, nieve y hielo, bajo la norma IEC 61215. Como ejemplo de ficha de un fabricante, LG indica que sus paneles están probados y aprobados para 5,400 Pa en la cara frontal y 4,000 Pa en la trasera ([LG Solar, hoja de pruebas de viento, granizo y fuego](" + LG + ")). Es un dato de un fabricante en particular: el valor de cada modelo viene en su ficha, y aun así el resultado final depende de cómo esté anclado el sistema.",
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          {
            t: "ul",
            x: [
              "[Climatología del Pacífico oriental, Centro Nacional de Huracanes (NOAA)](" + NHC + ")",
              "[Huracán Odile, Wikipedia](" + ODILE + ")",
              "[LG Solar, hoja de pruebas de viento, granizo y fuego](" + LG + ")",
            ],
          },
        ],
      },
    ],
    en: [
      {
        h: "Hurricane season in numbers",
        blocks: [
          {
            t: "ul",
            x: [
              "**Dates:** the eastern Pacific hurricane season runs from May 15 to November 30 ([US National Hurricane Center, NOAA](" + NHC + ")).",
              "**Season average (1991 to 2020):** about 15 named storms, 8 hurricanes and 4 major hurricanes, category 3 or higher (same source).",
              "**When it peaks:** activity peaks in late August and most storms form between late June and early October (same source).",
            ],
          },
        ],
      },
      {
        h: "A real case: Odile, 2014",
        blocks: [
          {
            t: "p",
            x: "Hurricane Odile made landfall near Cabo San Lucas on September 15, 2014 as a category 3, with 205 km/h (125 mph) winds. At least 239,000 people lost power in Baja California Sur, about 92% of the state's population. Power returned to 95% of customers on the peninsula within nine days and was completed by early October ([Wikipedia, Hurricane Odile](" + ODILE + ")).",
          },
          {
            t: "p",
            x: "Practical takeaway: the grid can take days to return after a strong hurricane. A system with batteries and panels can keep the refrigerator, communications and water running in the meantime.",
          },
        ],
      },
      {
        h: "What panel testing says",
        blocks: [
          {
            t: "p",
            x: "Panels are tested with mechanical loads that simulate wind, snow and ice, under the IEC 61215 standard. As an example of a manufacturer datasheet, LG states its panels are tested and approved for 5,400 Pa on the front and 4,000 Pa on the rear ([LG Solar, wind, hail and fire sheet](" + LG + ")). That is one manufacturer's figure: each model's value is in its datasheet, and the end result still depends on how the system is anchored.",
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          {
            t: "ul",
            x: [
              "[Eastern Pacific climatology, National Hurricane Center (NOAA)](" + NHC + ")",
              "[Hurricane Odile, Wikipedia](" + ODILE + ")",
              "[LG Solar, wind, hail and fire sheet](" + LG + ")",
            ],
          },
        ],
      },
    ],
  },

  "mantenimiento-de-paneles-solares-en-los-cabos": {
    es: [
      {
        h: "Por qué aquí se ensucian más",
        blocks: [
          {
            t: "p",
            x: "Cabo San Lucas recibe apenas unos 265 mm de lluvia al año en cerca de 14 días, y la mayor parte cae en agosto y septiembre ([Wikipedia, Cabo San Lucas](" + CABO + ")). El resto del año no hay lluvia que lave los paneles, así que el polvo y el salitre se acumulan. Es un buen argumento para limpiar con regularidad y para revisar la producción.",
          },
        ],
      },
      {
        h: "Cómo detectar a tiempo una caída de producción",
        blocks: [
          {
            t: "ul",
            x: [
              "Compara la producción de días soleados parecidos: una baja sostenida sin cambio de clima apunta a suciedad o falla.",
              "Revisa alertas del equipo si tu inversor las manda a una plataforma de monitoreo. Victron, por ejemplo, tiene el portal VRM para ver los datos del sistema de forma remota ([manual Victron, portal VRM](" + VRM + ")).",
              "Fíjate en cambios después de tormentas o vientos fuertes, por si se movió algo.",
            ],
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          {
            t: "ul",
            x: [
              "[Cabo San Lucas, clima, Wikipedia](" + CABO + ")",
              "[Portal VRM, manual Victron Cerbo GX](" + VRM + ")",
            ],
          },
        ],
      },
    ],
    en: [
      {
        h: "Why panels get dirtier here",
        blocks: [
          {
            t: "p",
            x: "Cabo San Lucas gets only about 265 mm of rain a year over about 14 days, most of it in August and September ([Wikipedia, Cabo San Lucas](" + CABO + ")). The rest of the year no rain washes the panels, so dust and salt build up. That is a good reason to clean regularly and to watch production.",
          },
        ],
      },
      {
        h: "How to catch a drop in production early",
        blocks: [
          {
            t: "ul",
            x: [
              "Compare output on similar sunny days: a sustained drop with no change in weather points to dirt or a fault.",
              "Check alerts if your inverter reports to a monitoring platform. Victron, for example, has the VRM portal to view system data remotely ([Victron manual, VRM portal](" + VRM + ")).",
              "Watch for changes after storms or strong winds, in case something moved.",
            ],
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          {
            t: "ul",
            x: [
              "[Cabo San Lucas, climate, Wikipedia](" + CABO + ")",
              "[VRM portal, Victron Cerbo GX manual](" + VRM + ")",
            ],
          },
        ],
      },
    ],
  },

  "sistema-solar-para-casa-de-descanso-en-los-cabos": {
    es: [
      {
        h: "El contexto: mucho turismo y casas de visita",
        blocks: [
          {
            t: "p",
            x: "El turismo es la principal actividad económica de Los Cabos, con más de dos millones de visitantes al año, más de un millón de ellos de Estados Unidos ([Wikipedia, municipio de Los Cabos](" + LOSCABOS + ")). Eso explica por qué hay tantas casas de descanso y rentas, y por qué el monitoreo remoto se vuelve una necesidad y no un lujo.",
          },
        ],
      },
      {
        h: "Monitoreo remoto: qué existe",
        blocks: [
          {
            t: "p",
            x: "Los inversores y controladores actuales se conectan a plataformas de monitoreo por internet. En la marca Victron, por ejemplo, el portal VRM permite ver los datos del sistema y acceder a él de forma remota ([manual Victron Cerbo GX](" + VRM + ")). Con eso puedes revisar desde tu teléfono si el sistema produce y cómo están las baterías, aunque estés en otro país.",
          },
        ],
      },
      {
        h: "Temporada de huracanes y casa sola",
        blocks: [
          {
            t: "p",
            x: "La temporada de huracanes del Pacífico oriental va del 15 de mayo al 30 de noviembre ([NOAA, Centro Nacional de Huracanes](" + NHC + ")). Si dejas la casa sola en esos meses, conviene tener baterías cargadas para el refrigerador y las cámaras, y que alguien local revise el sistema antes y después de cualquier tormenta fuerte.",
          },
        ],
      },
      {
        h: "Fuentes",
        blocks: [
          {
            t: "ul",
            x: [
              "[Municipio de Los Cabos, Wikipedia](" + LOSCABOS + ")",
              "[Portal VRM, manual Victron Cerbo GX](" + VRM + ")",
              "[Climatología del Pacífico oriental, NOAA](" + NHC + ")",
            ],
          },
        ],
      },
    ],
    en: [
      {
        h: "The context: lots of tourism and second homes",
        blocks: [
          {
            t: "p",
            x: "Tourism is Los Cabos' main economic activity, with over two million visitors a year, more than one million of them from the United States ([Wikipedia, Los Cabos Municipality](" + LOSCABOS + ")). That explains why there are so many vacation homes and rentals, and why remote monitoring is a need and not a luxury.",
          },
        ],
      },
      {
        h: "Remote monitoring: what exists",
        blocks: [
          {
            t: "p",
            x: "Current inverters and controllers connect to monitoring platforms over the internet. With Victron, for example, the VRM portal lets you view system data and access it remotely ([Victron Cerbo GX manual](" + VRM + ")). That lets you check from your phone whether the system is producing and how the batteries are, even from another country.",
          },
        ],
      },
      {
        h: "Hurricane season and an empty house",
        blocks: [
          {
            t: "p",
            x: "The eastern Pacific hurricane season runs from May 15 to November 30 ([NOAA, National Hurricane Center](" + NHC + ")). If you leave the house empty in those months, it helps to have charged batteries for the refrigerator and cameras, and for someone local to check the system before and after any strong storm.",
          },
        ],
      },
      {
        h: "Sources",
        blocks: [
          {
            t: "ul",
            x: [
              "[Los Cabos Municipality, Wikipedia](" + LOSCABOS + ")",
              "[VRM portal, Victron Cerbo GX manual](" + VRM + ")",
              "[Eastern Pacific climatology, NOAA](" + NHC + ")",
            ],
          },
        ],
      },
    ],
  },
};
