import type { Topic } from "@learn/shared";

/** Qué es un requerimiento */
export const reqQueEs: Topic = {
  id: "req-que-es",
  title: "Qué es un requerimiento",
  description: "Lo que un sistema tiene que cumplir para servirle a alguien.",
  lessons: [
    {
      id: "req-que-es-1",
      title: "Antes de programar",
      summary: "Un requerimiento dice qué tiene que cumplir el sistema para ayudar a alguien.",
      cards: [
        {
          title: "Construir lo equivocado",
          text: "Un programa puede andar perfecto y no servirle a nadie. Pasa cuando se empieza por el código sin preguntar qué hacía falta.",
          teaches: ["requerimiento"]
        },
        {
          title: "Qué es",
          text: "Un requerimiento es algo que el sistema tiene que hacer o cumplir. \"Avisar un día antes del turno\" es uno.",
          visual: "input-process-output",
          teaches: ["requerimiento"]
        },
        {
          title: "No es una idea suelta",
          text: "\"Estaría bueno que sea moderno\" no dice qué hacer. Un requerimiento se puede cumplir o no cumplir, y alguien puede comprobarlo.",
          teaches: ["requerimiento"]
        }
      ],
      soundscape: "orbit",
      difficulty: 351,
      exercises: [
        {
          kind: "mc",
          id: "req-que-es-1-e1",
          prompt: "¿Cuál de estas frases es un requerimiento?",
          options: [
            "La biblioteca queda en el centro",
            "El socio puede renovar un libro desde su casa",
            "Los libros son muy importantes",
            "Nos gustaría algo lindo y moderno"
          ],
          correctIndex: 1,
          explanation: "Dice algo que el sistema permite y que se puede comprobar. El error típico es tomar un deseo general como si fuera un pedido claro.",
          concept: "requerimiento",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-1-e2",
          prompt: "Un equipo programó tres meses y nadie usa el sistema. ¿Qué faltó probablemente?",
          options: [
            "Escribir más líneas de código",
            "Usar una computadora más nueva",
            "Trabajar un mes más en lo mismo",
            "Averiguar qué necesitaba la gente"
          ],
          correctIndex: 3,
          explanation: "Sin saber qué hacía falta, hacer más de lo mismo no ayuda. El error típico es buscar el problema solo en el código.",
          concept: "requerimiento",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-que-es-1-e3",
          prompt: "Completá el requerimiento para que diga qué tiene que hacer el sistema:",
          codeTemplate: ["El sistema tiene que ___", "cuando falte un día para el turno."],
          blanks: [
            {
              options: ["ser muy bueno", "avisar al paciente", "estar bien hecho"],
              correctIndex: 1
            }
          ],
          explanation: "Avisar es una acción que se puede comprobar. El error típico es escribir una cualidad como \"bueno\", que cada uno entiende distinto.",
          concept: "requerimiento",
          requires: []
        }
      ]
    },
    {
      id: "req-que-es-2",
      title: "El problema y la solución",
      summary: "La gente suele pedir una solución; tu trabajo es encontrar el problema.",
      cards: [
        {
          title: "\"Necesito un botón\"",
          text: "Un botón es una solución. ¿Qué problema resuelve? Quizá alcance con un aviso. En el dibujo, \"feature\" es una palabra en inglés: una parte del programa que la persona usa.",
          visual: "need-to-feature",
          teaches: ["problema-solucion", "feature"]
        },
        {
          title: "Preguntar qué pasa hoy",
          text: "\"¿Qué hacés ahora cuando eso ocurre?\" lleva al problema. \"¿De qué color lo querés?\" lleva a la solución antes de tiempo.",
          teaches: ["problema-solucion"]
        },
        {
          title: "Varios caminos",
          text: "Si tenés claro el problema, aparecen varias soluciones y podés elegir la más simple. Si solo tenés la solución, no hay nada que elegir.",
          teaches: ["problema-solucion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 352,
      exercises: [
        {
          kind: "mc",
          id: "req-que-es-2-e1",
          prompt: "\"Quiero una planilla compartida: ayer llegaron dos pacientes a la misma hora.\" ¿Cuál es el problema de fondo?",
          options: [
            "Se da el mismo turno dos veces",
            "Falta una planilla compartida",
            "La planilla actual es muy fea",
            "No hay suficientes computadoras"
          ],
          correctIndex: 0,
          explanation: "La planilla es la solución que imaginó. El error típico es repetir el pedido creyendo que ya es el problema.",
          concept: "problema-solucion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-2-e2",
          prompt: "Una clienta pide: \"poné un botón para exportar\". ¿Qué le preguntás primero?",
          options: [
            "¿De qué tamaño lo querés?",
            "¿En qué esquina lo pongo?",
            "¿Qué hacés con esos datos después?",
            "¿Para cuándo lo necesitás?"
          ],
          correctIndex: 2,
          explanation: "Quizá los copia a mano en otro lado, y eso se puede evitar. El error típico es discutir el botón antes de entender para qué.",
          concept: "problema-solucion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-2-e3",
          prompt: "¿Cuál de estas frases describe un problema y no una solución?",
          options: [
            "Hay que hacer una aplicación",
            "Conviene comprar otro sistema",
            "Agreguemos una pantalla de mapas",
            "Los pedidos llegan con la dirección mal"
          ],
          correctIndex: 3,
          explanation: "Cuenta algo que pasa y molesta. El error típico es arrancar por lo que se va a construir.",
          concept: "problema-solucion",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-que-es-2-e4",
          prompt: "Ordená cómo conviene avanzar cuando alguien pide una solución:",
          steps: [
            "Escuchar el pedido",
            "Preguntar qué problema tiene hoy",
            "Pensar varias soluciones para ese problema",
            "Elegir la más simple que lo resuelva"
          ],
          explanation: "Primero se escucha y se entiende, después se inventa y al final se elige. El error típico es elegir antes de conocer el problema.",
          concept: "problema-solucion",
          requires: []
        }
      ]
    },
    {
      id: "req-que-es-3",
      title: "Las personas detrás",
      summary: "Los interesados son todos los que usan, pagan o reciben los efectos del sistema.",
      cards: [
        {
          title: "No hay un solo usuario",
          text: "En un sistema de turnos están el paciente, la recepcionista, el médico y quien lo paga. Cada uno necesita algo distinto.",
          visual: "boundary-environment",
          teaches: ["interesados"]
        },
        {
          title: "Se llaman interesados",
          text: "Un interesado es alguien a quien el sistema le cambia algo. Algunos ni siquiera lo tocan, como quien recibe un informe.",
          teaches: ["interesados"]
        },
        {
          title: "Cuando no coinciden",
          text: "El médico quiere turnos largos; la clínica, más turnos por día. No lo resolvés vos solo: lo ponés sobre la mesa y se decide.",
          teaches: ["interesados"]
        }
      ],
      soundscape: "network",
      difficulty: 353,
      exercises: [
        {
          kind: "mc",
          id: "req-que-es-3-e1",
          prompt: "En una app de comidas, ¿cuál es un interesado que casi nunca abre la app?",
          options: [
            "La persona que pide la comida",
            "La oficina que paga los impuestos del local",
            "El repartidor que ve la dirección",
            "La cocinera que mira los pedidos"
          ],
          correctIndex: 1,
          explanation: "Recibe los números de las ventas sin usar la app. El error típico es contar solo a quienes tocan la pantalla.",
          concept: "interesados",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-3-e2",
          prompt: "Solo hablaste con la dueña del gimnasio. ¿Qué riesgo hay?",
          options: [
            "Que la dueña no sepa el nombre del local",
            "Que el sistema quede demasiado simple",
            "No saber qué necesitan socios y profes",
            "Que los socios paguen dos veces"
          ],
          correctIndex: 2,
          explanation: "Quien paga no siempre es quien usa. El error típico es creer que la persona que contrata conoce todos los detalles.",
          concept: "interesados",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-3-e3",
          prompt: "Dos áreas piden cosas contrarias. ¿Qué conviene hacer?",
          options: [
            "Juntarlas y que se decida a la vista",
            "Hacerle caso a la que habló primero",
            "Elegir en secreto la más fácil",
            "Hacer las dos sin avisar a nadie"
          ],
          correctIndex: 0,
          explanation: "La decisión no es del programador y tiene que quedar clara. El error típico es resolverlo en silencio y que alguien se entere al final.",
          concept: "interesados",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-que-es-3-e4",
          prompt: "Completá con alguien a quien el sistema de un estacionamiento también le cambia algo:",
          codeTemplate: [
            "Lo usan: conductores y empleados",
            "Recibe los números sin usarlo: ___"
          ],
          blanks: [
            {
              options: ["el auto", "la dueña", "la barrera"],
              correctIndex: 1
            }
          ],
          explanation: "La dueña decide con esos números aunque no toque el sistema. El error típico es nombrar una cosa: los interesados son personas o áreas.",
          concept: "interesados",
          requires: []
        }
      ]
    },
    {
      id: "req-que-es-4",
      title: "Qué hace y con qué calidad",
      summary: "Unos dicen qué hace el sistema; otros, con qué calidad.",
      cards: [
        {
          title: "Dos clases",
          text: "Funcional: algo que el sistema hace, como \"permite cancelar\". No funcional: cómo tiene que ser, como \"funciona sin internet\".",
          teaches: ["req-funcional", "req-no-funcional"]
        },
        {
          title: "Un auto",
          text: "Funcional: frena, dobla, toca bocina. No funcional: frena en 40 metros, gasta poco, es seguro. Los dos importan.",
          visual: "input-process-output",
          teaches: ["req-funcional", "req-no-funcional"]
        },
        {
          title: "Los que nadie dice",
          text: "La gente cuenta lo que quiere hacer y se olvida de lo demás: cuántos lo usan a la vez, qué tan rápido, quién puede ver los datos. Preguntalo vos.",
          teaches: ["req-no-funcional"]
        }
      ],
      soundscape: "machine",
      difficulty: 354,
      exercises: [
        {
          kind: "mc",
          id: "req-que-es-4-e1",
          prompt: "¿Cuál es un requerimiento funcional?",
          options: [
            "La página abre en 2 segundos",
            "El alumno puede ver sus notas",
            "Lo pueden usar 500 personas a la vez",
            "Funciona en teléfonos viejos"
          ],
          correctIndex: 1,
          explanation: "Es algo que se hace con el sistema. El error típico es confundirlo con qué tan rápido o seguro tiene que ser.",
          concept: "req-funcional",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-4-e2",
          prompt: "¿Cuál es un requerimiento no funcional?",
          options: [
            "Permite buscar por nombre",
            "Envía el resumen cada lunes",
            "Muestra los últimos tres pedidos",
            "Tiene que poder usarse con una sola mano"
          ],
          correctIndex: 3,
          explanation: "Dice cómo tiene que ser usarlo, no qué hace. El error típico es pensar que \"no funcional\" quiere decir que no funciona.",
          concept: "req-no-funcional",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-4-e3",
          prompt: "Una app anda bien con 10 personas y se cae el día del estreno. ¿Qué no se preguntó?",
          options: [
            "Cuánta gente la iba a usar a la vez",
            "Qué nombre iba a tener",
            "Qué botones necesitaba",
            "En qué ciudad se iba a usar"
          ],
          correctIndex: 0,
          explanation: "Es una calidad que nadie dijo en voz alta. El error típico es anotar solo lo que la app hace.",
          concept: "req-no-funcional",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-que-es-4-e4",
          prompt: "Completá para que sea no funcional:",
          codeTemplate: ["El sistema muestra el mapa", "___."],
          blanks: [
            {
              options: [
                "en menos de 3 segundos",
                "de la ciudad elegida",
                "con los locales abiertos"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Dice con qué rapidez, no qué muestra. El error típico es agregar más detalle de lo que hace.",
          concept: "req-no-funcional",
          requires: []
        }
      ]
    },
    {
      id: "req-que-es-5",
      title: "De la necesidad a la feature",
      summary: "Una feature es una parte del programa que resuelve un requerimiento.",
      cards: [
        {
          title: "La palabra",
          text: "Feature es una palabra en inglés que se usa mucho: una capacidad del programa que la persona puede usar. \"Buscar por foto\" es una feature.",
          visual: "need-to-feature",
          teaches: ["feature"]
        },
        {
          title: "No es lo mismo",
          text: "El requerimiento dice qué hace falta. La feature es lo que se construye. Un requerimiento puede necesitar varias features.",
          teaches: ["feature"]
        },
        {
          title: "La pregunta que ordena",
          text: "De cada feature: ¿qué necesidad resuelve? Si nadie sabe contestar, conviene no construirla.",
          teaches: ["feature"]
        }
      ],
      soundscape: "terminal",
      difficulty: 355,
      exercises: [
        {
          kind: "mc",
          id: "req-que-es-5-e1",
          prompt: "\"Las personas con poca vista tienen que poder leer.\" ¿Cuál sería una feature para eso?",
          options: [
            "Que la letra es importante",
            "Que mucha gente usa anteojos",
            "Un botón que agranda la letra",
            "Que hoy leen con dificultad"
          ],
          correctIndex: 2,
          explanation: "Es algo que se construye y se usa. El error típico es repetir el problema con otras palabras.",
          concept: "feature",
          requires: []
        },
        {
          kind: "mc",
          id: "req-que-es-5-e2",
          prompt: "Nadie sabe para qué sirve una feature que está en la lista. ¿Qué hacés?",
          options: [
            "Construirla primero, por las dudas",
            "Dejarla para el último día",
            "Ponerle un nombre más claro",
            "Averiguar qué necesidad resuelve"
          ],
          correctIndex: 3,
          explanation: "Sin necesidad, es trabajo que no ayuda a nadie. El error típico es hacerla porque ya estaba escrita.",
          concept: "feature",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-que-es-5-e3",
          prompt: "Ordená del origen a lo que se construye:",
          steps: [
            "La gente llega y no hay lugar",
            "El sistema tiene que permitir reservar antes",
            "El botón \"Reservar mesa\""
          ],
          explanation: "Va de la necesidad al requerimiento y de ahí a la feature. El error típico es empezar por el botón y buscarle una excusa después.",
          concept: "feature",
          requires: []
        }
      ]
    }
  ]
};
