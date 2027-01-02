import type { Topic } from "@learn/shared";

/** Averiguar qué hace falta */
export const reqLevantar: Topic = {
  id: "req-levantar",
  title: "Averiguar qué hace falta",
  description: "Preguntar, mirar y confirmar.",
  lessons: [
    {
      id: "req-levantar-1",
      title: "Conversar con quien sabe",
      summary: "Una entrevista busca entender cómo trabaja la persona, no venderle una idea.",
      cards: [
        {
          title: "Vos escuchás",
          text: "En una buena entrevista la otra persona habla casi todo el tiempo. Tu trabajo es preguntar, escuchar y anotar.",
          visual: "input-process-output",
          teaches: ["entrevista"]
        },
        {
          title: "Prepararla",
          text: "Antes de ir: con quién hablás, qué querés entender y cinco o seis preguntas. Durante: anotar sus palabras, no las tuyas.",
          teaches: ["entrevista"]
        },
        {
          title: "Pedir un ejemplo",
          text: "\"Contame la última vez que pasó\" da datos reales. \"¿Qué hacés normalmente?\" suele traer una versión prolija que no siempre es cierta.",
          teaches: ["entrevista"]
        }
      ],
      soundscape: "network",
      difficulty: 456,
      exercises: [
        {
          kind: "mc",
          id: "req-levantar-1-e1",
          prompt: "¿Qué pregunta trae más información real?",
          options: [
            "¿Las devoluciones andan bien, no?",
            "¿Me contás cómo fue la última devolución?",
            "¿Te gustaría un sistema mejor?",
            "¿Usarías una app para esto?"
          ],
          correctIndex: 1,
          explanation: "Un caso concreto trae pasos, problemas y excepciones. El error típico es preguntar algo que se contesta con un \"sí\" de compromiso.",
          concept: "entrevista",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-1-e2",
          prompt: "La persona explica algo y vos ya imaginaste la solución. ¿Qué hacés?",
          options: [
            "Contársela y ver si le gusta",
            "Cortar la entrevista e irte a programar",
            "Seguir escuchando y anotarla para después",
            "Corregir lo que está diciendo"
          ],
          correctIndex: 2,
          explanation: "Todavía falta entender. El error típico es presentar tu idea y que la charla pase a ser sobre ella.",
          concept: "entrevista",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-levantar-1-e3",
          prompt: "Ordená una entrevista de principio a fin:",
          steps: [
            "Elegir con quién hablar y qué entender",
            "Contarle a la persona para qué es la charla",
            "Preguntar y anotar sus palabras",
            "Repasar juntos lo anotado antes de irse"
          ],
          explanation: "Se prepara, se explica, se escucha y se repasa. El error típico es irse sin repasar y descubrir después que entendiste otra cosa.",
          concept: "entrevista",
          requires: []
        }
      ]
    },
    {
      id: "req-levantar-2",
      title: "Preguntas que abren",
      summary: "Una pregunta abierta deja que la persona cuente; una cerrada pide sí o no.",
      cards: [
        {
          title: "Abrir o confirmar",
          text: "\"¿Qué pasa cuando falta un producto?\" abre. \"¿Avisás al cliente?\" cierra. Primero se abre para descubrir, después se cierra para confirmar.",
          teaches: ["preguntas-abiertas"]
        },
        {
          title: "No metas la respuesta",
          text: "\"¿No sería mejor hacerlo por correo?\" ya trae tu opinión. La mayoría contesta que sí por amabilidad, y vos no aprendiste nada.",
          teaches: ["preguntas-abiertas"]
        },
        {
          title: "El silencio ayuda",
          text: "Después de una respuesta, esperá un poco. Muchas veces lo más importante llega en la segunda frase: \"bueno, salvo los viernes...\".",
          visual: "feedback-loop",
          teaches: ["preguntas-abiertas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 457,
      exercises: [
        {
          kind: "mc",
          id: "req-levantar-2-e1",
          prompt: "¿Cuál es una pregunta abierta?",
          options: [
            "¿Qué hacés cuando un cliente no contesta?",
            "¿Llamás dos veces al cliente?",
            "¿El cliente contesta rápido?",
            "¿Preferís llamar o escribir?"
          ],
          correctIndex: 0,
          explanation: "No se contesta con una palabra. El error típico es creer que ofrecer dos opciones ya es abrir.",
          concept: "preguntas-abiertas",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-2-e2",
          prompt: "¿Qué tiene de malo \"¿No te parece que la planilla es incómoda?\"?",
          options: [
            "Es demasiado larga para una charla",
            "Empuja a contestar lo que vos pensás",
            "No menciona ningún sistema nuevo",
            "Solo la entiende quien programa"
          ],
          correctIndex: 1,
          explanation: "La opinión ya viene adentro. El error típico es pensar que un \"sí\" a esa pregunta es un dato.",
          concept: "preguntas-abiertas",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-2-e3",
          prompt: "Ya entendiste el proceso y querés asegurarte de un detalle. ¿Qué usás?",
          options: [
            "Otra entrevista completa",
            "Una pregunta con tu opinión",
            "Ninguna, mejor suponerlo",
            "Una pregunta cerrada"
          ],
          correctIndex: 3,
          explanation: "Para confirmar, un sí o un no es justo lo que necesitás. El error típico es creer que las cerradas son siempre malas.",
          concept: "preguntas-abiertas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-levantar-2-e4",
          prompt: "Convertí la pregunta cerrada en una abierta. Completá:",
          codeTemplate: [
            "Cerrada: ¿Se rompen los envíos?",
            "Abierta: ___ cuando un envío llega roto?"
          ],
          blanks: [
            {
              options: ["¿Qué pasa", "¿Es malo", "¿Hay quejas"],
              correctIndex: 0
            }
          ],
          explanation: "\"¿Qué pasa...?\" invita a contar. El error típico es cambiar las palabras y que igual se conteste con un sí.",
          concept: "preguntas-abiertas",
          requires: []
        }
      ]
    },
    {
      id: "req-levantar-3",
      title: "Mirar cómo se trabaja",
      summary: "Lo que la gente hace no siempre es lo que cuenta.",
      cards: [
        {
          title: "Una hora al lado",
          text: "Sentate una hora con quien hace el trabajo. Vas a ver papelitos pegados, planillas propias y atajos que nadie menciona.",
          visual: "black-box",
          teaches: ["observacion"]
        },
        {
          title: "Los papelitos hablan",
          text: "Un cartel que dice \"ojo, guardar dos veces\" señala algo que el sistema actual no resuelve. Ahí puede haber un requerimiento escondido.",
          teaches: ["observacion"]
        },
        {
          title: "Con permiso y sin juzgar",
          text: "Pedí permiso, explicá que mirás el trabajo y no a la persona, y no la corrijas. Si se siente evaluada, va a actuar.",
          teaches: ["observacion"]
        }
      ],
      soundscape: "machine",
      difficulty: 458,
      exercises: [
        {
          kind: "mc",
          id: "req-levantar-3-e1",
          prompt: "La cajera anota cada venta en un cuaderno además del sistema. ¿Qué conviene averiguar primero?",
          options: [
            "Qué le da el cuaderno que el sistema no",
            "Cómo lograr que deje de usar el cuaderno",
            "Cuántas hojas lleva usadas este mes",
            "Quién le dio permiso para anotar aparte"
          ],
          correctIndex: 0,
          explanation: "Si alguien hace el trabajo dos veces, suele ser porque algo le falta. El error típico es corregir a la persona en vez de preguntar para qué lo usa.",
          concept: "observacion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-3-e2",
          prompt: "En la entrevista dijeron que el pedido se revisa siempre. Mirando, viste que con apuro no se revisa. ¿Qué anotás?",
          options: [
            "Solo lo que dijeron, que es lo oficial",
            "Solo lo que viste, y no decís nada",
            "Las dos cosas, y preguntás por la diferencia",
            "Nada, porque no coinciden"
          ],
          correctIndex: 2,
          explanation: "La diferencia es información: hay un problema cuando hay apuro. El error típico es quedarse con la versión más prolija.",
          concept: "observacion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-3-e3",
          prompt: "¿Qué conviene decir antes de ponerte a mirar?",
          options: [
            "Que después le vas a contar todo a su jefe",
            "Que haga el trabajo como dice el manual",
            "Que le vas a marcar lo que haga mal",
            "Que mirás cómo es el trabajo, no a la persona"
          ],
          correctIndex: 3,
          explanation: "Si se siente evaluada, cambia lo que hace. El error típico es no avisar para qué estás ahí.",
          concept: "observacion",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-levantar-3-e4",
          prompt: "Ordená una visita para mirar cómo se trabaja:",
          steps: [
            "Pedir permiso y explicar qué vas a mirar",
            "Observar sin corregir ni interrumpir",
            "Preguntar por lo que te llamó la atención",
            "Agradecer y contar qué vas a hacer con lo visto"
          ],
          explanation: "Primero el permiso, después mirar, y recién entonces preguntar. El error típico es interrumpir apenas algo parece raro.",
          concept: "observacion",
          requires: []
        }
      ]
    },
    {
      id: "req-levantar-4",
      title: "¿Por qué? ¿Y por qué?",
      summary: "Preguntar por qué varias veces lleva del síntoma a la causa.",
      cards: [
        {
          title: "Tirar del hilo",
          text: "Cada respuesta es el principio de otra pregunta. En cuatro o cinco pasos solés pasar del pedido a la causa.",
          visual: "five-whys",
          teaches: ["cinco-porques"]
        },
        {
          title: "Se llama los cinco porqués",
          text: "No tienen que ser cinco justos. Parás cuando llegás a algo que se puede cambiar y que explica lo anterior.",
          teaches: ["cinco-porques"]
        },
        {
          title: "Sin buscar culpables",
          text: "\"Porque Marta se equivoca\" no es una causa útil. ¿Por qué es fácil equivocarse ahí? Eso sí se puede arreglar.",
          teaches: ["cinco-porques"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 459,
      exercises: [
        {
          kind: "mc",
          id: "req-levantar-4-e1",
          prompt: "\"Los envíos llegan tarde.\" ¿Por qué? \"Salen tarde.\" ¿Cuál es la mejor pregunta que sigue?",
          options: [
            "¿Quién tiene la culpa?",
            "¿Por qué salen tarde?",
            "¿Compramos otro camión?",
            "¿Cuántos envíos hay por día?"
          ],
          correctIndex: 1,
          explanation: "Se sigue tirando del mismo hilo. El error típico es saltar a una solución o a un culpable en el segundo paso.",
          concept: "cinco-porques",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-4-e2",
          prompt: "¿Cuándo conviene dejar de preguntar por qué?",
          options: [
            "Siempre en la quinta pregunta",
            "Cuando aparece el nombre de alguien",
            "Al llegar a algo que se puede cambiar",
            "En la primera respuesta clara"
          ],
          correctIndex: 2,
          explanation: "La cantidad no importa, importa llegar a una causa útil. El error típico es contar hasta cinco como una receta.",
          concept: "cinco-porques",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-levantar-4-e3",
          prompt: "Ordená del pedido a la causa de fondo:",
          steps: [
            "Queremos contratar más gente para atender",
            "La atención telefónica no da abasto",
            "La mitad de las llamadas pregunta por el horario",
            "El horario no está en la página"
          ],
          explanation: "Cada línea contesta el porqué de la anterior, y la última se arregla en un rato. El error típico es quedarse en la primera y contratar.",
          concept: "cinco-porques",
          requires: []
        }
      ]
    },
    {
      id: "req-levantar-5",
      title: "Confirmar lo entendido",
      summary: "Repetir con tus palabras y escribirlo evita sorpresas.",
      cards: [
        {
          title: "\"Entonces, si entendí bien...\"",
          text: "Contale a la persona lo que entendiste y dejá que te corrija. Es el control más barato: corregir una frase cuesta segundos.",
          visual: "feedback-loop",
          teaches: ["confirmar-entendido"]
        },
        {
          title: "Por escrito y corto",
          text: "Después de la charla mandá un resumen de pocas líneas: qué entendiste, qué falta decidir y quién lo decide.",
          teaches: ["confirmar-entendido"]
        },
        {
          title: "Cuanto más tarde, más caro",
          text: "Un malentendido se arregla con una frase el primer día. Si aparece cuando está todo programado, hay que rehacer.",
          teaches: ["confirmar-entendido"]
        }
      ],
      soundscape: "memory",
      difficulty: 460,
      exercises: [
        {
          kind: "mc",
          id: "req-levantar-5-e1",
          prompt: "Terminó la reunión. ¿Qué conviene hacer ese mismo día?",
          options: [
            "Mandar un resumen y pedir que lo corrijan",
            "Empezar a programar mientras te acordás",
            "Guardar tus notas y esperar a que pregunten",
            "Llamar a otra reunión sobre lo mismo"
          ],
          correctIndex: 0,
          explanation: "Los errores aparecen cuando cuestan poco. El error típico es confiar en que los dos entendieron lo mismo.",
          concept: "confirmar-entendido",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-5-e2",
          prompt: "Al leer tu resumen, la persona dice: \"no, los sábados es distinto\". ¿Qué pasó?",
          options: [
            "El resumen fue una pérdida de tiempo",
            "La confirmación hizo su trabajo",
            "La persona cambió de opinión",
            "La entrevista no sirvió para nada"
          ],
          correctIndex: 1,
          explanation: "Apareció una excepción antes de programar. El error típico es vivirlo como un fracaso en vez de un ahorro.",
          concept: "confirmar-entendido",
          requires: []
        },
        {
          kind: "mc",
          id: "req-levantar-5-e3",
          prompt: "¿Qué tiene que estar sí o sí en el resumen de una entrevista?",
          options: [
            "La historia completa de la empresa",
            "Los nombres de las variables",
            "El color de cada pantalla",
            "Lo que falta decidir y quién lo decide"
          ],
          correctIndex: 3,
          explanation: "Las dudas abiertas sin dueño quedan abiertas para siempre. El error típico es anotar solo lo que ya está claro.",
          concept: "confirmar-entendido",
          requires: ["operadores-logicos"]
        },
        {
          kind: "fill_blank",
          id: "req-levantar-5-e4",
          prompt: "Completá el resumen con lo que evita que la duda quede sin dueño:",
          codeTemplate: [
            "Entendimos: se cancela hasta 2 horas antes",
            "Falta decidir: qué pasa con las señas",
            "Lo decide: ___"
          ],
          blanks: [
            {
              options: ["alguien del equipo", "se verá después", "Marta, el jueves"],
              correctIndex: 2
            }
          ],
          explanation: "Tiene nombre y fecha. El error típico es escribir \"alguien\", que en la práctica es nadie.",
          concept: "confirmar-entendido",
          requires: []
        }
      ]
    }
  ]
};
