import type { Topic } from "@learn/shared";

/** Qué es un sistema */
export const queEsUnSistema: Topic = {
  id: "tgs-que-es-un-sistema",
  title: "Qué es un sistema",
  description: "Qué es un sistema: partes que se relacionan para lograr un objetivo.",
  lessons: [
    {
      id: "tgs-l1",
      title: "¿Qué es un sistema?",
      summary:
        "Un sistema son partes que se relacionan entre sí para lograr un objetivo. Ninguna parte suelta logra lo que el conjunto: la bici te lleva, el equipo de música suena.",
      cards: [
        {
          title: "Partes que se conectan",
          text: "Mirá una bici: ruedas, pedales y cadena. Sueltas no sirven; conectadas te llevan a destino. Un sistema son partes que se relacionan para lograr un objetivo.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "No es una pila",
          text: "Una pila de ladrillos no es un sistema: sus partes no se relacionan para nada. Un equipo de música sí: sus piezas se conectan y producen sonido.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "Algo que aparece",
          text: "Un auto no es solo chapa, ruedas y motor: transportar aparece cuando las piezas trabajan juntas. Ninguna pieza suelta te lleva a destino.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "En tu día",
          text: "Un semáforo, una escuela, una cocina y un equipo de fútbol son sistemas: en todos hay partes que se relacionan para lograr algo.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        }
      ],
      soundscape: "orbit",
      difficulty: 1,
      exercises: [
        {
          kind: "mc",
          id: "tgs-l1-e1",
          prompt: "¿Cuál de estos es un sistema según la definición?",
          options: [
            "Un equipo de música: piezas conectadas que suenan",
            "Una lista de compras escrita en un papel",
            "Un montón de monedas sueltas en una bolsa",
            "Una pila de ladrillos sueltos en un rincón"
          ],
          correctIndex: 0,
          explanation:
            "El equipo de música es un sistema porque sus piezas se relacionan y logran un objetivo: sonar. La lista, las monedas y los ladrillos son montones o anotaciones que no se relacionan para nada.",
          concept: "definicion-sistema",
          requires: []
        },
        {
          kind: "mc",
          id: "tgs-l1-e5",
          prompt: "En un sistema, ¿qué cumplen las relaciones entre las partes?",
          options: [
            "Guardan el orden en que se armó el sistema hace tiempo",
            "Conectan las partes para que el conjunto logre el objetivo",
            "Separan las partes para que cada una trabaje sola",
            "Indican cuántas piezas tiene el sistema en total"
          ],
          correctIndex: 1,
          explanation:
            "Las relaciones son los vínculos que hacen que las partes trabajen juntas por el objetivo. Si no hay relaciones, como en la pila de ladrillos, son partes sueltas.",
          concept: "definicion-sistema",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "tgs-l1-e6",
          prompt: "Completá la definición de sistema:",
          codeTemplate: ["Un ___ es un conjunto de ___ que se relacionan para lograr un ___."],
          blanks: [
            { options: ["Sistema", "Montón", "Listado"], correctIndex: 0 },
            { options: ["Reglas", "Partes", "Turnos"], correctIndex: 1 },
            { options: ["Premio", "Plan", "Objetivo"], correctIndex: 2 }
          ],
          explanation:
            "El sistema es el conjunto, las partes son lo que se relaciona y el objetivo es lo que se busca lograr. Poner un montón, reglas o un premio deja la definición sin sentido.",
          concept: "definicion-sistema",
          requires: []
        },
        {
          kind: "mc",
          id: "tgs-l1-e7",
          prompt: "Una cocina tiene fuego, ollas y una receta. ¿Qué la convierte en sistema?",
          options: [
            "Que cada parte funciona sin mirar a las otras",
            "Que tiene más partes que otras cocinas del barrio",
            "Que sus partes se relacionan para lograr comidas",
            "Que sus partes son muchas y están en un lugar"
          ],
          correctIndex: 2,
          explanation:
            "La cocina es sistema porque el fuego, las ollas y la receta se relacionan para cocinar. Tener muchas partes juntas no alcanza si no se conectan para algo.",
          concept: "definicion-sistema",
          requires: []
        }
      ]
    },
    {
      id: "tgs-que-es-un-sistema-2",
      title: "Reconocer un sistema",
      summary:
        "Para reconocer un sistema se hacen tres preguntas: si tiene partes, si esas partes se relacionan y si el conjunto logra algo. Un montón de cosas juntas no siempre es un sistema.",
      cards: [
        {
          title: "Parece sistema, no lo es",
          text: "Un montón de monedas sueltas no es un sistema; una máquina expendedora sí. Para reconocer un sistema buscá tres cosas: partes, relaciones y un resultado.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema", "reconocer-sistema"]
        },
        {
          title: "Las tres preguntas",
          text: "Ante cualquier conjunto, preguntate: ¿tiene partes?, ¿se relacionan?, ¿logra algo? Si las tres respuestas son sí, estás frente a un sistema.",
          visual: "parts-to-system",
          teaches: ["reconocer-sistema"]
        },
        {
          title: "Sistemas que no se ven",
          text: "El tránsito de una ciudad es un sistema: autos, semáforos y reglas se relacionan para que la gente llegue a destino. No hace falta tocarlo para reconocerlo.",
          visual: "parts-to-system",
          teaches: ["reconocer-sistema"]
        },
        {
          title: "Un caso dudoso",
          text: "Un tren y sus vías: ¿son dos sistemas o uno? Si mirás cómo el tren se relaciona con las vías para llevar pasajeros, funcionan como un solo sistema.",
          visual: "parts-to-system",
          teaches: ["reconocer-sistema"]
        }
      ],
      soundscape: "network",
      difficulty: 2,
      exercises: [
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-2-e1",
          prompt: "¿Cuál de estos conjuntos no tiene relación entre sus partes?",
          options: [
            "Los jugadores de un equipo en la cancha",
            "Los ingredientes mezclados en una masa",
            "Las piezas de un reloj armado",
            "Los papeles sueltos dentro de una caja"
          ],
          correctIndex: 3,
          explanation:
            "Los papeles sueltos no se relacionan para lograr nada: por eso no forman un sistema. El reloj, el equipo y la masa sí son conjuntos donde las partes se conectan.",
          concept: "reconocer-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-2-e2",
          prompt: "En una ciudad, ¿qué convierte al tránsito en un sistema?",
          options: [
            "Que autos, semáforos y reglas se relacionan para circular",
            "Que hay muchos autos y calles juntos en el mismo lugar",
            "Que cada semáforo funciona solo, sin ninguna regla",
            "Que las calles cambian de nombre con el paso de los años"
          ],
          correctIndex: 0,
          explanation:
            "El tránsito es sistema porque autos, semáforos y reglas se relacionan para que la gente circule. Tener muchas calles no alcanza si nada se conecta para algo.",
          concept: "reconocer-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-que-es-un-sistema-2-e3",
          prompt: "Completá las tres preguntas para reconocer un sistema:",
          codeTemplate: ["¿Tiene ___?  ¿Se ___?  ¿Logra algo?"],
          blanks: [
            { options: ["Partes", "Reglas", "Metas"], correctIndex: 0 },
            { options: ["Ignoran", "Relacionan", "Separan"], correctIndex: 1 }
          ],
          explanation:
            "Un sistema se reconoce por sus partes y por las relaciones entre ellas. Si las partes no se relacionan, es solo un montón.",
          concept: "reconocer-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "predict_output",
          id: "tgs-que-es-un-sistema-2-e4",
          prompt: "¿Cómo se llama aquello que el sistema busca lograr? Escribí una palabra.",
          code: ["Lo que el sistema busca lograr es su ___."],
          acceptedOutputs: ["objetivo", "meta", "proposito", "propósito", "finalidad"],
          explanation: "El objetivo es el resultado que el conjunto busca lograr, como llevar pasajeros o producir sonido. Confundirlo con las partes deja afuera para qué existe el sistema.",
          concept: "definicion-sistema",
          requires: ["definicion-sistema"]
        }
      ]
    },
    {
      id: "tgs-que-es-un-sistema-3",
      title: "Cómo trabajan las partes",
      summary:
        "Las partes de un sistema dependen unas de otras: lo que hace una afecta a las demás. Algunas relaciones pasan algo de una parte a otra y otras son de dependencia.",
      cards: [
        {
          title: "Lo que hace una afecta a las otras",
          text: "En una bici, si la cadena se sale, los pedales giran pero la rueda no avanza. Las partes del sistema dependen unas de otras para que el conjunto funcione.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        },
        {
          title: "Cambiá una parte y mirá el conjunto",
          text: "Si en una cocina el fuego se apaga, las ollas dejan de cocinar. Cambiar una parte o una relación cambia lo que el sistema logra.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        },
        {
          title: "Relaciones de paso y de dependencia",
          text: "Algunas relaciones pasan algo de una parte a otra: la cadena pasa el movimiento del pedal a la rueda. Otras son de dependencia: sin fuego no hay cocción.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes", "dependencia"]
        },
        {
          title: "No es solo el montón",
          text: "Dos cocinas tienen las mismas ollas y el mismo fuego, pero una funciona y la otra no: la diferencia está en cómo se conectan sus partes, no en cuántas hay.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        }
      ],
      soundscape: "machine",
      difficulty: 3,
      exercises: [
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-3-e1",
          prompt: "En una huerta se rompe la bomba de agua. ¿Qué muestra esto sobre las partes del sistema?",
          options: [
            "Que el sistema sigue igual porque tiene muchas otras partes",
            "Que las partes dependen entre sí: si una falla, el conjunto sufre",
            "Que cada parte trabaja sola y no necesita de las demás",
            "Que el objetivo del sistema cambia cuando falta una parte"
          ],
          correctIndex: 1,
          explanation:
            "Las partes de un sistema dependen entre sí, y la bomba que falta deja sin agua a la huerta. Suponer que cada parte trabaja sola ignora las relaciones que hacen funcionar el conjunto.",
          concept: "relaciones-partes",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-3-e2",
          prompt: "En una orquesta, si el violinista principal llega tarde, las cuerdas no arrancan a tiempo. ¿Qué muestra esto?",
          options: [
            "Que el objetivo de la orquesta cambia cuando falta una parte",
            "Que las partes se pueden quitar sin cambiar el resultado",
            "Que lo que hace cada parte afecta a las demás para lograr el objetivo",
            "Que cada parte del sistema trabaja por su cuenta"
          ],
          correctIndex: 2,
          explanation:
            "Las partes de un sistema se relacionan: lo que pasa con una repercute en las otras y en el resultado del conjunto. Si cada parte trabajara por su lado, el sistema no lograría su objetivo.",
          concept: "relaciones-partes",
          requires: ["definicion-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-que-es-un-sistema-3-e3",
          prompt: "Ordená los pasos para descubrir qué parte falla en un sistema:",
          steps: [
            "Elegir una situación donde el sistema no logra su objetivo",
            "Mirar qué partes y relaciones forman el sistema",
            "Ubicar cuál de esas partes o relaciones está fallando",
            "Comprobar que al arreglarla el sistema vuelve a lograr su objetivo"
          ],
          explanation:
            "Primero se parte de lo que el sistema no logra, después se miran sus partes y relaciones, y se prueba si el arreglo devuelve el objetivo. Empezar por cambiar piezas sin observar el sistema lleva a reparaciones al azar.",
          concept: "relaciones-partes",
          requires: ["definicion-sistema"]
        }
      ]
    },
    {
      id: "tgs-que-es-un-sistema-4",
      title: "Un sistema en un caso nuevo",
      summary:
        "Reconocer partes, relaciones y objetivo en situaciones nuevas confirma que entendiste la idea de sistema. Una biblioteca, una feria de verduras y una estación de tren sirven para practicarlo.",
      cards: [
        {
          title: "Mirá una farmacia",
          text: "En una farmacia, las partes son el mostrador, los remedios y quien atiende. Se relacionan cuando llega una receta, se busca el remedio y se entrega; el objetivo es que el paciente reciba su remedio.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema", "relaciones-partes"]
        },
        {
          title: "Mirá un supermercado",
          text: "En un supermercado, las góndolas, los productos y las cajas se relacionan en cada compra. El objetivo del conjunto es que cada cliente se lleve lo que necesita.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "Mirá un partido de fútbol",
          text: "En un partido, los jugadores, el árbitro y la pelota forman un sistema. Cada parte se relaciona con las otras para que se juegue el partido.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 4,
      exercises: [
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-4-e1",
          prompt: "En una farmacia, ¿cuál es el objetivo del sistema?",
          options: [
            "Que el mostrador esté siempre lleno de cajas",
            "Que los remedios se guarden sin que nadie los pida",
            "Que quien atiende ordene las recetas cada mañana",
            "Que el paciente reciba su remedio en la farmacia"
          ],
          correctIndex: 3,
          explanation:
            "Una farmacia existe para que el paciente reciba su remedio. Llenar el mostrador o guardar remedios sin entregarlos no es el objetivo del sistema.",
          concept: "definicion-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-4-e2",
          prompt: "En un partido de fútbol, ¿qué muestra que las partes dependen entre sí?",
          options: [
            "Sin árbitro que aplique las reglas, el partido no se puede jugar",
            "El arquero usa una camiseta de distinto color",
            "Cada jugador tiene un número en la camiseta",
            "El entrenador elige los once jugadores antes del partido"
          ],
          correctIndex: 0,
          explanation:
            "Los jugadores, el árbitro y las reglas se necesitan para que el partido se juegue: si falta una parte, el conjunto no logra su objetivo. El color de la camiseta o los números no describen una dependencia.",
          concept: "relaciones-partes",
          requires: ["definicion-sistema"]
        },
        {
          kind: "fill_blank",
          id: "tgs-que-es-un-sistema-4-e3",
          prompt: "Completá el análisis de un supermercado:",
          codeTemplate: [
            "Partes: góndolas, productos y cajas.",
            "Relaciones: las partes se ___ en cada compra.",
            "Objetivo: que cada cliente se ___ lo que necesita."
          ],
          blanks: [
            { options: ["Separan", "Reparten", "Conectan"], correctIndex: 2 },
            { options: ["Lleve", "Venda", "Guarde"], correctIndex: 0 }
          ],
          explanation:
            "En cada compra las partes se conectan y el objetivo es que el cliente se lleve lo que necesita. Repartir o separar las partes no explica cómo el conjunto logra su servicio.",
          concept: "relaciones-partes",
          requires: ["definicion-sistema", "relaciones-partes"]
        }
      ]
    },
    {
      id: "tgs-que-es-un-sistema-5",
      title: "Mezcla: sistemas por todos lados",
      summary:
        "Repaso de la primera parada: en cualquier situación podés buscar partes, relaciones y objetivo. Si falta una relación, las partes no alcanzan para que el sistema funcione.",
      cards: [
        {
          title: "Tres preguntas en cualquier lado",
          text: "En una juguera, un aula o una verdulería podés hacer las mismas preguntas: ¿qué partes hay?, ¿cómo se relacionan?, ¿qué logra el conjunto?",
          visual: "parts-to-system",
          teaches: ["definicion-sistema", "reconocer-sistema"]
        },
        {
          title: "Cuando falta una relación",
          text: "Un semáforo con luces pero sin cables que las conecten no guía el tránsito. Las partes están; lo que falta es la relación que las hace funcionar juntas.",
          visual: "parts-to-system",
          teaches: ["relaciones-partes"]
        },
        {
          title: "Objetivo, no lista",
          text: "Una lista repasa partes pero no dice el objetivo. Para entender un sistema, contá qué logra el conjunto y cómo sus partes se relacionan para lograrlo.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        },
        {
          title: "De dónde viene la TGS",
          text: "El biólogo austríaco Ludwig von Bertalanffy propuso la Teoría General de los Sistemas: buscar las mismas ideas (partes, relaciones y objetivo) en sistemas muy distintos, como una fábrica y una escuela.",
          visual: "parts-to-system",
          teaches: ["definicion-sistema"]
        }
      ],
      soundscape: "orbit",
      difficulty: 5,
      exercises: [
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-5-e1",
          prompt: "En un taller de bicicletas, ¿qué relación es clave para que el sistema funcione?",
          options: [
            "La vereda ancha que pasa frente al local",
            "El mecánico que recibe la bici y la pasa al arreglo",
            "Las herramientas guardadas cada una en su caja",
            "El cartel con el nombre pintado en la pared"
          ],
          correctIndex: 1,
          explanation:
            "La relación entre quien recibe la bici y quien la arregla es la que hace funcionar el taller. Las herramientas guardadas o el cartel no conectan partes para lograr el objetivo.",
          concept: "reconocer-sistema",
          requires: ["definicion-sistema", "relaciones-partes"]
        },
        {
          kind: "mc",
          id: "tgs-que-es-un-sistema-5-e2",
          prompt: "Un reloj de pared tiene agujas, engranajes y pila. ¿Cuál es el objetivo del sistema?",
          options: [
            "Girar las agujas lo más rápido posible",
            "Colgar de la pared con un clavo firme",
            "Marcar la hora correctamente durante el día",
            "Juntar agujas, engranajes y pila en una caja"
          ],
          correctIndex: 2,
          explanation:
            "El objetivo del reloj es marcar la hora correctamente. Juntar agujas, engranajes y pila sin ese resultado es solo un montón de piezas.",
          concept: "definicion-sistema",
          requires: ["definicion-sistema"]
        },
        {
          kind: "order_steps",
          id: "tgs-que-es-un-sistema-5-e3",
          prompt: "Ordená cómo analizarías un sistema que no conocés, como una verdulería:",
          steps: [
            "Mirar qué partes tiene la verdulería",
            "Ver cómo esas partes se relacionan en cada venta",
            "Preguntar qué logra el conjunto para la gente",
            "Revisar qué pasaría si falta una de esas partes"
          ],
          explanation:
            "Primero se ven las partes, después las relaciones, y el objetivo ordena lo que se observa; al final se prueba qué parte resulta indispensable. Saltar al objetivo sin mirar las partes suele dejar afuera relaciones importantes.",
          concept: "definicion-sistema",
          requires: ["definicion-sistema", "relaciones-partes"]
        },
        {
          kind: "fill_blank",
          id: "tgs-que-es-un-sistema-5-e4",
          prompt: "Completá el resumen de todo lo anterior:",
          codeTemplate: ["Un sistema son ___ que se ___ y buscan un mismo ___."],
          blanks: [
            { options: ["Montones", "Partes", "Reglas"], correctIndex: 1 },
            { options: ["Separan", "Comparan", "Relacionan"], correctIndex: 2 },
            { options: ["Objetivo", "Premio", "Turno"], correctIndex: 0 }
          ],
          explanation:
            "Un sistema son partes que se relacionan para lograr un objetivo. Si las partes se separan o no tienen un objetivo, el conjunto no forma un sistema.",
          concept: "definicion-sistema",
          requires: []
        }
      ]
    }
  ]
};
