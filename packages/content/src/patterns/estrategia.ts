import type { Topic } from "@learn/shared";

/** Estrategia */
export const patEstrategia: Topic = {
  id: "pat-estrategia",
  title: "Estrategia",
  description: "Cambiar la forma de hacer algo sin tocar a quien lo hace.",
  lessons: [
    {
      id: "pat-estrategia-1",
      title: "Distintas formas de lo mismo",
      summary: "Una estrategia es una forma de hacer una tarea, guardada en su propia clase.",
      cards: [
        {
          title: "Cómo llegar",
          text: "El mapa siempre hace lo mismo: te lleva. Lo que cambia es cómo: auto, bici, a pie. Cada forma es una estrategia. En inglés, Strategy.",
          visual: "strategy-swap",
          teaches: ["estrategia"]
        },
        {
          title: "Las piezas",
          text: "Quien usa, que es el mapa. Lo que todas saben hacer, que es calcular el tiempo. Y una clase por cada forma.",
          teaches: ["estrategia"]
        },
        {
          title: "Cuándo aparece",
          text: "Cuando decís \"depende\": el precio depende del cliente, el envío depende de la zona. Cada \"depende\" puede ser una estrategia.",
          teaches: ["estrategia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 361,
      exercises: [
        {
          kind: "mc",
          id: "pat-estrategia-1-e1",
          prompt: "Una tienda cobra distinto a socios, jubilados y público. ¿Qué sería cada estrategia?",
          options: [
            "Un cliente que entra a la tienda",
            "Una forma de calcular el precio",
            "Un producto de la lista",
            "Una caja donde se paga"
          ],
          correctIndex: 1,
          explanation: "La tarea es una sola y hay tres formas de hacerla. El error típico es buscar la estrategia en las personas y no en el cálculo.",
          concept: "estrategia",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-estrategia-1-e2",
          prompt: "¿Qué tienen que tener en común todas las estrategias de una misma tarea?",
          options: [
            "El resultado que devuelven",
            "La cantidad de líneas",
            "La persona que las escribió",
            "La acción con la que se las llama"
          ],
          correctIndex: 3,
          explanation: "Así se puede poner una u otra en el mismo hueco. El error típico es darle a cada una un nombre de acción distinto.",
          concept: "estrategia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-estrategia-1-e3",
          prompt: "Completá qué señala la segunda frase:",
          codeTemplate: [
            "\"Todos pagan 100\": un solo cálculo",
            "\"El costo depende de la zona\": ___"
          ],
          blanks: [
            {
              options: [
                "un cálculo por paquete",
                "un solo cálculo",
                "una estrategia por zona"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Un \"depende\" avisa que hay varias formas. El error típico es resolverlo con un SI que crece con cada zona.",
          concept: "estrategia",
          requires: []
        }
      ]
    },
    {
      id: "pat-estrategia-2",
      title: "En código",
      summary: "El objeto tiene una pieza y le pide el trabajo a ella.",
      cards: [
        {
          title: "Un hueco para la pieza",
          text: "El mapa no calcula: le pide a lo que tenga puesto en el hueco. No sabe cuál es, solo que sabe responder.",
          visual: "strategy-swap",
          teaches: ["estrategia-codigo"]
        },
        {
          title: "Dos estrategias",
          text: "Carrito recibe la estrategia y la usa. Para otro descuento se escribe otra clase, y Carrito queda igual.",
          code: [
            "CLASE SinDescuento",
            "  ACCION aplicar(p)",
            "    RETORNAR p",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Mitad",
            "  ACCION aplicar(p)",
            "    RETORNAR p / 2",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Carrito",
            "  regla",
            "  CONSTRUIR(r)",
            "    regla <- r",
            "  FIN CONSTRUIR",
            "  ACCION total(p)",
            "    RETORNAR regla.aplicar(p)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Carrito(NUEVO Mitad())",
            "  ESCRIBIR c.total(80)",
            "FIN"
          ],
          output: ["40"],
          teaches: ["estrategia-codigo"]
        },
        {
          title: "¿No es lo de los contratos?",
          text: "Sí: contratos, composición y polimorfismo juntos. Un patrón no trae piezas nuevas; las acomoda para un problema.",
          teaches: ["estrategia-codigo"]
        }
      ],
      soundscape: "machine",
      difficulty: 362,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-estrategia-2-e1",
          prompt: "El saludo depende de la estrategia que recibió. ¿Qué muestra?",
          code: [
            "CLASE Formal",
            "  ACCION decir(n)",
            "    RETORNAR \"Buenos días, \" + n",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Amigo",
            "  ACCION decir(n)",
            "    RETORNAR \"¡Hola, \" + n + \"!\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Robot",
            "  modo",
            "  CONSTRUIR(m)",
            "    modo <- m",
            "  FIN CONSTRUIR",
            "  ACCION saludar(n)",
            "    RETORNAR modo.decir(n)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO Robot(NUEVO Amigo())",
            "  ESCRIBIR r.saludar(\"Sol\")",
            "FIN"
          ],
          acceptedOutputs: ["¡Hola, Sol!"],
          explanation: "Usa la pieza que le dieron, Amigo. El error típico es elegir Formal porque está escrita primero.",
          concept: "estrategia-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-estrategia-2-e2",
          prompt: "Completá para que Mapa le pida el tiempo a su estrategia:",
          codeTemplate: [
            "CLASE EnBici",
            "  ACCION minutos(km)",
            "    RETORNAR km * 4",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Mapa",
            "  forma",
            "  CONSTRUIR(f)",
            "    forma <- f",
            "  FIN CONSTRUIR",
            "  ACCION tiempo(km)",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Mapa(NUEVO EnBici())",
            "  ESCRIBIR m.tiempo(5)",
            "FIN"
          ],
          blanks: [
            {
              options: ["km * 5", "forma.minutos(km)", "forma"],
              correctIndex: 1
            }
          ],
          explanation: "Mapa no calcula: le pide a la pieza. El error típico es escribir la cuenta en Mapa y dejar la estrategia de adorno.",
          concept: "estrategia-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-estrategia-2-e3",
          prompt: "Un mapa le pide minutos(km) a su estrategia, que hoy es la clase EnBici. Hay que agregar \"a caballo\". ¿Qué se escribe?",
          options: [
            "Una clase nueva con la acción minutos",
            "Un SI más dentro del mapa",
            "Otro mapa solo para caballos",
            "Un cambio en la clase EnBici"
          ],
          correctIndex: 0,
          explanation: "El mapa ya sabe pedir minutos. El error típico es volver a abrir el mapa por cada forma nueva.",
          concept: "estrategia-codigo",
          requires: ["condicion-si"]
        }
      ]
    },
    {
      id: "pat-estrategia-3",
      title: "Adiós a la escalera de SI",
      summary: "Una estrategia por caso reemplaza un SI que no para de crecer.",
      cards: [
        {
          title: "La escalera",
          text: "Si es socio... si es jubilado... si es estudiante... Cada caso nuevo agrega un escalón, y todos viven en la misma acción.",
          visual: "condition-branch",
          teaches: ["estrategia-sin-si"]
        },
        {
          title: "De casos a piezas",
          text: "Cada escalón pasa a ser una clase. La elección se hace una sola vez, por ejemplo con un mapa de piezas.",
          code: [
            "CLASE Socio",
            "  ACCION precio(p)",
            "    RETORNAR p - 20",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Publico",
            "  ACCION precio(p)",
            "    RETORNAR p",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  reglas <- MAPA()",
            "  PONER(reglas, \"socio\", NUEVO Socio())",
            "  PONER(reglas, \"público\", NUEVO Publico())",
            "  r <- OBTENER(reglas, \"socio\")",
            "  ESCRIBIR r.precio(100)",
            "FIN"
          ],
          output: ["80"],
          teaches: ["estrategia-sin-si"]
        },
        {
          title: "No siempre",
          text: "Dos casos que no van a cambiar se leen mejor con un SI. La escalera molesta cuando crece o cuando está repetida.",
          teaches: ["estrategia-sin-si"]
        }
      ],
      soundscape: "engine",
      difficulty: 363,
      exercises: [
        {
          kind: "mc",
          id: "pat-estrategia-3-e1",
          prompt: "¿Cuándo conviene dejar un SI en vez de usar estrategias?",
          options: [
            "Los casos crecen todos los meses",
            "El mismo SI está en cinco lugares",
            "Son dos casos que no van a cambiar",
            "Cada caso tiene treinta líneas"
          ],
          correctIndex: 2,
          explanation: "Es más corto y se entiende igual. El error típico es convertir cualquier SI en clases.",
          concept: "estrategia-sin-si",
          requires: ["condicion-si"]
        },
        {
          kind: "predict_output",
          id: "pat-estrategia-3-e2",
          prompt: "La pieza se busca por su nombre. ¿Qué muestra?",
          code: [
            "CLASE Doble",
            "  ACCION usar(n)",
            "    RETORNAR n * 2",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Suma",
            "  ACCION usar(n)",
            "    RETORNAR n + 100",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- MAPA()",
            "  PONER(m, \"x2\", NUEVO Doble())",
            "  PONER(m, \"+100\", NUEVO Suma())",
            "  poder <- OBTENER(m, \"+100\")",
            "  ESCRIBIR poder.usar(7)",
            "FIN"
          ],
          acceptedOutputs: ["107"],
          explanation: "La clave lleva a la pieza Suma. El error típico es usar la primera que se guardó.",
          concept: "estrategia-sin-si",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "parentesis-precedencia",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-estrategia-3-e3",
          prompt: "Hay un caso nuevo: estudiante. Completá qué se toca:",
          codeTemplate: [
            "Con escalera: se abre la acción y se agrega un SI",
            "Con estrategias: ___"
          ],
          blanks: [
            {
              options: [
                "se agrega una clase y se guarda en el mapa",
                "se cambian todas las clases",
                "no se puede agregar"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Las clases que andaban no se abren. El error típico es escribir la clase y olvidar guardarla en el mapa: nadie la encuentra.",
          concept: "estrategia-sin-si",
          requires: ["condicion-si"]
        }
      ]
    },
    {
      id: "pat-estrategia-4",
      title: "Cambiarla en marcha",
      summary: "La estrategia se puede reemplazar mientras el programa corre.",
      cards: [
        {
          title: "Empieza a llover",
          text: "Ibas en bici y llueve: pasás a colectivo. El viaje es el mismo, la forma cambió por el camino.",
          visual: "strategy-swap",
          teaches: ["estrategia-cambiar"]
        },
        {
          title: "Una acción para cambiar",
          text: "El objeto ofrece una acción que recibe otra pieza. Lo demás sigue igual.",
          code: [
            "CLASE Lento",
            "  ACCION paso()",
            "    RETORNAR 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Rapido",
            "  ACCION paso()",
            "    RETORNAR 5",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Enemigo",
            "  modo <- NUEVO Lento()",
            "  ACCION cambiar(m)",
            "    modo <- m",
            "  FIN ACCION",
            "  ACCION avanzar()",
            "    RETORNAR modo.paso()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  e <- NUEVO Enemigo()",
            "  ESCRIBIR e.avanzar()",
            "  e.cambiar(NUEVO Rapido())",
            "  ESCRIBIR e.avanzar()",
            "FIN"
          ],
          output: ["1", "5"],
          teaches: ["estrategia-cambiar"]
        },
        {
          title: "Contra la herencia",
          text: "Con EnemigoLento y EnemigoRapido como hijas, un enemigo no puede cambiar de clase en medio del juego. Con una pieza, sí.",
          teaches: ["estrategia-cambiar"]
        }
      ],
      soundscape: "network",
      difficulty: 364,
      exercises: [
        {
          kind: "mc",
          id: "pat-estrategia-4-e1",
          prompt: "Un personaje pasa de atacar con espada a atacar con arco en plena batalla. ¿Qué lo permite?",
          options: [
            "Cambiar la clase del personaje",
            "Crear otro personaje con sus datos",
            "Heredar de Espada y de Arco",
            "Cambiar la pieza que ataca"
          ],
          correctIndex: 3,
          explanation: "El personaje es el mismo y conserva su vida. El error típico es pensarlo con herencia: un objeto no cambia de clase.",
          concept: "estrategia-cambiar",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-estrategia-4-e2",
          prompt: "Se cambia la pieza después del primer cobro. ¿Qué total queda?",
          code: [
            "CLASE Normal",
            "  ACCION costo()",
            "    RETORNAR 50",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Noche",
            "  ACCION costo()",
            "    RETORNAR 80",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Taxi",
            "  tarifa <- NUEVO Normal()",
            "  ACCION poner(t)",
            "    tarifa <- t",
            "  FIN ACCION",
            "  ACCION viaje()",
            "    RETORNAR tarifa.costo()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  t <- NUEVO Taxi()",
            "  total <- t.viaje()",
            "  t.poner(NUEVO Noche())",
            "  ESCRIBIR total + t.viaje()",
            "FIN"
          ],
          acceptedOutputs: ["130"],
          explanation: "El primero cobra 50 y el segundo 80. El error típico es usar la tarifa nueva para los dos.",
          concept: "estrategia-cambiar",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-estrategia-4-e3",
          prompt: "Completá para que el teléfono deje de sonar en el cine:",
          codeTemplate: [
            "CLASE Suena",
            "  ACCION avisar()",
            "    RETORNAR \"ring\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Vibra",
            "  ACCION avisar()",
            "    RETORNAR \"bzz\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Telefono",
            "  modo <- NUEVO Suena()",
            "  ACCION poner(m)",
            "    modo <- m",
            "  FIN ACCION",
            "  ACCION llamada()",
            "    RETORNAR modo.avisar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  t <- NUEVO Telefono()",
            "  t.poner(___)",
            "  ESCRIBIR t.llamada()",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Suena()", "\"bzz\"", "NUEVO Vibra()"],
              correctIndex: 2
            }
          ],
          explanation: "Se le pone otra pieza. El error típico es pasarle el sonido, que no sabe avisar.",
          concept: "estrategia-cambiar",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "pat-estrategia-5",
      title: "¿Vale la pena?",
      summary: "Estrategia ayuda si hay varias formas y se agregan más.",
      cards: [
        {
          title: "Lo que se gana",
          text: "Cada forma se lee, se prueba y se cambia sola. Agregar una no toca las demás.",
          visual: "pattern-worth",
          teaches: ["estrategia-cuando"]
        },
        {
          title: "Lo que se paga",
          text: "Más clases. Y alguien tiene que saber que existen varias y elegir cuál poner. Si nadie elige nunca otra, era una clase de más.",
          teaches: ["estrategia-cuando"]
        },
        {
          title: "Señales claras",
          text: "\"Para este cliente se calcula distinto\", \"el mes que viene agregamos otra\", \"quiero probarlo por separado\". Con una de esas ya alcanza.",
          teaches: ["estrategia-cuando"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 365,
      exercises: [
        {
          kind: "mc",
          id: "pat-estrategia-5-e1",
          prompt: "¿En cuál caso una estrategia es demasiado?",
          options: [
            "Hay cuatro formas de ordenar una lista",
            "El impuesto se calcula igual para todos",
            "Cada país calcula el envío distinto",
            "El jugador elige la dificultad"
          ],
          correctIndex: 1,
          explanation: "Hay una sola forma. El error típico es prepararse para variantes que nadie pidió.",
          concept: "estrategia-cuando",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-estrategia-5-e2",
          prompt: "¿Qué se vuelve más fácil de probar con estrategias?",
          options: [
            "La velocidad de internet",
            "El orden de los archivos",
            "Cada forma de calcular, por separado",
            "La pantalla entera de una vez"
          ],
          correctIndex: 2,
          explanation: "Es una clase chica con una entrada y una salida. El error típico es seguir probando todo junto.",
          concept: "estrategia-cuando",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-estrategia-5-e3",
          prompt: "Completá lo que se paga al usar estrategias:",
          codeTemplate: ["Gana: agregar formas sin tocar las otras", "Paga: ___"],
          blanks: [
            {
              options: [
                "menos formas posibles",
                "más clases para seguir",
                "una clase gigante"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Cada forma vive en su clase. El error típico es creer que ordenar siempre achica el código.",
          concept: "estrategia-cuando",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-estrategia-5-e4",
          prompt: "Escribí dos estrategias de precio, Normal y Mitad, con la acción cobrar(p). La caja ya usa la que le den.",
          starter: [
            "CLASE Caja",
            "  regla",
            "  CONSTRUIR(r)",
            "    regla <- r",
            "  FIN CONSTRUIR",
            "  ACCION total(p)",
            "    RETORNAR regla.cobrar(p)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER p",
            "  a <- NUEVO Caja(NUEVO Normal())",
            "  b <- NUEVO Caja(NUEVO Mitad())",
            "  ESCRIBIR a.total(p)",
            "  ESCRIBIR b.total(p)",
            "FIN"
          ],
          mustUse: ["CLASE", "ACCION"],
          tests: [
            { inputs: ["80"], output: ["80", "40"] },
            { inputs: ["10"], output: ["10", "5"] }
          ],
          solution: [
            "CLASE Normal",
            "  ACCION cobrar(p)",
            "    RETORNAR p",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Mitad",
            "  ACCION cobrar(p)",
            "    RETORNAR p / 2",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Caja",
            "  regla",
            "  CONSTRUIR(r)",
            "    regla <- r",
            "  FIN CONSTRUIR",
            "  ACCION total(p)",
            "    RETORNAR regla.cobrar(p)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER p",
            "  a <- NUEVO Caja(NUEVO Normal())",
            "  b <- NUEVO Caja(NUEVO Mitad())",
            "  ESCRIBIR a.total(p)",
            "  ESCRIBIR b.total(p)",
            "FIN"
          ],
          explanation: "Las dos responden al mismo pedido, por eso la caja no cambia. El error típico es darles nombres distintos a las acciones.",
          concept: "estrategia-codigo",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
