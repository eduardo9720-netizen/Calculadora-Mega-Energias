// Additional blog articles. Same shape as articles.ts. No invented prices or savings numbers.
import type { Article } from "@/lib/blog/articles";

export const NEW_ARTICLES: Article[] = [
  {
    slug: "paneles-solares-en-los-cabos-lo-que-debes-saber",
    date: "2026-12-10",
    es: {
      seoTitle: "Paneles solares en Los Cabos: lo que debes saber antes de instalar",
      desc: "Sol, calor, salitre y viento: qué pesa en un sistema de paneles solares en Los Cabos y Baja California Sur y cómo elegir bien desde el inicio.",
      card: "Sol, calor, salitre y viento: qué pesa en tu sistema.",
      short:
        "En Los Cabos sobra el sol, pero un buen sistema también se diseña para el calor, el salitre cerca del mar y el viento de las tormentas. Con el diseño correcto, tus paneles producen bien por años y tu recibo baja.",
      sections: [
        {
          h: "Por qué Los Cabos es buen lugar para paneles solares",
          blocks: [
            {
              t: "p",
              x: "La región tiene muchos días soleados al año, y eso se traduce en producción casi todos los días. Además, el consumo de aire acondicionado hace que el recibo de luz pese bastante en el gasto de una casa o un negocio, así que cada kWh que produces tú es un kWh que ya no compras.",
            },
          ],
        },
        {
          h: "Lo que hay que diseñar bien aquí",
          blocks: [
            {
              t: "ul",
              x: [
                "**Calor:** los paneles pierden un poco de eficiencia cuando se calientan. Se compensa con buena ventilación bajo el panel y con un dimensionamiento realista.",
                "**Salitre:** cerca del mar el aire corroe. Conviene estructura de aluminio, tornillería adecuada y revisiones periódicas.",
                "**Viento y tormentas:** el anclaje al techo importa tanto como el panel. Una estructura bien fijada es la diferencia entre un sistema que aguanta y uno que no.",
                "**Sombras y orientación:** una sombra pequeña puede bajar la producción de toda una cadena de paneles si el diseño no la considera.",
              ],
            },
          ],
        },
        {
          h: "Qué decidir antes de empezar",
          blocks: [
            {
              t: "ol",
              x: [
                "**Qué quieres lograr:** bajar el recibo, tener respaldo cuando se va la luz, o no depender de CFE.",
                "**Cómo es tu consumo:** casa habitada todo el año, casa de descanso o negocio. Cambia el diseño.",
                "**Si necesitas baterías:** no todos los sistemas las llevan. Se agregan cuando importa que la luz no se corte.",
                "**Quién se encarga de los trámites:** medidor y conexión con CFE. Nosotros los hacemos.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "¿Los paneles solares funcionan bien con tanto calor?",
          "Sí. Producen más con más luz y pierden un poco de eficiencia con la temperatura. Un buen diseño ya cuenta con eso desde el cálculo.",
        ],
        [
          "¿El salitre daña los paneles solares?",
          "El cristal del panel aguanta bien. Lo que sufre es la estructura y los herrajes, por eso se usan materiales para ambiente marino y se revisan cada cierto tiempo.",
        ],
        [
          "¿Necesito baterías para tener paneles solares?",
          "No. Los paneles solos bajan tu recibo. Las baterías se agregan si quieres respaldo cuando se va la luz o vivir fuera de la red.",
        ],
      ],
      next: "Si quieres saber qué sistema tiene sentido para tu casa o negocio, calcúlalo en minutos o escríbenos.",
    },
    en: {
      seoTitle: "Solar panels in Los Cabos: what to know before you install",
      desc: "Sun, heat, salt air and wind: what matters in a solar panel system in Los Cabos and Baja California Sur, and how to choose well from the start.",
      card: "Sun, heat, salt air and wind: what matters in your system.",
      short:
        "Los Cabos has plenty of sun, but a good system is also designed for heat, salt air near the ocean and storm winds. With the right design, your panels keep producing for years and your bill goes down.",
      sections: [
        {
          h: "Why Los Cabos is a good place for solar panels",
          blocks: [
            {
              t: "p",
              x: "The region has many sunny days a year, which means production almost every day. Air conditioning also makes the power bill a big part of a home or business budget, so every kWh you produce is a kWh you no longer buy.",
            },
          ],
        },
        {
          h: "What needs careful design here",
          blocks: [
            {
              t: "ul",
              x: [
                "**Heat:** panels lose a little efficiency when they warm up. Good airflow under the panel and realistic sizing make up for it.",
                "**Salt air:** near the ocean the air corrodes. Aluminum structures, the right hardware and periodic checks are worth it.",
                "**Wind and storms:** how the system is anchored to the roof matters as much as the panel. A well fastened structure is the difference between a system that holds and one that does not.",
                "**Shade and orientation:** a small shadow can cut the output of a whole string of panels if the design ignores it.",
              ],
            },
          ],
        },
        {
          h: "What to decide before you start",
          blocks: [
            {
              t: "ol",
              x: [
                "**What you want:** lower your bill, have backup when the power goes out, or stop depending on CFE.",
                "**How you use power:** a home lived in all year, a vacation home or a business. The design changes.",
                "**Whether you need batteries:** not every system has them. They are added when it matters that the lights stay on.",
                "**Who handles the paperwork:** meter and connection with CFE. We do it for you.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "Do solar panels work well in such heat?",
          "Yes. They produce more with more light and lose a little efficiency as they heat up. A good design already accounts for that in the calculation.",
        ],
        [
          "Does salt air damage solar panels?",
          "The panel glass holds up well. What suffers is the structure and hardware, so marine grade materials are used and checked from time to time.",
        ],
        [
          "Do I need batteries to have solar panels?",
          "No. Panels alone lower your bill. Batteries are added if you want backup during outages or to live off the grid.",
        ],
      ],
      next: "To see which system makes sense for your home or business, size it in minutes or message us.",
    },
  },
  {
    slug: "baterias-solares-para-tu-casa-en-los-cabos",
    date: "2026-12-10",
    es: {
      seoTitle: "Baterías solares para tu casa en Los Cabos: cómo elegir y cuánto respaldo dan",
      desc: "Qué hace una batería solar, cómo se mide en kWh y kW, qué conviene respaldar y por qué el litio es lo que se usa hoy en casas de Los Cabos.",
      card: "Cuántos kWh necesitas y qué conviene respaldar.",
      short:
        "Una batería guarda la energía de tus paneles para usarla cuando se va la luz o de noche. Se mide en kWh (cuánto guarda) y en kW (cuánto puede entregar a la vez), y cuánto dura tu respaldo depende de lo que conectes.",
      sections: [
        {
          h: "Dos números que hay que entender",
          blocks: [
            {
              t: "ul",
              x: [
                "**kWh, la capacidad:** es el tamaño del tanque. Más kWh, más horas de respaldo.",
                "**kW, la potencia:** es qué tan rápido puede entregar energía. Si conectas muchas cosas a la vez, necesitas más potencia aunque tengas mucha capacidad.",
              ],
            },
            {
              t: "p",
              x: "Cuenta simple y aproximada: una batería de 10 kWh que alimenta cargas de 1 kW sostiene unas 10 horas. Si la carga es de 2 kW, unas 5. Por eso lo primero es decidir qué vas a respaldar.",
            },
          ],
        },
        {
          h: "Qué suele respaldarse",
          blocks: [
            {
              t: "ul",
              x: [
                "**Lo esencial:** refrigerador, internet, luces, bomba de agua y contactos básicos.",
                "**Toda la casa:** incluye aire acondicionado. Requiere más baterías y más potencia en el inversor.",
              ],
            },
            {
              t: "p",
              x: "Con las baterías y los paneles juntos, el sistema puede recargarse de día y seguir funcionando de noche o durante un apagón largo.",
            },
          ],
        },
        {
          h: "Por qué litio",
          blocks: [
            {
              t: "p",
              x: "Hoy los sistemas residenciales usan sobre todo baterías de litio de química fosfato de hierro (LiFePO4). Aguantan muchos ciclos de carga y descarga, necesitan poco mantenimiento y se pueden ampliar agregando módulos. Las marcas con las que trabajamos incluyen Pylontech, Victron y Sol-Ark.",
            },
          ],
        },
      ],
      faq: [
        [
          "¿Cuántas baterías necesito para mi casa?",
          "Depende de qué quieras respaldar y por cuántas horas. Con tu consumo y la lista de equipos se calcula en minutos.",
        ],
        [
          "¿Las baterías solares sirven si no tengo paneles?",
          "Pueden guardar energía de la red, pero el sentido completo se logra con paneles que las recarguen y que bajen tu consumo de CFE.",
        ],
        [
          "¿Se pueden agregar baterías después?",
          "Normalmente sí, si el inversor y el diseño lo permiten. Conviene dejarlo previsto desde el inicio.",
        ],
      ],
      next: "Cuéntanos qué quieres que siga prendido cuando falle la luz y te decimos cuánto respaldo necesitas.",
    },
    en: {
      seoTitle: "Solar batteries for your home in Los Cabos: how to choose and how much backup you get",
      desc: "What a solar battery does, how kWh and kW differ, what is worth backing up and why lithium is what homes in Los Cabos use today.",
      card: "How many kWh you need and what to back up.",
      short:
        "A battery stores your panels' energy for when the power goes out or at night. It is measured in kWh (how much it stores) and kW (how much it can deliver at once), and how long backup lasts depends on what you connect.",
      sections: [
        {
          h: "Two numbers to understand",
          blocks: [
            {
              t: "ul",
              x: [
                "**kWh, capacity:** the size of the tank. More kWh, more hours of backup.",
                "**kW, power:** how fast it can deliver energy. If you run many things at once you need more power even with plenty of capacity.",
              ],
            },
            {
              t: "p",
              x: "Rough math: a 10 kWh battery feeding a 1 kW load lasts about 10 hours. At 2 kW, about 5. That is why the first step is deciding what to back up.",
            },
          ],
        },
        {
          h: "What people usually back up",
          blocks: [
            {
              t: "ul",
              x: [
                "**The essentials:** refrigerator, internet, lights, water pump and basic outlets.",
                "**The whole home:** includes air conditioning. It needs more batteries and a more powerful inverter.",
              ],
            },
            {
              t: "p",
              x: "With batteries and panels together, the system recharges by day and keeps running at night or through a long outage.",
            },
          ],
        },
        {
          h: "Why lithium",
          blocks: [
            {
              t: "p",
              x: "Residential systems today mostly use lithium iron phosphate (LiFePO4) batteries. They handle many charge cycles, need little maintenance and can be expanded by adding modules. The brands we work with include Pylontech, Victron and Sol-Ark.",
            },
          ],
        },
      ],
      faq: [
        [
          "How many batteries do I need for my home?",
          "It depends on what you want to back up and for how many hours. With your usage and equipment list it takes minutes to calculate.",
        ],
        [
          "Do solar batteries work without panels?",
          "They can store grid energy, but the full benefit comes with panels that recharge them and lower what you buy from CFE.",
        ],
        [
          "Can I add batteries later?",
          "Usually yes, if the inverter and design allow it. It is best to plan for it from the start.",
        ],
      ],
      next: "Tell us what you want to stay on when the power fails and we will tell you how much backup you need.",
    },
  },
  {
    slug: "paneles-solares-cero-exportacion-que-es",
    date: "2026-12-10",
    es: {
      seoTitle: "Paneles solares con cero exportación: qué son y para quién tienen sentido",
      desc: "Un sistema solar de cero exportación produce para tu consumo y no manda energía sobrante a la red. Te explicamos cómo funciona y cuándo conviene.",
      card: "Producen para tu consumo y no mandan sobrante a la red.",
      short:
        "Un sistema de cero exportación usa tus paneles para cubrir lo que consumes y está configurado para no mandar energía sobrante a la red de CFE. Baja lo que le compras sin vender nada de regreso.",
      sections: [
        {
          h: "Cómo funciona",
          blocks: [
            {
              t: "p",
              x: "El sistema mide en todo momento cuánto consume tu casa o negocio. Los paneles producen para cubrir ese consumo y, si hay más sol del que se necesita, el equipo limita la producción en lugar de exportar el sobrante. Cuando el sol no alcanza, completa la red como siempre.",
            },
          ],
        },
        {
          h: "Para quién tiene sentido",
          blocks: [
            {
              t: "ul",
              x: [
                "**Casas y negocios con consumo constante de día,** como aire acondicionado, refrigeración o equipos que trabajan en horario de sol.",
                "**Quien quiere bajar el recibo sin entrar a esquemas de venta de energía.**",
                "**Quien después quiere agregar baterías** y aprovechar el sobrante en lugar de limitarlo.",
              ],
            },
          ],
        },
        {
          h: "Qué tener en cuenta",
          blocks: [
            {
              t: "ul",
              x: [
                "Un sistema de cero exportación se dimensiona sobre tu consumo de día, porque lo que no consumes en ese momento no se aprovecha.",
                "Si tu consumo es bajo de día y alto de noche, las baterías cambian la historia: guardan el sobrante para usarlo después.",
                "Las reglas de conexión con CFE dependen de cada proyecto. Nosotros revisamos qué aplica en el tuyo.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "¿Cero exportación es lo mismo que paneles interconectados?",
          "Se conectan a la red, pero un sistema interconectado clásico puede mandar el sobrante a CFE y el de cero exportación está configurado para no hacerlo.",
        ],
        [
          "¿Qué pasa si hay un apagón con paneles de cero exportación?",
          "Sin baterías, el sistema se apaga por seguridad cuando falla la red. Si quieres luz durante un apagón necesitas baterías con respaldo.",
        ],
        [
          "¿Cuántos paneles necesito en cero exportación?",
          "Los que cubran tu consumo de horas de sol. Se calcula con tu recibo y tus horarios de uso.",
        ],
      ],
      next: "Si quieres ver si cero exportación te conviene, calcula tu sistema o escríbenos con una foto de tu recibo.",
    },
    en: {
      seoTitle: "Zero export solar panels: what they are and who they make sense for",
      desc: "A zero export solar system produces for your own usage and does not send surplus energy to the grid. How it works and when it makes sense.",
      card: "They produce for your usage and send nothing back to the grid.",
      short:
        "A zero export system uses your panels to cover what you consume and is set up so it does not send surplus energy to the CFE grid. It lowers what you buy without selling anything back.",
      sections: [
        {
          h: "How it works",
          blocks: [
            {
              t: "p",
              x: "The system constantly measures how much your home or business is using. The panels produce to cover that usage and, if there is more sun than needed, the equipment limits production instead of exporting the surplus. When the sun is not enough, the grid fills in as always.",
            },
          ],
        },
        {
          h: "Who it makes sense for",
          blocks: [
            {
              t: "ul",
              x: [
                "**Homes and businesses with steady daytime use,** such as air conditioning, refrigeration or equipment that runs during sun hours.",
                "**People who want a lower bill without entering energy selling schemes.**",
                "**People who plan to add batteries later** and use the surplus instead of limiting it.",
              ],
            },
          ],
        },
        {
          h: "What to keep in mind",
          blocks: [
            {
              t: "ul",
              x: [
                "A zero export system is sized on your daytime usage, because what you do not use at that moment is not put to work.",
                "If your usage is low by day and high at night, batteries change the picture: they store the surplus for later.",
                "Connection rules with CFE depend on each project. We check what applies to yours.",
              ],
            },
          ],
        },
      ],
      faq: [
        [
          "Is zero export the same as grid tied panels?",
          "Both connect to the grid, but a classic grid tied system may send surplus to CFE and a zero export system is set up not to.",
        ],
        [
          "What happens in an outage with zero export panels?",
          "Without batteries, the system shuts down for safety when the grid fails. If you want power during an outage you need batteries with backup.",
        ],
        [
          "How many panels do I need for zero export?",
          "Enough to cover your sun hours usage. It is calculated from your bill and your usage schedule.",
        ],
      ],
      next: "To see if zero export fits you, size your system or message us with a photo of your bill.",
    },
  },
  {
    slug: "paneles-solares-y-huracanes-en-baja-california-sur",
    date: "2026-12-10",
    es: {
      seoTitle: "Paneles solares y huracanes en Baja California Sur: qué pasa con tu sistema",
      desc: "Cómo se protege un sistema solar ante huracanes en Baja California Sur: anclaje, estructura, qué hacer antes de la tormenta y cómo volver a tener luz.",
      card: "Anclaje, estructura y qué hacer antes de la tormenta.",
      short:
        "En una zona de huracanes, lo que más importa no es el panel sino cómo está anclado. Un buen sistema se diseña con estructura y fijaciones pensadas para el viento, y con baterías puedes seguir con luz cuando la red falle.",
      sections: [
        {
          h: "Qué se cuida desde el diseño",
          blocks: [
            {
              t: "ul",
              x: [
                "**Estructura:** de aluminio y con tornillería adecuada para el ambiente marino.",
                "**Anclaje al techo:** fijado a la estructura de la construcción, no solo al acabado.",
                "**Cableado y equipos:** bien sujetos, con protección contra agua, y el inversor en un lugar resguardado.",
              ],
            },
          ],
        },
        {
          h: "Antes de que llegue la tormenta",
          blocks: [
            {
              t: "ol",
              x: [
                "Revisa que no haya piezas flojas ni cables sueltos en el techo.",
                "Quita objetos que el viento pueda lanzar contra los paneles.",
                "Si tienes baterías, procura tenerlas cargadas antes del evento.",
                "Avísanos si quieres que revisemos tu sistema antes de la temporada.",
              ],
            },
          ],
        },
        {
          h: "Después del huracán",
          blocks: [
            {
              t: "p",
              x: "Revisa a simple vista que no haya daños y no toques cables ni equipo mojados. Con baterías, tu casa puede seguir con luz aunque la red tarde en regresar. Si algo se ve dañado, nos avisas y lo revisamos. Conviene también hablar con tu aseguradora sobre cómo cubre el sistema.",
            },
          ],
        },
      ],
      faq: [
        [
          "¿Aguantan los paneles solares un huracán?",
          "Los paneles se prueban para soportar cargas de viento, pero el resultado depende sobre todo del anclaje y la estructura. Por eso la instalación importa tanto como el equipo.",
        ],
        [
          "¿Tengo luz en un apagón después del huracán?",
          "Con baterías sí, mientras haya carga y sol para recargarlas. Sin baterías, el sistema se apaga cuando falla la red.",
        ],
        [
          "¿Debo desmontar los paneles antes de un huracán?",
          "Normalmente no. Un sistema bien instalado está diseñado para quedarse. Lo importante es revisarlo antes y después.",
        ],
      ],
      next: "Si quieres que revisemos tu sistema o diseñar uno con respaldo para la temporada, escríbenos.",
    },
    en: {
      seoTitle: "Solar panels and hurricanes in Baja California Sur: what happens to your system",
      desc: "How a solar system is protected for hurricanes in Baja California Sur: anchoring, structure, what to do before a storm and how to get power back.",
      card: "Anchoring, structure and what to do before a storm.",
      short:
        "In hurricane country, what matters most is not the panel but how it is anchored. A good system is designed with structure and fasteners made for wind, and with batteries you can keep the lights on when the grid fails.",
      sections: [
        {
          h: "What is handled in the design",
          blocks: [
            {
              t: "ul",
              x: [
                "**Structure:** aluminum with hardware suited to a marine environment.",
                "**Roof anchoring:** fastened to the building structure, not only to the finish.",
                "**Wiring and equipment:** well secured and protected from water, with the inverter in a sheltered spot.",
              ],
            },
          ],
        },
        {
          h: "Before the storm arrives",
          blocks: [
            {
              t: "ol",
              x: [
                "Check for loose parts or cables on the roof.",
                "Remove objects the wind could throw at the panels.",
                "If you have batteries, try to have them charged before the event.",
                "Tell us if you want us to inspect your system before the season.",
              ],
            },
          ],
        },
        {
          h: "After the hurricane",
          blocks: [
            {
              t: "p",
              x: "Check by eye for damage and do not touch wet cables or equipment. With batteries, your home can keep power even if the grid takes a while to return. If something looks damaged, let us know and we will inspect it. It is also worth talking to your insurer about how the system is covered.",
            },
          ],
        },
      ],
      faq: [
        [
          "Do solar panels survive a hurricane?",
          "Panels are tested to withstand wind loads, but the outcome depends mostly on anchoring and structure. That is why the installation matters as much as the equipment.",
        ],
        [
          "Will I have power in an outage after the hurricane?",
          "With batteries, yes, as long as there is charge and sun to recharge them. Without batteries, the system shuts down when the grid fails.",
        ],
        [
          "Should I take panels down before a hurricane?",
          "Usually not. A well installed system is designed to stay. What matters is checking it before and after.",
        ],
      ],
      next: "If you want us to inspect your system or design one with backup for the season, message us.",
    },
  },
  {
    slug: "mantenimiento-de-paneles-solares-en-los-cabos",
    date: "2026-12-10",
    es: {
      seoTitle: "Mantenimiento de paneles solares en Los Cabos: limpieza, salitre y monitoreo",
      desc: "Cómo mantener tus paneles solares en Los Cabos: cada cuánto limpiarlos, cómo cuidar la estructura del salitre y por qué conviene monitorear.",
      card: "Limpieza, salitre y monitoreo para que sigan rindiendo.",
      short:
        "Los paneles necesitan poco mantenimiento: limpiarlos cuando se acumule polvo o salitre, revisar la estructura de vez en cuando y monitorear la producción para detectar cualquier caída a tiempo.",
      sections: [
        {
          h: "Limpieza",
          blocks: [
            {
              t: "p",
              x: "El polvo y el salitre bloquean parte de la luz y bajan la producción. La lluvia ayuda poco en una zona seca, así que conviene limpiar cuando veas suciedad acumulada.",
            },
            {
              t: "ul",
              x: [
                "Usa agua limpia y un cepillo suave o jalador de hule, sin estropajos ni químicos fuertes.",
                "Limpia temprano o al atardecer, cuando el panel no está caliente.",
                "No te subas si el techo es riesgoso. Pídenos que lo hagamos.",
              ],
            },
          ],
        },
        {
          h: "Estructura y conexiones",
          blocks: [
            {
              t: "p",
              x: "Cerca del mar, el salitre ataca herrajes y conexiones antes que al panel. Una revisión periódica de tornillería, cableado y anclajes evita problemas más grandes, sobre todo antes de la temporada de tormentas.",
            },
          ],
        },
        {
          h: "Monitoreo",
          blocks: [
            {
              t: "p",
              x: "La mejor herramienta de mantenimiento es ver cuánto produce tu sistema. Con monitoreo desde el celular notas cuando la producción baja de lo normal, por suciedad o por una falla, y se atiende antes de que te cueste dinero. Es especialmente útil en casas de descanso donde no estás todos los días.",
            },
          ],
        },
      ],
      faq: [
        [
          "¿Cada cuánto debo limpiar mis paneles solares?",
          "Cuando veas polvo o salitre acumulado o notes que la producción baja. En zonas secas y cerca del mar suele ser más seguido que en lugares con lluvia frecuente.",
        ],
        [
          "¿Los paneles solares necesitan mucho mantenimiento?",
          "No. No tienen partes móviles. Lo básico es limpieza, revisar la estructura y monitorear la producción.",
        ],
        [
          "¿Qué pasa si no los limpio?",
          "Producen menos. El sistema sigue funcionando, pero pierdes parte de lo que podría ahorrar.",
        ],
      ],
      next: "Si quieres monitoreo o una revisión de tu sistema, escríbenos y lo coordinamos.",
    },
    en: {
      seoTitle: "Solar panel maintenance in Los Cabos: cleaning, salt air and monitoring",
      desc: "How to maintain solar panels in Los Cabos: how often to clean them, how to protect the structure from salt air and why monitoring pays off.",
      card: "Cleaning, salt air and monitoring to keep them performing.",
      short:
        "Panels need little maintenance: clean them when dust or salt builds up, check the structure now and then and monitor production so you catch any drop early.",
      sections: [
        {
          h: "Cleaning",
          blocks: [
            {
              t: "p",
              x: "Dust and salt block part of the light and lower production. Rain helps little in a dry region, so clean when you see buildup.",
            },
            {
              t: "ul",
              x: [
                "Use clean water and a soft brush or rubber squeegee, no scouring pads or strong chemicals.",
                "Clean early or in the evening, when the panel is not hot.",
                "Do not climb up if the roof is risky. Ask us to do it.",
              ],
            },
          ],
        },
        {
          h: "Structure and connections",
          blocks: [
            {
              t: "p",
              x: "Near the ocean, salt attacks hardware and connections before the panel. A periodic check of fasteners, wiring and anchors prevents bigger problems, especially before storm season.",
            },
          ],
        },
        {
          h: "Monitoring",
          blocks: [
            {
              t: "p",
              x: "The best maintenance tool is seeing how much your system produces. With monitoring on your phone you notice when output drops below normal, from dirt or a fault, and it gets fixed before it costs you money. It is especially useful in vacation homes where you are not around every day.",
            },
          ],
        },
      ],
      faq: [
        [
          "How often should I clean my solar panels?",
          "When you see dust or salt buildup or notice production dropping. In dry areas near the ocean it is usually more often than where it rains frequently.",
        ],
        [
          "Do solar panels need a lot of maintenance?",
          "No. They have no moving parts. The basics are cleaning, checking the structure and monitoring production.",
        ],
        [
          "What happens if I do not clean them?",
          "They produce less. The system keeps working, but you lose part of what you could save.",
        ],
      ],
      next: "If you want monitoring or a check of your system, message us and we will arrange it.",
    },
  },
  {
    slug: "sistema-solar-para-casa-de-descanso-en-los-cabos",
    date: "2026-12-10",
    es: {
      seoTitle: "Sistema solar para casa de descanso o renta vacacional en Los Cabos",
      desc: "Cómo diseñar paneles y baterías para una casa de descanso en Los Cabos: consumo con picos, respaldo para cuando no estás y monitoreo remoto.",
      card: "Consumo con picos, respaldo y monitoreo desde donde estés.",
      short:
        "Una casa de descanso consume poco cuando está vacía y mucho cuando llegas, así que el sistema se diseña distinto: respaldo para que el refrigerador y el internet sigan, y monitoreo remoto para saber que todo funciona aunque no estés.",
      sections: [
        {
          h: "Qué cambia frente a una casa que se habita todo el año",
          blocks: [
            {
              t: "ul",
              x: [
                "**El consumo no es parejo:** hay semanas casi sin uso y otras con la casa llena y el aire a tope.",
                "**Nadie está para notar una falla:** un apagón o un equipo que falla pueden pasar días sin que te enteres.",
                "**El recibo mínimo igual se paga:** por eso el sistema se dimensiona con los datos reales del historial.",
              ],
            },
          ],
        },
        {
          h: "Lo que suele convenir",
          blocks: [
            {
              t: "ol",
              x: [
                "**Paneles dimensionados con tu historial,** no con el mes más alto.",
                "**Baterías para lo esencial:** refrigerador, internet, bomba de agua, cámaras y alarma.",
                "**Monitoreo remoto:** ves producción, nivel de baterías y alertas desde el celular.",
                "**Alguien de confianza en la zona** que atienda una visita si hace falta. Nosotros somos locales.",
              ],
            },
          ],
        },
        {
          h: "Si la rentas",
          blocks: [
            {
              t: "p",
              x: "Con huéspedes, un apagón se vuelve un problema de servicio y de reseñas. Un sistema con respaldo mantiene aire, internet y agua funcionando, y con paneles baja el costo de luz de los meses de más ocupación.",
            },
          ],
        },
      ],
      faq: [
        [
          "¿Conviene un sistema solar si mi casa está vacía parte del año?",
          "Sí, si se dimensiona bien. Con el historial de tu recibo se calcula para el uso real, y el monitoreo te dice cómo va aunque no estés.",
        ],
        [
          "¿Puedo ver mi sistema desde otro país?",
          "Sí. Los equipos con monitoreo en la nube se consultan desde el celular desde cualquier lugar con internet.",
        ],
        [
          "¿Qué respaldo necesito para una renta vacacional?",
          "Lo que no puede fallar con huéspedes: refrigerador, internet, agua, iluminación y, si se puede, aire acondicionado.",
        ],
      ],
      next: "Cuéntanos cómo usas tu casa y te armamos una propuesta con respaldo y monitoreo.",
    },
    en: {
      seoTitle: "Solar system for a vacation home or rental in Los Cabos",
      desc: "How to design panels and batteries for a vacation home in Los Cabos: uneven usage, backup while you are away and remote monitoring.",
      card: "Uneven usage, backup and monitoring from anywhere.",
      short:
        "A vacation home uses little when empty and a lot when you arrive, so the system is designed differently: backup so the refrigerator and internet stay on, and remote monitoring so you know everything works even when you are away.",
      sections: [
        {
          h: "What changes compared to a home lived in all year",
          blocks: [
            {
              t: "ul",
              x: [
                "**Usage is uneven:** some weeks almost nothing, others with a full house and the air conditioning at full blast.",
                "**Nobody is there to notice a fault:** an outage or a failing device can go unnoticed for days.",
                "**The minimum bill is still paid:** so the system is sized from your real usage history.",
              ],
            },
          ],
        },
        {
          h: "What usually makes sense",
          blocks: [
            {
              t: "ol",
              x: [
                "**Panels sized from your history,** not from the highest month.",
                "**Batteries for the essentials:** refrigerator, internet, water pump, cameras and alarm.",
                "**Remote monitoring:** see production, battery level and alerts from your phone.",
                "**Someone local** who can handle a visit if needed. We are local.",
              ],
            },
          ],
        },
        {
          h: "If you rent it out",
          blocks: [
            {
              t: "p",
              x: "With guests, an outage becomes a service and review problem. A system with backup keeps air conditioning, internet and water running, and with panels it lowers power costs in your busiest months.",
            },
          ],
        },
      ],
      faq: [
        [
          "Does solar make sense if my home is empty part of the year?",
          "Yes, if it is sized well. Your bill history lets us size it for real usage, and monitoring tells you how it is doing even when you are away.",
        ],
        [
          "Can I see my system from another country?",
          "Yes. Equipment with cloud monitoring can be checked from your phone anywhere with internet.",
        ],
        [
          "What backup do I need for a vacation rental?",
          "What cannot fail with guests: refrigerator, internet, water, lighting and, if possible, air conditioning.",
        ],
      ],
      next: "Tell us how you use your home and we will put together a proposal with backup and monitoring.",
    },
  },
];
