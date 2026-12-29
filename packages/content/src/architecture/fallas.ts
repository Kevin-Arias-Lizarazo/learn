import type { Topic } from "@learn/shared";

/** Cuando algo falla */
export const fallas: Topic = {
  id: "arq-fallas",
  title: "Cuando algo falla",
  description: "Diseñar sabiendo que todo se rompe alguna vez.",
  lessons: [
    {
      id: "arq-fallas-1",
      title: "Va a fallar",
      summary: "No se diseña para que nunca falle, sino para que una falla no tire todo.",
      cards: [
        {
          title: "La rueda de auxilio",
          text: "Nadie sale a la ruta pensando en pinchar, pero lleva auxilio. Discos, redes y programas fallan. La pregunta es qué pasa después.",
          visual: "load-balance",
          teaches: ["tolerancia-fallas", "balanceador"]
        },
        {
          title: "Punto único de falla",
          text: "Es una pieza que, si se cae, se lleva todo. Buscala: una sola base, un solo servidor, una sola persona que sabe la clave.",
          teaches: ["tolerancia-fallas"]
        },
        {
          title: "Caer de a poco",
          text: "Si falla el buscador, que igual se pueda ver el catálogo. Perder una parte es mucho mejor que perder todo.",
          teaches: ["tolerancia-fallas"]
        }
      ],
      soundscape: "engine",
      difficulty: 441,
      exercises: [
        {
          kind: "mc",
          id: "arq-fallas-1-e1",
          prompt: "Hay cinco servidores y todos usan la misma y única base de datos. ¿Cuál es el punto único de falla?",
          options: [
            "El primer servidor",
            "Los cinco servidores juntos",
            "La base de datos",
            "Ninguno, porque hay cinco"
          ],
          correctIndex: 2,
          explanation: "Si se cae, los cinco se quedan sin trabajo. El error típico es contar servidores y no mirar de qué dependen todos.",
          concept: "tolerancia-fallas",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-fallas-1-e2",
          prompt: "Se cae el servicio que muestra opiniones de los productos. ¿Qué es caer de a poco?",
          options: [
            "Vender igual y avisar que faltan opiniones",
            "Cerrar la tienda hasta arreglarlo",
            "Mostrar opiniones inventadas",
            "Dejar la página esperando sin fin"
          ],
          correctIndex: 0,
          explanation: "Se pierde algo secundario y lo importante sigue. El error típico es que una pieza chica apague todo.",
          concept: "tolerancia-fallas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-fallas-1-e3",
          prompt: "Completá para que la pieza deje de ser un punto único:",
          codeTemplate: [
            "Una sola base: si falla, para todo",
            "Una base y ___: si falla, sigue"
          ],
          blanks: [
            {
              options: [
                "un respaldo del mes pasado",
                "una base más grande",
                "una réplica lista"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Otra máquina toma su lugar. El error típico es comprar una más grande: sigue siendo una sola.",
          concept: "tolerancia-fallas",
          requires: []
        }
      ]
    },
    {
      id: "arq-fallas-2",
      title: "Probar otra vez, con calma",
      summary: "Reintentar ayuda si la falla es pasajera y si esperás cada vez más.",
      cards: [
        {
          title: "Cada vez más espera",
          text: "Si llamás y da ocupado, no llamás cien veces por segundo. Esperás un poco, después más. Si no, no le das tiempo a recuperarse.",
          visual: "retry-wait",
          teaches: ["reintentos"]
        },
        {
          title: "En código",
          text: "La espera se duplica en cada intento y hay un máximo de intentos.",
          code: [
            "INICIO",
            "  espera <- 1",
            "  PARA intento <- 1 HASTA 4 HACER",
            "    ESCRIBIR \"intento \", intento, \": espera \", espera",
            "    espera <- espera * 2",
            "  FIN PARA",
            "FIN"
          ],
          output: [
            "intento 1: espera 1",
            "intento 2: espera 2",
            "intento 3: espera 4",
            "intento 4: espera 8"
          ],
          teaches: ["reintentos"]
        },
        {
          title: "No siempre sirve",
          text: "Si la respuesta es \"esa clave es incorrecta\", reintentar da lo mismo. Y si la operación no es idempotente, repetirla puede cobrar dos veces.",
          teaches: ["reintentos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 442,
      exercises: [
        {
          kind: "mc",
          id: "arq-fallas-2-e1",
          prompt: "¿En cuál caso tiene sentido reintentar?",
          options: [
            "El producto pedido no existe",
            "El servicio respondió \"ocupado, probá luego\"",
            "La tarjeta está vencida",
            "Falta un dato en el pedido"
          ],
          correctIndex: 1,
          explanation: "Es una falla pasajera. El error típico es reintentar pedidos que siempre van a dar el mismo error.",
          concept: "reintentos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-fallas-2-e2",
          prompt: "La espera empieza en 3 segundos y se duplica. ¿Cuánto se esperó en total después de 3 esperas?",
          code: [
            "INICIO",
            "  espera <- 3",
            "  total <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    total <- total + espera",
            "    espera <- espera * 2",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["21"],
          explanation: "Son 3, 6 y 12. El error típico es multiplicar 3 por 3, como si la espera fuera siempre igual.",
          concept: "reintentos",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "arq-fallas-2-e3",
          prompt: "Un servicio se cae y mil programas reintentan sin parar, todos a la vez. ¿Qué pasa?",
          options: [
            "Se levanta más rápido",
            "No lo afecta en nada",
            "Atiende a los mil juntos",
            "No lo dejan levantarse"
          ],
          correctIndex: 3,
          explanation: "Apenas vuelve, lo aplastan otra vez. El error típico es pensar que insistir más siempre ayuda.",
          concept: "reintentos",
          requires: []
        }
      ]
    },
    {
      id: "arq-fallas-3",
      title: "Repartir el trabajo",
      summary: "Un balanceador reparte los pedidos entre servidores iguales.",
      cards: [
        {
          title: "La que ordena las cajas",
          text: "En el supermercado, alguien te dice \"pase a la caja 4\". Un balanceador hace eso con los pedidos, y deja de mandar a la que está cerrada.",
          visual: "load-balance",
          teaches: ["balanceador"]
        },
        {
          title: "Uno para cada uno",
          text: "La forma más simple es ir por turnos y volver a empezar.",
          code: [
            "INICIO",
            "  servidores <- [\"A\", \"B\", \"C\"]",
            "  PARA pedido <- 1 HASTA 5 HACER",
            "    turno <- (pedido - 1) MOD 3 + 1",
            "    ESCRIBIR pedido, \" va a \", servidores[turno]",
            "  FIN PARA",
            "FIN"
          ],
          output: ["1 va a A", "2 va a B", "3 va a C", "4 va a A", "5 va a B"],
          teaches: ["balanceador"]
        },
        {
          title: "Más máquinas o una más grande",
          text: "Agrandar una máquina es simple, pero tiene un tope. Sumar iguales no lo tiene tan cerca, y pide que el servidor no guarde estado.",
          teaches: ["balanceador"]
        }
      ],
      soundscape: "machine",
      difficulty: 443,
      exercises: [
        {
          kind: "predict_output",
          id: "arq-fallas-3-e1",
          prompt: "Con 4 servidores por turnos, ¿a cuál va el pedido 10?",
          code: [
            "INICIO",
            "  s <- [\"A\", \"B\", \"C\", \"D\"]",
            "  pedido <- 10",
            "  ESCRIBIR s[(pedido - 1) MOD 4 + 1]",
            "FIN"
          ],
          acceptedOutputs: ["B"],
          explanation: "El 9 vuelve a A y el 10 va a B. El error típico es calcular 10 MOD 4 y contar desde cero.",
          concept: "balanceador",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "operador-mod",
            "parentesis-precedencia",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "arq-fallas-3-e2",
          prompt: "¿Qué hace un balanceador cuando un servidor deja de responder?",
          options: [
            "Manda los pedidos a los otros",
            "Sigue mandándole igual",
            "Apaga a los que quedan",
            "Guarda los pedidos para mañana"
          ],
          correctIndex: 0,
          explanation: "Pregunta cada tanto quién está vivo. El error típico es creer que solo reparte y no mira cómo están.",
          concept: "balanceador",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-fallas-3-e3",
          prompt: "Para poder agregar servidores iguales sin problemas, ¿qué tiene que cumplir cada uno?",
          options: [
            "Tener una base de datos distinta",
            "Atender siempre a la misma persona",
            "No guardar solo para él datos del usuario",
            "Estar escrito en otro lenguaje"
          ],
          correctIndex: 2,
          explanation: "Cualquiera tiene que poder atender a cualquiera. El error típico es guardar algo en uno y que el siguiente no lo conozca.",
          concept: "balanceador",
          requires: []
        }
      ]
    },
    {
      id: "arq-fallas-4",
      title: "Ver qué está pasando",
      summary: "Registros, medidas y recorridos cuentan qué pasa adentro del sistema.",
      cards: [
        {
          title: "El tablero del auto",
          text: "Manejás mirando la temperatura y la nafta. Un sistema sin tablero avisa que está mal cuando los clientes llaman enojados.",
          visual: "homeostasis",
          teaches: ["observabilidad"]
        },
        {
          title: "Tres fuentes",
          text: "Registros: qué pasó y cuándo. Métricas: números en el tiempo, como errores por minuto. Trazas: el camino de un pedido por varios servicios.",
          teaches: ["observabilidad"]
        },
        {
          title: "Avisar lo que importa",
          text: "Una alarma cada cinco minutos se termina ignorando. Conviene avisar solo lo que alguien tiene que hacer algo por resolver.",
          teaches: ["observabilidad"]
        }
      ],
      soundscape: "memory",
      difficulty: 444,
      exercises: [
        {
          kind: "mc",
          id: "arq-fallas-4-e1",
          prompt: "Un pedido pasa por cinco servicios y tarda mucho. ¿Qué te dice en cuál se demora?",
          options: [
            "Un registro del primer servicio",
            "El promedio de ventas del mes",
            "La cantidad de servidores",
            "Una traza del pedido"
          ],
          correctIndex: 3,
          explanation: "Sigue el camino completo con sus tiempos. El error típico es mirar un servicio por vez, a ciegas.",
          concept: "observabilidad",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-fallas-4-e2",
          prompt: "¿Cuál es una métrica útil para una tienda?",
          options: [
            "El nombre de cada cliente",
            "Pagos que fallan por minuto",
            "El último mensaje de error",
            "El color de la página"
          ],
          correctIndex: 1,
          explanation: "Es un número que se puede seguir en el tiempo. El error típico es confundirla con un registro, que cuenta un hecho suelto.",
          concept: "observabilidad",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-fallas-4-e3",
          prompt: "Hay alarma si falla más de 1 de cada 10. ¿Qué muestra?",
          code: [
            "INICIO",
            "  pedidos <- 200",
            "  errores <- 30",
            "  SI errores * 10 > pedidos ENTONCES",
            "    ESCRIBIR \"alarma\"",
            "  SI NO",
            "    ESCRIBIR \"normal\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["alarma"],
          explanation: "30 de 200 es más de 1 de cada 10. El error típico es comparar los números sueltos: 30 parece poco al lado de 200.",
          concept: "observabilidad",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "arq-fallas-5",
      title: "Solo lo necesario",
      summary: "Cada parte y cada persona recibe solo los permisos que usa.",
      cards: [
        {
          title: "Las llaves del edificio",
          text: "El que riega las plantas tiene la llave del jardín, no la de la caja fuerte. Si la pierde, el daño es chico.",
          visual: "capsule-guard",
          teaches: ["minimo-privilegio"]
        },
        {
          title: "Se llama mínimo privilegio",
          text: "El módulo de informes lee ventas, pero no puede borrarlas. Si alguien lo engaña, no puede hacer más que leer.",
          teaches: ["minimo-privilegio"]
        },
        {
          title: "Las claves no van en el código",
          text: "El código se copia y se comparte. Las claves van aparte, en un lugar cuidado, y se cambian si alguien las vio.",
          teaches: ["minimo-privilegio"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 445,
      exercises: [
        {
          kind: "mc",
          id: "arq-fallas-5-e1",
          prompt: "El módulo de informes solo muestra números. ¿Qué permiso le das sobre las ventas?",
          options: ["Leer y borrar", "Leer y cambiar", "Solo leer", "Todos"],
          correctIndex: 2,
          explanation: "Es lo que necesita para trabajar. El error típico es darle todo \"por si después hace falta\".",
          concept: "minimo-privilegio",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-fallas-5-e2",
          prompt: "La clave de la base está escrita en el código y el código se compartió. ¿Qué se hace?",
          options: [
            "Cambiar la clave y sacarla del código",
            "Borrar esa línea y seguir igual",
            "Pedir que nadie la use",
            "Ponerle un nombre raro a la variable"
          ],
          correctIndex: 0,
          explanation: "Ya la pudo ver alguien, así que no sirve más. El error típico es borrarla y creer que con eso alcanza.",
          concept: "minimo-privilegio",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-fallas-5-e3",
          prompt: "Completá el permiso justo:",
          codeTemplate: ["Cajera: cobrar", "Encargada: cobrar y anular", "Contadora: ___"],
          blanks: [
            {
              options: ["cobrar y anular", "ver los cobros", "anular"],
              correctIndex: 1
            }
          ],
          explanation: "Mira los números, no los cambia. El error típico es darle el mismo permiso que a la encargada porque es una persona de confianza.",
          concept: "minimo-privilegio",
          requires: []
        }
      ]
    }
  ]
};
