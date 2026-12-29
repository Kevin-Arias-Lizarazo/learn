import type { Topic } from "@learn/shared";

/** Mejorar un proceso */
export const reqMejorar: Topic = {
  id: "req-mejorar",
  title: "Mejorar un proceso",
  description: "Encontrar qué frena y cambiarlo.",
  lessons: [
    {
      id: "req-mejorar-1",
      title: "Hoy y mañana",
      summary: "Primero se dibuja cómo es; después, cómo debería ser.",
      cards: [
        {
          title: "Dos mapas",
          text: "El mapa de hoy muestra lo que pasa de verdad, con atajos y esperas. El de mañana muestra a qué se quiere llegar.",
          visual: "as-is-to-be",
          teaches: ["proceso-actual-futuro"]
        },
        {
          title: "No saltees el de hoy",
          text: "Si dibujás solo el ideal, no sabés qué cambia, a quién afecta ni qué se pierde. A veces un paso raro existe por una buena razón.",
          teaches: ["proceso-actual-futuro"]
        },
        {
          title: "La diferencia es el plan",
          text: "Compará los dos: lo que desaparece, lo que cambia y lo que aparece. Esa lista es el trabajo por hacer.",
          teaches: ["proceso-actual-futuro"]
        }
      ],
      soundscape: "orbit",
      difficulty: 381,
      exercises: [
        {
          kind: "mc",
          id: "req-mejorar-1-e1",
          prompt: "¿Por qué dibujar primero el proceso de hoy, si se va a cambiar?",
          options: [
            "Para dejar un recuerdo de cómo era",
            "Para demostrar que está mal hecho",
            "Para que el proyecto dure más tiempo",
            "Para saber qué cambia y por qué está así"
          ],
          correctIndex: 3,
          explanation: "Un paso raro puede tener un motivo. El error típico es borrar algo sin saber qué cuidaba.",
          concept: "proceso-actual-futuro",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-1-e2",
          prompt: "El mapa de hoy tiene una firma que parece inútil. ¿Qué hacés?",
          options: [
            "Preguntar para qué se agregó",
            "Sacarla directamente del nuevo",
            "Dejarla sin preguntar nada",
            "Agregar otra firma por las dudas"
          ],
          correctIndex: 0,
          explanation: "Quizá evita un error caro, o quizá ya no hace falta. El error típico es decidir sin preguntar.",
          concept: "proceso-actual-futuro",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-1-e3",
          prompt: "Tenés el mapa de hoy y el de mañana. ¿Qué es la diferencia entre los dos?",
          options: [
            "Un error de quien los dibujó",
            "El tiempo que lleva dibujarlos",
            "La lista de cambios por hacer",
            "Algo que no sirve para nada"
          ],
          correctIndex: 2,
          explanation: "Lo que hay que construir o cambiar sale de ahí. El error típico es guardar los mapas y armar el plan de memoria.",
          concept: "proceso-actual-futuro",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-mejorar-1-e4",
          prompt: "Ordená el trabajo de mejora:",
          steps: [
            "Dibujar cómo es hoy",
            "Marcar las esperas del dibujo de hoy",
            "Dibujar cómo sería sin esas esperas",
            "Comparar los dos y listar los cambios"
          ],
          explanation: "La lista sale de comparar los dos dibujos. El error típico es escribir los cambios sin haber mirado cómo es hoy.",
          concept: "proceso-actual-futuro",
          requires: []
        }
      ]
    },
    {
      id: "req-mejorar-2",
      title: "El paso que frena a todos",
      summary: "Un proceso va a la velocidad de su paso más lento.",
      cards: [
        {
          title: "El cuello de la botella",
          text: "Por más ancha que sea la botella, el agua sale según el cuello. El paso más lento decide cuánto produce todo el proceso.",
          visual: "bottleneck",
          teaches: ["cuello-botella"]
        },
        {
          title: "Cómo encontrarlo",
          text: "Mirá dónde se junta el trabajo: la bandeja llena, la fila larga. La montaña está justo antes del paso que frena.",
          teaches: ["cuello-botella"]
        },
        {
          title: "Mejorar otro no ayuda",
          text: "Si el que frena es \"revisar\", contratar gente para \"anotar\" solo hace más alta la montaña.",
          teaches: ["cuello-botella"]
        }
      ],
      soundscape: "engine",
      difficulty: 382,
      exercises: [
        {
          kind: "mc",
          id: "req-mejorar-2-e1",
          prompt: "Lavar: 20 por hora. Secar: 8 por hora. Planchar: 15 por hora. ¿Cuántas prendas salen por hora?",
          options: ["20", "15", "43", "8"],
          correctIndex: 3,
          explanation: "Sale lo que permite el paso más lento. El error típico es sumar o mirar el paso más rápido.",
          concept: "cuello-botella",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-2-e2",
          prompt: "Lavar hace 20 por hora, secar 8 y planchar 15. ¿Dónde conviene invertir?",
          options: ["En lavar", "En secar", "En planchar", "En los tres por igual"],
          correctIndex: 1,
          explanation: "Es el que limita a todos. El error típico es mejorar el paso más fácil de mejorar.",
          concept: "cuello-botella",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-2-e3",
          prompt: "Duplicaron \"secar\" y ahora hace 16 por hora. Lavar hace 20 y planchar 15. ¿Cuál frena ahora?",
          options: ["Secar", "Lavar", "Planchar", "Ninguno de los tres"],
          correctIndex: 2,
          explanation: "Ahora el más lento es 15. El error típico es creer que el cuello queda siempre en el mismo lugar.",
          concept: "cuello-botella",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-mejorar-2-e4",
          prompt: "Completá con el paso que frena:",
          codeTemplate: [
            "Cortar: 40 por hora",
            "Coser: 12 por hora",
            "Empacar: 30 por hora",
            "El cuello es ___"
          ],
          blanks: [
            {
              options: ["cortar", "empacar", "coser"],
              correctIndex: 2
            }
          ],
          explanation: "Es el más lento de los tres. El error típico es señalar el primero, donde empieza el trabajo.",
          concept: "cuello-botella",
          requires: []
        }
      ]
    },
    {
      id: "req-mejorar-3",
      title: "Lo que se espera",
      summary: "En muchos procesos se espera mucho más de lo que se trabaja.",
      cards: [
        {
          title: "Diez minutos en tres días",
          text: "Un trámite puede llevar 10 minutos de trabajo y 3 días de espera en bandejas. Lo que siente la persona son los 3 días.",
          teaches: ["esperas"]
        },
        {
          title: "Otras cosas que sobran",
          text: "Cargar dos veces el mismo dato, corregir errores que se podían evitar, pedir permisos que siempre se aprueban.",
          visual: "as-is-to-be",
          teaches: ["esperas"]
        },
        {
          title: "Primero sacar, después apurar",
          text: "Eliminar una espera suele rendir más que trabajar más rápido. Y muchas veces sale más barato.",
          teaches: ["esperas"]
        }
      ],
      soundscape: "memory",
      difficulty: 383,
      exercises: [
        {
          kind: "mc",
          id: "req-mejorar-3-e1",
          prompt: "Un permiso lleva 15 minutos de trabajo y tarda 5 días. ¿Dónde hay más para ganar?",
          options: [
            "En los días que pasa esperando",
            "En hacer los 15 minutos más rápido",
            "En sumar a alguien a esos 15 minutos",
            "En hacer más corto el formulario"
          ],
          correctIndex: 0,
          explanation: "Casi todo el tiempo es espera. El error típico es apurar a la persona que trabaja 15 minutos.",
          concept: "esperas",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-3-e2",
          prompt: "Un permiso se aprueba el 100 % de las veces. ¿Qué preguntás?",
          options: [
            "Quién firma más rápido",
            "Si hace falta pedirlo",
            "Cómo pedirlo dos veces",
            "Cómo conseguir más firmas"
          ],
          correctIndex: 1,
          explanation: "Si nunca cambia nada, quizá solo agrega espera. El error típico es buscar cómo hacerlo más rápido sin cuestionarlo.",
          concept: "esperas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-mejorar-3-e3",
          prompt: "Completá qué conviene hacer primero:",
          codeTemplate: [
            "1. ___ los pasos que no agregan nada",
            "2. Hacer más rápidos los que quedan"
          ],
          blanks: [
            {
              options: ["Apurar", "Sacar", "Repetir"],
              correctIndex: 1
            }
          ],
          explanation: "No tiene sentido acelerar algo que sobra. El error típico es automatizar un paso inútil.",
          concept: "esperas",
          requires: []
        }
      ]
    },
    {
      id: "req-mejorar-4",
      title: "¿Conviene automatizar?",
      summary: "Se automatiza lo repetido y claro, no lo que todavía es un lío.",
      cards: [
        {
          title: "Un lío más rápido",
          text: "Si un proceso está desordenado y lo automatizás, tenés un desorden que ahora va más rápido. Primero se ordena.",
          visual: "as-is-to-be",
          teaches: ["automatizar"]
        },
        {
          title: "Buenos candidatos",
          text: "Pasos que se repiten mucho, con reglas claras y pocas excepciones: calcular, avisar, copiar datos de un lado a otro.",
          teaches: ["automatizar"]
        },
        {
          title: "Malos candidatos",
          text: "Lo que pasa dos veces por año, lo que depende del criterio de alguien, o lo que trata con una persona que la está pasando mal.",
          teaches: ["automatizar"]
        }
      ],
      soundscape: "machine",
      difficulty: 384,
      exercises: [
        {
          kind: "mc",
          id: "req-mejorar-4-e1",
          prompt: "¿Cuál es el mejor candidato para automatizar?",
          options: [
            "Consolar a un cliente enojado",
            "Decidir un caso que nunca había pasado",
            "Elegir el regalo de fin de año",
            "Mandar 300 recordatorios iguales por día"
          ],
          correctIndex: 3,
          explanation: "Se repite mucho y la regla es clara. El error típico es elegir lo más molesto en vez de lo más repetido y claro.",
          concept: "automatizar",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-4-e2",
          prompt: "Cinco empleados hacen el mismo trámite, cada uno a su manera. Piden automatizarlo. ¿Qué va primero?",
          options: [
            "Acordar una sola forma de hacerlo",
            "Programar las cinco maneras",
            "Elegir la del que más grita",
            "Automatizar y ver qué pasa"
          ],
          correctIndex: 0,
          explanation: "Una máquina necesita una regla, no cinco. El error típico es programar el desorden tal como está.",
          concept: "automatizar",
          requires: []
        },
        {
          kind: "predict_output",
          id: "req-mejorar-4-e3",
          prompt: "Un paso manual lleva 5 minutos y se hace 200 veces por mes. ¿Cuántas horas por mes son, sin contar los minutos que sobran?",
          code: [
            "INICIO",
            "  minutos <- 5 * 200",
            "  ESCRIBIR (minutos - minutos MOD 60) / 60",
            "FIN"
          ],
          acceptedOutputs: ["16"],
          explanation: "Son 1000 minutos: 16 horas y un resto de 40 minutos. El error típico es mirar solo los 5 minutos y creer que no vale la pena.",
          concept: "automatizar",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "operador-mod",
            "parentesis-precedencia",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "req-mejorar-5",
      title: "¿Mejoró de verdad?",
      summary: "Sin medir antes y después, solo hay opiniones.",
      cards: [
        {
          title: "Una foto antes",
          text: "Medí cómo está hoy: cuánto tarda, cuántos errores hay, cuántos se quejan. Si medís recién después, no tenés contra qué comparar.",
          visual: "feedback-loop",
          teaches: ["medir-proceso"]
        },
        {
          title: "Pocas medidas y útiles",
          text: "Dos o tres que respondan a la necesidad. Si la gente se quejaba de la espera, medí la espera, no la cantidad de clics.",
          teaches: ["medir-proceso"]
        },
        {
          title: "Cuidado con el efecto",
          text: "Si premiás \"llamadas por hora\", las llamadas se cortan antes. Lo que se mide cambia cómo se trabaja. Mirá también si el problema se resolvió.",
          teaches: ["medir-proceso"]
        }
      ],
      soundscape: "terminal",
      difficulty: 385,
      exercises: [
        {
          kind: "mc",
          id: "req-mejorar-5-e1",
          prompt: "¿Cuándo hay que medir por primera vez?",
          options: [
            "Un año después del cambio",
            "Cuando alguien se queje",
            "Antes de hacer el cambio",
            "Solo si el cambio sale mal"
          ],
          correctIndex: 2,
          explanation: "Sin el punto de partida no hay comparación. El error típico es acordarse de medir cuando ya se cambió todo.",
          concept: "medir-proceso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-5-e2",
          prompt: "Se premia cerrar muchos reclamos por día. Suben los cerrados y también las quejas. ¿Qué pasó?",
          options: [
            "La gente se queja por costumbre",
            "Hay que premiar todavía más",
            "Los reclamos se cuentan dos veces",
            "Se cierran sin resolverse"
          ],
          correctIndex: 3,
          explanation: "Se cuidó el número y no a la persona. El error típico es festejar la medida sin mirar para qué se había puesto.",
          concept: "medir-proceso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-mejorar-5-e3",
          prompt: "La necesidad era que los pacientes esperen menos. ¿Qué medís?",
          options: [
            "La cantidad de sillas de la sala",
            "Los minutos entre llegar y ser atendido",
            "Los turnos anotados en total",
            "Las páginas que tiene el sistema"
          ],
          correctIndex: 1,
          explanation: "Es justo lo que se quería mejorar. El error típico es medir lo que es fácil de contar.",
          concept: "medir-proceso",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-mejorar-5-e4",
          prompt: "Ordená para saber si un cambio sirvió:",
          steps: [
            "Medir cuánto se espera hoy",
            "Hacer el cambio",
            "Medir otra vez de la misma forma",
            "Comparar los dos números"
          ],
          explanation: "Hay que medir igual antes y después. El error típico es acordarse de medir cuando el cambio ya está hecho.",
          concept: "medir-proceso",
          requires: []
        }
      ]
    }
  ]
};
