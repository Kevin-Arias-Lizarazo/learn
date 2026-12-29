import type { Topic } from "@learn/shared";

/** Módulos */
export const arqModulos: Topic = {
  id: "arq-modulos",
  title: "Módulos",
  description: "Partes que se entienden solas y se molestan poco.",
  lessons: [
    {
      id: "arq-modulos-1",
      title: "Todo para lo mismo",
      summary: "Cohesión: lo que está adentro de un módulo trabaja junto.",
      cards: [
        {
          title: "Un cajón ordenado",
          text: "En el cajón de los cubiertos hay cubiertos. En el cajón \"de todo un poco\" nunca encontrás nada. La cohesión es eso.",
          visual: "parts-to-system",
          teaches: ["cohesion"]
        },
        {
          title: "Alta o baja",
          text: "Alta: todo el módulo trabaja para la misma tarea. Baja: junta cosas que no tienen que ver, como calcular envíos y mandar saludos de cumpleaños.",
          teaches: ["cohesion"]
        },
        {
          title: "Cómo notarlo",
          text: "Contá en una frase qué hace. Si necesitás varios \"y además\", tiene cohesión baja. Los nombres como \"utilidades\" o \"varios\" son una pista.",
          teaches: ["cohesion"]
        }
      ],
      soundscape: "memory",
      difficulty: 456,
      exercises: [
        {
          kind: "mc",
          id: "arq-modulos-1-e1",
          prompt: "¿Qué módulo tiene la cohesión más alta?",
          options: [
            "Facturas: crea, anula y numera facturas",
            "General: facturas, fotos y horarios",
            "Ayudas: fechas, colores y correos",
            "Lunes: lo que se programó ese día"
          ],
          correctIndex: 0,
          explanation: "Todo gira alrededor de las facturas. El error típico es agrupar por comodidad y no por tarea.",
          concept: "cohesion",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-modulos-1-e2",
          prompt: "Un módulo se describe así: \"cobra, y además manda saludos, y además ordena fotos\". ¿Qué conviene?",
          options: [
            "Buscarle un nombre que abarque todo",
            "Sumarle otra tarea parecida",
            "Repartirlo según cada tarea",
            "Pasarlo entero a otro módulo"
          ],
          correctIndex: 2,
          explanation: "Son tres tareas sin relación. El error típico es arreglar el nombre y dejar la mezcla.",
          concept: "cohesion",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-modulos-1-e3",
          prompt: "Completá el módulo donde va \"calcular los días de atraso de un préstamo\":",
          codeTemplate: [
            "catálogo: libros y autores",
            "préstamos: salidas y devoluciones",
            "avisos: mensajes a los socios",
            "Va en ___"
          ],
          blanks: [
            {
              options: ["préstamos", "catálogo", "avisos"],
              correctIndex: 0
            }
          ],
          explanation: "El atraso se calcula con la devolución. El error típico es ponerlo en avisos porque después se usa para mandar un mensaje.",
          concept: "cohesion",
          requires: []
        }
      ]
    },
    {
      id: "arq-modulos-2",
      title: "Tirar de un hilo",
      summary: "Acoplamiento: cuánto depende un módulo de los detalles de otro.",
      cards: [
        {
          title: "El pulóver que se desteje",
          text: "Tirás de un hilo y se mueve todo. Con mucho acoplamiento, cambiar un módulo rompe otros. Con poco, el cambio queda adentro.",
          visual: "coupling-change",
          teaches: ["acoplamiento", "modulo"]
        },
        {
          title: "No se puede llegar a cero",
          text: "Si dos módulos no dependieran en nada, no formarían un sistema. La meta es que dependan de poco y de algo que cambie poco.",
          teaches: ["acoplamiento"]
        },
        {
          title: "Cómo notarlo",
          text: "Preguntá: \"si cambio esto por dentro, ¿a quién tengo que avisar?\". Cuanto más larga la lista, más acoplado está.",
          teaches: ["acoplamiento"]
        }
      ],
      soundscape: "network",
      difficulty: 457,
      exercises: [
        {
          kind: "mc",
          id: "arq-modulos-2-e1",
          prompt: "Cambiás cómo se guarda una fecha en ventas y hay que tocar otros seis módulos. ¿Qué indica?",
          options: [
            "Que ventas es el más importante",
            "Que faltaban módulos en el sistema",
            "Que la fecha estaba mal escrita",
            "Que otros conocían detalles de ventas"
          ],
          correctIndex: 3,
          explanation: "Dependían de algo interno. El error típico es verlo como mala suerte y no como un hilo que se puede cortar.",
          concept: "acoplamiento",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-modulos-2-e2",
          prompt: "¿Cuál es una meta realista?",
          options: [
            "Que ningún módulo use a otro",
            "Que los módulos dependan de poco",
            "Que todos usen a todos",
            "Que haya un solo módulo"
          ],
          correctIndex: 1,
          explanation: "Tienen que colaborar, pero por una puerta chica. El error típico es buscar cero dependencia, que sería no colaborar.",
          concept: "acoplamiento",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-modulos-2-e3",
          prompt: "Caja usa precio, un dato de Producto. La lista tiene las clases que habría que tocar si precio cambiara de nombre. ¿Qué muestra?",
          code: [
            "CLASE Producto",
            "  precio <- 100",
            "FIN CLASE",
            "CLASE Caja",
            "  ACCION cobrar(p)",
            "    RETORNAR p.precio",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  clases <- [\"Producto\", \"Caja\"]",
            "  caja <- NUEVO Caja()",
            "  ESCRIBIR caja.cobrar(NUEVO Producto()), \" \", LONGITUD(clases)",
            "FIN"
          ],
          acceptedOutputs: ["100 2"],
          explanation: "Cobra 100, y el cambio de nombre obliga a tocar las dos. El error típico es creer que renombrar un dato afecta solo a su clase.",
          concept: "acoplamiento",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "arq-modulos-3",
      title: "La puerta del módulo",
      summary: "La interfaz es lo que un módulo muestra; lo demás queda adentro.",
      cards: [
        {
          title: "El enchufe",
          text: "Enchufás la tostadora sin saber de dónde viene la electricidad. El enchufe es la interfaz; los cables quedan detrás de la pared.",
          visual: "capsule-guard",
          teaches: ["interfaz-modulo"]
        },
        {
          title: "Lo que ya hacías con objetos",
          text: "Datos privados y acciones a la vista. Un módulo hace lo mismo en grande: ofrece pocas operaciones y esconde cómo las cumple.",
          code: [
            "CLASE Stock",
            "  PRIVADO unidades <- 5",
            "  ACCION hay(cuantas)",
            "    RETORNAR unidades >= cuantas",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  stock <- NUEVO Stock()",
            "  ESCRIBIR stock.hay(3)",
            "FIN"
          ],
          output: ["verdadero"],
          teaches: ["interfaz-modulo"]
        },
        {
          title: "Chica y estable",
          text: "Cuanto menos muestra, menos hay para romper. Y lo que muestra tiene que cambiar poco: otros se apoyan ahí.",
          teaches: ["interfaz-modulo"]
        }
      ],
      soundscape: "machine",
      difficulty: 458,
      exercises: [
        {
          kind: "mc",
          id: "arq-modulos-3-e1",
          prompt: "Ventas usa el módulo de pagos. Pagos cambió de banco y ventas no se tocó. ¿Por qué?",
          options: [
            "El banco nuevo es más rápido",
            "Ventas ya no necesita cobrar",
            "Su interfaz quedó igual",
            "Se avisó a todo el equipo"
          ],
          correctIndex: 2,
          explanation: "Los demás solo veían la puerta. El error típico es atribuirlo a la suerte y no a lo que se escondió.",
          concept: "interfaz-modulo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-modulos-3-e2",
          prompt: "Completá lo que Turnos debería mostrar a los demás:",
          codeTemplate: [
            "Adentro: cómo ordena la lista de horarios",
            "Adentro: en qué archivo la guarda",
            "A la vista: ___"
          ],
          blanks: [
            {
              options: [
                "la lista interna de horarios",
                "el nombre del archivo",
                "pedir un turno para un día"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Los demás piden algo, no miran cómo se hace. El error típico es mostrar la lista: cualquiera podría cambiarla.",
          concept: "interfaz-modulo",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-modulos-3-e3",
          prompt: "¿Qué pasa si un módulo muestra todo lo que tiene adentro?",
          options: [
            "Cualquier cambio interno puede romper a otros",
            "Los otros módulos trabajan más rápido",
            "Se vuelve más fácil de cambiar",
            "Tiene menos trabajo que antes"
          ],
          correctIndex: 0,
          explanation: "Todo lo visible termina siendo usado por alguien. El error típico es mostrarlo \"por si alguien lo necesita\".",
          concept: "interfaz-modulo",
          requires: []
        }
      ]
    },
    {
      id: "arq-modulos-4",
      title: "Quién conoce a quién",
      summary: "Una dependencia tiene dirección: el que usa conoce al usado.",
      cards: [
        {
          title: "Una flecha",
          text: "Si ventas usa stock, la flecha va de ventas a stock. Si stock cambia, ventas puede romperse. Al revés, no.",
          visual: "objects-collaborate",
          teaches: ["dependencia"]
        },
        {
          title: "Hacia lo que cambia menos",
          text: "Conviene que lo que cambia seguido, como una pantalla, dependa de lo que cambia poco, como una regla. Al revés, la regla se sacude con cada retoque.",
          teaches: ["dependencia"]
        },
        {
          title: "Contar flechas",
          text: "Un módulo con muchas flechas que llegan es delicado: tocarlo afecta a muchos. Uno sin flechas que lleguen se puede cambiar con libertad.",
          teaches: ["dependencia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 459,
      exercises: [
        {
          kind: "mc",
          id: "arq-modulos-4-e1",
          prompt: "La pantalla usa el módulo de precios. ¿Qué cambio puede romper a la pantalla?",
          options: [
            "Un cambio de color en la pantalla",
            "Un cambio en lo que precios ofrece",
            "Un cambio en quien usa la pantalla",
            "Un cambio en un módulo que nadie usa"
          ],
          correctIndex: 1,
          explanation: "La pantalla conoce a precios, y no al revés. El error típico es leer la flecha para el otro lado.",
          concept: "dependencia",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-modulos-4-e2",
          prompt: "A un módulo le llegan 14 flechas y de otro no le llega ninguna. ¿Cuál tocás con más cuidado?",
          options: [
            "El que no tiene ninguna",
            "Los dos con el mismo cuidado",
            "El que tenga más líneas",
            "El de las 14 flechas"
          ],
          correctIndex: 3,
          explanation: "Hay 14 que pueden romperse. El error típico es medir el riesgo por el tamaño y no por quién depende.",
          concept: "dependencia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-modulos-4-e3",
          prompt: "Completá hacia dónde conviene que vaya la flecha:",
          codeTemplate: [
            "La pantalla cambia todas las semanas",
            "La regla del descuento cambia una vez al año",
            "Conviene que ___"
          ],
          blanks: [
            {
              options: [
                "la regla use a la pantalla",
                "la pantalla use a la regla",
                "ninguna use a la otra"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Lo que cambia seguido se apoya en lo estable. El error típico es que la regla conozca la pantalla y se rompa cada semana.",
          concept: "dependencia",
          requires: []
        }
      ]
    },
    {
      id: "arq-modulos-5",
      title: "Dar vueltas en círculo",
      summary: "Hay un ciclo cuando, siguiendo las flechas, volvés al mismo módulo.",
      cards: [
        {
          title: "El huevo y la gallina",
          text: "A usa a B y B usa a A. No se puede probar uno sin el otro, ni entender uno sin el otro. En la práctica son uno solo.",
          visual: "dependency-cycle",
          teaches: ["ciclo-dependencias"]
        },
        {
          title: "También con tres",
          text: "Ventas usa stock, stock usa compras y compras usa ventas. Seguí las flechas: si volvés al punto de partida, hay un ciclo.",
          teaches: ["ciclo-dependencias"]
        },
        {
          title: "Cómo se corta",
          text: "Muchas veces hay algo que los dos necesitan. Se saca a un tercer módulo, y los dos pasan a depender de él.",
          teaches: ["ciclo-dependencias"]
        }
      ],
      soundscape: "terminal",
      difficulty: 460,
      exercises: [
        {
          kind: "mc",
          id: "arq-modulos-5-e1",
          prompt: "Clientes usa a pedidos, pedidos usa a pagos y pagos usa a clientes. ¿Qué hay?",
          options: [
            "Un ciclo de tres módulos",
            "Tres módulos sin relación",
            "Un módulo demasiado grande",
            "Una dependencia correcta"
          ],
          correctIndex: 0,
          explanation: "Siguiendo las flechas se vuelve a clientes. El error típico es mirar de a pares y no ver la vuelta completa.",
          concept: "ciclo-dependencias",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-modulos-5-e2",
          prompt: "Pedidos y clientes se usan entre sí porque los dos calculan descuentos. ¿Qué conviene?",
          options: [
            "Copiar el cálculo en los dos módulos",
            "Poner una flecha más entre ellos",
            "Sacar los descuentos a un tercer módulo",
            "Pasar todo a un solo archivo"
          ],
          correctIndex: 2,
          explanation: "Los dos pasan a depender del nuevo y se corta la vuelta. El error típico es copiar el cálculo y tener dos versiones.",
          concept: "ciclo-dependencias",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-modulos-5-e3",
          prompt: "Se siguen las flechas desde ventas hasta repetir un módulo. ¿Cuántos pasos se dan?",
          code: [
            "INICIO",
            "  usa <- MAPA()",
            "  PONER(usa, \"ventas\", \"stock\")",
            "  PONER(usa, \"stock\", \"compras\")",
            "  PONER(usa, \"compras\", \"ventas\")",
            "  actual <- OBTENER(usa, \"ventas\")",
            "  pasos <- 1",
            "  MIENTRAS actual != \"ventas\" HACER",
            "    actual <- OBTENER(usa, actual)",
            "    pasos <- pasos + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pasos",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "stock, compras y otra vez ventas: tres pasos. El error típico es contar dos, y olvidar la flecha que cierra la vuelta.",
          concept: "ciclo-dependencias",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
