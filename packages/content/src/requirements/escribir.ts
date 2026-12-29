import type { Topic } from "@learn/shared";

/** Escribirlos bien */
export const reqEscribir: Topic = {
  id: "req-escribir",
  title: "Escribirlos bien",
  description: "Frases que todos entienden igual.",
  lessons: [
    {
      id: "req-escribir-1",
      title: "Palabras que engañan",
      summary: "Una frase ambigua se puede entender de varias maneras.",
      cards: [
        {
          title: "Tres personas, tres ideas",
          text: "\"Rápido\", \"fácil\", \"seguro\", \"muchos\": cada uno imagina otra cosa. Una frase que se entiende de varias formas es ambigua.",
          visual: "vague-to-clear",
          teaches: ["ambiguedad", "medible"]
        },
        {
          title: "También el resto de la frase",
          text: "\"Avisar al cliente y al vendedor si cancela\": ¿si cancela quién? Conviene repetir el nombre: \"si el cliente cancela\".",
          teaches: ["ambiguedad"]
        },
        {
          title: "La prueba del compañero",
          text: "Dale la frase a dos personas y pediles que te cuenten qué construirían. Si no coinciden, la frase todavía no está.",
          teaches: ["ambiguedad"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 361,
      exercises: [
        {
          kind: "mc",
          id: "req-escribir-1-e1",
          prompt: "¿Cuál de estas frases es ambigua?",
          options: [
            "Mostrar los pedidos recientes",
            "Mostrar los pedidos de hoy",
            "Mostrar los últimos 10 pedidos",
            "Mostrar los pedidos sin pagar"
          ],
          correctIndex: 0,
          explanation: "¿Recientes es de hoy, de la semana o del mes? El error típico es no verla porque a uno le parece obvia.",
          concept: "ambiguedad",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-1-e2",
          prompt: "\"El profesor le avisa al alumno cuando falta.\" ¿Qué hay que aclarar?",
          options: [
            "Quién manda el aviso",
            "Qué es un alumno",
            "Quién es el que falta",
            "Si existe un profesor"
          ],
          correctIndex: 2,
          explanation: "Puede faltar cualquiera de los dos. El error típico es leerla con la versión que uno ya tiene en la cabeza.",
          concept: "ambiguedad",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-escribir-1-e3",
          prompt: "Completá para que quede una sola forma de entenderla:",
          codeTemplate: ["Enviar un recordatorio", "___ antes del turno."],
          blanks: [
            {
              options: ["un poco", "con tiempo", "24 horas"],
              correctIndex: 2
            }
          ],
          explanation: "24 horas es igual para todos. El error típico es usar palabras cómodas como \"un poco\", que cada uno mide distinto.",
          concept: "ambiguedad",
          requires: []
        }
      ]
    },
    {
      id: "req-escribir-2",
      title: "Que se pueda medir",
      summary: "Si se puede medir, se puede saber si se cumplió.",
      cards: [
        {
          title: "Un número o un sí",
          text: "\"Carga rápido\" no se puede comprobar. \"Carga en 3 segundos o menos\" sí. Si no hay número, que haya un sí o no claro.",
          visual: "vague-to-clear",
          teaches: ["medible"]
        },
        {
          title: "En qué condiciones",
          text: "¿3 segundos con cuánta gente? ¿Con qué conexión? Un número sin condiciones se discute igual que \"rápido\".",
          teaches: ["medible"]
        },
        {
          title: "Elegir bien el número",
          text: "No inventes 1 segundo porque suena bien: cada mejora cuesta. Preguntá qué pasa si tarda 5, y si alguien lo notaría.",
          teaches: ["medible"]
        }
      ],
      soundscape: "engine",
      difficulty: 362,
      exercises: [
        {
          kind: "mc",
          id: "req-escribir-2-e1",
          prompt: "¿Cuál se puede comprobar sin discutir?",
          options: [
            "Las búsquedas tardan lo menos posible",
            "Las búsquedas son realmente rápidas",
            "Nadie se queja de las búsquedas",
            "El 95 % de las búsquedas tarda menos de 2 s"
          ],
          correctIndex: 3,
          explanation: "Se mide y se sabe. El error típico es usar \"lo menos posible\", que nunca se termina de cumplir.",
          concept: "medible",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-2-e2",
          prompt: "\"Tiene que ser fácil de usar.\" ¿Cómo lo hacés medible?",
          options: [
            "Todos los botones tienen que ser grandes",
            "Alguien nuevo hace un pedido en 3 minutos sin ayuda",
            "La pantalla tiene que ser muy intuitiva",
            "El manual tiene que explicar cada botón"
          ],
          correctIndex: 1,
          explanation: "Es una prueba que se puede hacer con una persona. El error típico es cambiar una palabra vaga por otra, como \"intuitiva\".",
          concept: "medible",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-2-e3",
          prompt: "¿Qué le falta a \"responde en 2 segundos\"?",
          options: [
            "Decir quién programó la respuesta",
            "Escribir el número con letras",
            "Decir con cuánta gente usándolo a la vez",
            "Agregar que además sea seguro"
          ],
          correctIndex: 2,
          explanation: "Con diez personas puede cumplir y con mil, no. El error típico es dar un número sin sus condiciones.",
          concept: "medible",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-escribir-2-e4",
          prompt: "Completá para que se pueda comprobar:",
          codeTemplate: ["La batería dura", "___ con uso normal"],
          blanks: [
            {
              options: ["bastante", "8 horas", "lo suficiente"],
              correctIndex: 1
            }
          ],
          explanation: "Se puede medir con un reloj. El error típico es elegir una palabra que suena bien y no tiene medida.",
          concept: "medible",
          requires: []
        }
      ]
    },
    {
      id: "req-escribir-3",
      title: "Uno por vez",
      summary: "Cada requerimiento dice una sola cosa.",
      cards: [
        {
          title: "El \"y\" que esconde dos",
          text: "\"Permite buscar y exportar a planilla\" son dos. Si se hace solo la mitad, ¿está cumplido? No hay forma de contestar.",
          teaches: ["requerimiento-atomico"]
        },
        {
          title: "Separarlos ayuda",
          text: "Por separado se puede hacer uno ahora y otro después, probarlos sin mezclar y saber exactamente qué falta.",
          visual: "problem-breakdown",
          teaches: ["requerimiento-atomico"]
        },
        {
          title: "Con un número propio",
          text: "R1, R2, R3. Un número permite hablar de uno sin confundirse: \"R2 cambió\" es más claro que \"eso que dijimos de los avisos\".",
          teaches: ["requerimiento-atomico"]
        }
      ],
      soundscape: "terminal",
      difficulty: 363,
      exercises: [
        {
          kind: "mc",
          id: "req-escribir-3-e1",
          prompt: "¿Cuántos requerimientos hay en \"registrar al socio, cobrarle y mandarle el carnet\"?",
          options: ["3", "1", "2", "4"],
          correctIndex: 0,
          explanation: "Registrar, cobrar y mandar son tres cosas que se hacen y se prueban aparte. El error típico es contar frases en vez de acciones.",
          concept: "requerimiento-atomico",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-3-e2",
          prompt: "¿Cuál está bien separado?",
          options: [
            "El socio cancela y recupera la clase",
            "El socio puede cancelar una clase",
            "El socio reserva, cancela o cambia clases",
            "El socio cancela y el profe recibe un aviso"
          ],
          correctIndex: 1,
          explanation: "Dice una sola cosa. El error típico es juntar lo que suele pasar seguido, aunque se pruebe por separado.",
          concept: "requerimiento-atomico",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-3-e3",
          prompt: "¿Para qué sirve ponerle un número a cada requerimiento?",
          options: [
            "Para saber cuál es más importante",
            "Para saber cuántos días lleva",
            "Para que parezca más formal",
            "Para nombrarlo sin confundirlo con otro"
          ],
          correctIndex: 3,
          explanation: "Es un nombre corto y único. El error típico es leer el número como una prioridad.",
          concept: "requerimiento-atomico",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-escribir-3-e4",
          prompt: "\"El socio puede pagar la cuota y ver sus pagos\" se separa en dos. Completá el segundo:",
          codeTemplate: ["R1: El socio puede pagar la cuota", "R2: El socio puede ___"],
          blanks: [
            {
              options: ["ver sus pagos", "pagar y ver sus pagos", "pagar otra cuota"],
              correctIndex: 0
            }
          ],
          explanation: "Cada uno dice una sola cosa. El error típico es arrastrar la primera parte al segundo.",
          concept: "requerimiento-atomico",
          requires: []
        }
      ]
    },
    {
      id: "req-escribir-4",
      title: "Qué, no cómo",
      summary: "Un requerimiento dice qué tiene que pasar y deja libre el cómo.",
      cards: [
        {
          title: "Dejá la puerta abierta",
          text: "\"Elegir la fecha en un calendario de tres columnas\" ya decidió la pantalla. \"Elegir una fecha disponible\" deja buscar la mejor forma.",
          visual: "black-box",
          teaches: ["que-no-como"]
        },
        {
          title: "A veces el cómo es obligatorio",
          text: "Si la ley pide un formato, o ya existe un sistema con el que hay que conectarse, eso sí se escribe. Es una restricción, no un gusto.",
          teaches: ["que-no-como"]
        },
        {
          title: "Cómo darte cuenta",
          text: "Preguntá \"¿y si lo hiciéramos de otra manera, serviría?\". Si la respuesta es sí, escribiste un cómo.",
          teaches: ["que-no-como"]
        }
      ],
      soundscape: "machine",
      difficulty: 364,
      exercises: [
        {
          kind: "mc",
          id: "req-escribir-4-e1",
          prompt: "¿Cuál dice qué sin meterse en el cómo?",
          options: [
            "La persona puede recuperar su cuenta",
            "Un botón rojo abre una ventana de ayuda",
            "La clave se guarda en una tabla aparte",
            "Una lista de tres columnas muestra las claves"
          ],
          correctIndex: 0,
          explanation: "Hay varias maneras de lograrlo. El error típico es describir la pantalla que uno ya imaginó.",
          concept: "que-no-como",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-4-e2",
          prompt: "¿En cuál caso el cómo sí va escrito?",
          options: [
            "A la dueña le gustan los botones redondos",
            "El programador prefiere cierto lenguaje",
            "La ley exige la factura en un formato exacto",
            "Otra app lo resuelve con un menú"
          ],
          correctIndex: 2,
          explanation: "Es una obligación que viene de afuera. El error típico es escribir gustos como si fueran restricciones.",
          concept: "que-no-como",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-escribir-4-e3",
          prompt: "Completá sin decidir la pantalla:",
          codeTemplate: ["El cliente puede", "___."],
          blanks: [
            {
              options: [
                "tocar el lápiz azul de arriba",
                "cambiar la dirección de entrega",
                "abrir la ventana de tres pestañas"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Dice qué logra la persona. El error típico es escribir en qué lugar toca.",
          concept: "que-no-como",
          requires: []
        }
      ]
    },
    {
      id: "req-escribir-5",
      title: "Revisar antes de entregar",
      summary: "Una lista corta de preguntas encuentra muchos problemas a tiempo.",
      cards: [
        {
          title: "Cinco preguntas",
          text: "¿Se entiende de una sola forma? ¿Se puede comprobar? ¿Dice una sola cosa? ¿Dice qué y no cómo? ¿Alguien lo necesita?",
          visual: "vague-to-clear",
          teaches: ["revisar-requerimiento"]
        },
        {
          title: "Buscar contradicciones",
          text: "R3: \"cualquiera ve el stock\". R9: \"solo el encargado ve el stock\". Por separado están bien; juntos no pueden cumplirse.",
          teaches: ["revisar-requerimiento"]
        },
        {
          title: "Leer en voz alta",
          text: "Leelos con alguien que haga el trabajo. Las caras raras son datos.",
          teaches: ["revisar-requerimiento"]
        }
      ],
      soundscape: "memory",
      difficulty: 365,
      exercises: [
        {
          kind: "mc",
          id: "req-escribir-5-e1",
          prompt: "\"El sistema será seguro, rápido y con botones azules.\" ¿Qué hay que corregir?",
          options: [
            "Nada, está bien escrito",
            "Solo el color de los botones",
            "Solo la palabra \"rápido\"",
            "Varias cosas a la vez"
          ],
          correctIndex: 3,
          explanation: "Es ambiguo, no se mide, junta tres cosas y decide el color. El error típico es corregir lo primero que se ve y seguir.",
          concept: "revisar-requerimiento",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-5-e2",
          prompt: "R1: \"guardar los datos para siempre\". R5: \"borrar los datos si el cliente lo pide\". ¿Qué hay?",
          options: [
            "Un requerimiento repetido dos veces",
            "Una contradicción que hay que resolver",
            "Dos ideas que no se relacionan",
            "Dos pedidos juntos en una sola frase"
          ],
          correctIndex: 1,
          explanation: "No se pueden cumplir los dos como están. El error típico es leerlos por separado y no ver el choque.",
          concept: "revisar-requerimiento",
          requires: []
        },
        {
          kind: "mc",
          id: "req-escribir-5-e3",
          prompt: "¿Con quién conviene leer en voz alta la lista de requerimientos?",
          options: [
            "Con quien la escribió, a solas",
            "Con alguien que no conoce el tema",
            "Con alguien que hace ese trabajo",
            "Con nadie, para no perder tiempo"
          ],
          correctIndex: 2,
          explanation: "Quien hace el trabajo nota lo que falta. El error típico es revisarla solo entre programadores.",
          concept: "revisar-requerimiento",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-escribir-5-e4",
          prompt: "Ordená cómo revisar una lista, de lo más chico a lo más grande:",
          steps: [
            "Leer cada requerimiento por separado",
            "Comparar unos con otros para ver si chocan",
            "Leer la lista completa con quien hace el trabajo"
          ],
          explanation: "Cada uno, después entre ellos, y al final todo con otra persona. El error típico es revisar uno y no volver a mirar los demás.",
          concept: "revisar-requerimiento",
          requires: []
        }
      ]
    }
  ]
};
