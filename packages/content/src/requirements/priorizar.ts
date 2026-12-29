import type { Topic } from "@learn/shared";

/** Decidir qué va primero */
export const reqPriorizar: Topic = {
  id: "req-priorizar",
  title: "Decidir qué va primero",
  description: "No se puede todo a la vez, y está bien.",
  lessons: [
    {
      id: "req-priorizar-1",
      title: "No entra todo",
      summary: "El alcance dice qué se hace en esta entrega y qué no.",
      cards: [
        {
          title: "La valija",
          text: "Tiempo, gente y plata son una valija. Si metés algo más, algo tiene que salir. Pedir todo junto no la agranda.",
          visual: "boundary-environment",
          teaches: ["alcance"]
        },
        {
          title: "También se escribe el no",
          text: "\"Esta versión no incluye pagos\" evita semanas de malentendidos. Lo que queda afuera se anota igual que lo que entra.",
          teaches: ["alcance"]
        },
        {
          title: "No por ahora",
          text: "Decir que no es no a esta entrega, no para siempre. Queda en una lista y se vuelve a mirar.",
          teaches: ["alcance"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 391,
      exercises: [
        {
          kind: "mc",
          id: "req-priorizar-1-e1",
          prompt: "¿Para qué se escribe lo que NO se va a hacer?",
          options: [
            "Para que nadie lo espere en esta entrega",
            "Para que se note que faltó tiempo",
            "Para no hacerlo nunca más",
            "Para tener una lista más larga"
          ],
          correctIndex: 0,
          explanation: "Las expectativas calladas terminan en enojo. El error típico es callarlo y que se enteren el día de la entrega.",
          concept: "alcance",
          requires: ["operadores-logicos"]
        },
        {
          kind: "mc",
          id: "req-priorizar-1-e2",
          prompt: "Quedan 2 semanas, el plan está lleno y aparece un pedido nuevo importante. ¿Qué proponés?",
          options: [
            "Que entre y trabajar todas las noches",
            "Decir que sí y ver después",
            "Que entre y decidir juntos qué sale",
            "Decir que no sin escucharlo"
          ],
          correctIndex: 2,
          explanation: "La valija es la misma. El error típico es sumar sin sacar y no llegar con nada.",
          concept: "alcance",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-1-e3",
          prompt: "¿Qué es el alcance de una entrega?",
          options: [
            "Cuánta gente la va a usar",
            "Cuántos días faltan para entregarla",
            "Cuántas líneas de código tiene",
            "Qué incluye y qué queda afuera"
          ],
          correctIndex: 3,
          explanation: "Marca un límite. El error típico es pensarlo como el tamaño del público.",
          concept: "alcance",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-priorizar-1-e4",
          prompt: "Completá la parte que evita malentendidos:",
          codeTemplate: [
            "Esta versión incluye: reservar y cancelar",
            "Esta versión ___: pagos"
          ],
          blanks: [
            {
              options: ["quizás tenga", "casi incluye", "no incluye"],
              correctIndex: 2
            }
          ],
          explanation: "Lo que queda afuera se dice. El error típico es dejar un \"quizás\", que cada uno lee a su favor.",
          concept: "alcance",
          requires: []
        }
      ]
    },
    {
      id: "req-priorizar-2",
      title: "Cuánto sirve, cuánto cuesta",
      summary: "Se compara el valor de cada cosa con el esfuerzo que lleva.",
      cards: [
        {
          title: "Un cuadro de cuatro",
          text: "Mucho valor y poco esfuerzo: ya mismo. Mucho y mucho: planificarlo. Poco y poco: si sobra tiempo. Poco y mucho: no.",
          visual: "value-effort",
          teaches: ["valor-esfuerzo"]
        },
        {
          title: "Cada uno sabe una parte",
          text: "Quien pide sabe cuánto sirve. Quien construye sabe cuánto cuesta. Ninguno puede llenar el cuadro solo.",
          teaches: ["valor-esfuerzo"]
        },
        {
          title: "Son estimaciones",
          text: "No busques el número exacto. Alcanza con comparar: ¿esto cuesta más o menos que aquello? Comparar es más fácil que adivinar días.",
          teaches: ["valor-esfuerzo"]
        }
      ],
      soundscape: "engine",
      difficulty: 392,
      exercises: [
        {
          kind: "mc",
          id: "req-priorizar-2-e1",
          prompt: "Un cartel con el horario evita la mitad de las llamadas y lleva una hora. ¿En qué grupo va, según su valor y su esfuerzo?",
          options: ["Planificar", "Hacer ya", "Si sobra tiempo", "No hacer"],
          correctIndex: 1,
          explanation: "Sirve mucho y cuesta poco. El error típico es descartarlo porque es demasiado simple.",
          concept: "valor-esfuerzo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-2-e2",
          prompt: "¿Quién tiene que estimar el esfuerzo de una feature?",
          options: [
            "Quien la pidió",
            "El cliente más antiguo",
            "Quien la va a construir",
            "Nadie, se ve al final"
          ],
          correctIndex: 2,
          explanation: "Es quien sabe qué hay que hacer. El error típico es que lo ponga quien pide, que lo ve fácil desde afuera.",
          concept: "valor-esfuerzo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-2-e3",
          prompt: "Un juego adentro de la app de turnos lleva dos meses y nadie lo pidió. ¿En qué grupo va, según su valor y su esfuerzo?",
          options: ["No hacer", "Hacer ya", "Planificar", "Si sobra tiempo"],
          correctIndex: 0,
          explanation: "Cuesta mucho y no resuelve ninguna necesidad. El error típico es hacerlo porque es divertido de programar.",
          concept: "valor-esfuerzo",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-priorizar-2-e4",
          prompt: "Mirando primero el valor y después el esfuerzo, ordená de lo primero que harías a lo último:",
          steps: [
            "Sirve mucho y lleva un día",
            "Sirve mucho y lleva dos meses",
            "Sirve poco y lleva un día",
            "Sirve poco y lleva dos meses"
          ],
          explanation: "Primero el valor y, a igual valor, lo más corto. El error típico es empezar por lo fácil aunque no le sirva a nadie.",
          concept: "valor-esfuerzo",
          requires: []
        }
      ]
    },
    {
      id: "req-priorizar-3",
      title: "Imprescindible o deseable",
      summary: "Cuatro grupos ayudan a conversar qué no puede faltar.",
      cards: [
        {
          title: "Cuatro cajones",
          text: "Imprescindible: sin eso no sirve. Importante: duele, pero se puede salir. Deseable: suma. Esta vez no: queda anotado.",
          visual: "priority-groups",
          teaches: ["moscow"]
        },
        {
          title: "La pregunta dura",
          text: "\"Si falta esto, ¿salimos igual?\" Si la respuesta es sí, no es imprescindible, por más que guste.",
          teaches: ["moscow"]
        },
        {
          title: "Si todo es imprescindible",
          text: "Entonces nada lo es. Si más de la mitad cae en el primer cajón, hay que volver a preguntar.",
          teaches: ["moscow"]
        }
      ],
      soundscape: "memory",
      difficulty: 393,
      exercises: [
        {
          kind: "mc",
          id: "req-priorizar-3-e1",
          prompt: "Una app para pedir taxis. ¿Cuál es imprescindible?",
          options: [
            "Elegir la música del viaje",
            "Decir dónde te buscan",
            "Compartir el viaje en redes",
            "Ver los viajes del año pasado"
          ],
          correctIndex: 1,
          explanation: "Sin eso no hay taxi. El error típico es poner lo que más ilusión da, y no lo que no puede faltar.",
          concept: "moscow",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-3-e2",
          prompt: "El cliente marcó 19 de 20 cosas como imprescindibles. ¿Qué hacés?",
          options: [
            "Empezar por la primera de la lista",
            "Elegir vos solo las que sobran",
            "Prometer las 20 y apurarse",
            "Preguntar de cada una si saldría sin ella"
          ],
          correctIndex: 3,
          explanation: "La pregunta las ordena de verdad. El error típico es aceptar la lista así y no tener ninguna prioridad.",
          concept: "moscow",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-priorizar-3-e3",
          prompt: "Un sistema para votar delegados. Completá el cajón:",
          codeTemplate: [
            "Contar cada voto una sola vez: imprescindible",
            "Mostrar fotos con efectos: ___"
          ],
          blanks: [
            {
              options: ["imprescindible", "deseable", "obligatorio"],
              correctIndex: 1
            }
          ],
          explanation: "La elección vale igual sin efectos. El error típico es dar la misma importancia a todo.",
          concept: "moscow",
          requires: []
        }
      ]
    },
    {
      id: "req-priorizar-4",
      title: "Lo mínimo que sirve",
      summary: "Un producto mínimo es la versión más chica que ya resuelve la necesidad.",
      cards: [
        {
          title: "Chico pero entero",
          text: "Un monopatín te lleva; media rueda de auto, no. El producto mínimo es chico, pero funciona de punta a punta.",
          visual: "minimum-slice",
          teaches: ["producto-minimo"]
        },
        {
          title: "Para aprender",
          text: "Se entrega pronto para ver qué hace la gente de verdad. Muchas ideas de la lista van a cambiar, o van a sobrar.",
          teaches: ["producto-minimo"]
        },
        {
          title: "Mínimo no es malo",
          text: "Puede tener pocas cosas, pero esas cosas andan bien. Si pierde pedidos, no es mínimo: está roto.",
          teaches: ["producto-minimo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 394,
      exercises: [
        {
          kind: "mc",
          id: "req-priorizar-4-e1",
          prompt: "Querés probar una app de paseadores de perros. ¿Cuál es un producto mínimo?",
          options: [
            "Pedir un paseo y que un paseador lo acepte",
            "Solo la pantalla de entrada, muy linda",
            "Solo la lista de razas de perros",
            "Todo lo planeado, pero sin probar"
          ],
          correctIndex: 0,
          explanation: "Ya resuelve la necesidad de punta a punta. El error típico es entregar un pedazo que nadie puede usar.",
          concept: "producto-minimo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-4-e2",
          prompt: "¿Para qué se entrega algo chico tan temprano?",
          options: [
            "Para no tener que terminarlo",
            "Para que parezca que se avanza",
            "Para aprender qué necesita la gente",
            "Para cobrar dos veces lo mismo"
          ],
          correctIndex: 2,
          explanation: "El uso real corrige el plan. El error típico es verlo solo como una entrega incompleta.",
          concept: "producto-minimo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-4-e3",
          prompt: "La primera versión tiene dos funciones, pero borra datos a veces. ¿Qué es?",
          options: [
            "Un buen producto mínimo",
            "Una versión demasiado completa",
            "Algo normal: es la primera",
            "Una versión rota, hay que arreglarla"
          ],
          correctIndex: 3,
          explanation: "Mínimo habla de cantidad, no de calidad. El error típico es usar la palabra para justificar errores graves.",
          concept: "producto-minimo",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-priorizar-4-e4",
          prompt: "Ordená cómo avanzar con una primera versión:",
          steps: [
            "Elegir la necesidad principal",
            "Construir lo mínimo que la resuelve",
            "Dársela a personas reales",
            "Decidir lo próximo con lo aprendido"
          ],
          explanation: "Primero la necesidad, después lo mínimo, el uso y recién ahí la próxima decisión. El error típico es decidir todo antes de que alguien lo use.",
          concept: "producto-minimo",
          requires: []
        }
      ]
    },
    {
      id: "req-priorizar-5",
      title: "Cuando cambian los planes",
      summary: "Los cambios llegan siempre: se miran, se pesan y se deciden.",
      cards: [
        {
          title: "Cambiar no es fracasar",
          text: "La gente entiende mejor lo que quiere cuando ve algo funcionando. Un cambio es información nueva, no un error de alguien.",
          visual: "feedback-loop",
          teaches: ["cambio-alcance"]
        },
        {
          title: "Pero tiene un costo",
          text: "De cada cambio: qué gana, qué rompe, qué se atrasa. Con eso a la vista, decide quien corresponde.",
          teaches: ["cambio-alcance"]
        },
        {
          title: "Lo que entra sin hacer ruido",
          text: "\"Ya que estás, agregale...\" Diez agregados chicos, sin que nadie los decida, pueden comerse un mes.",
          teaches: ["cambio-alcance"]
        }
      ],
      soundscape: "network",
      difficulty: 395,
      exercises: [
        {
          kind: "mc",
          id: "req-priorizar-5-e1",
          prompt: "Piden un cambio a mitad del trabajo. ¿Qué mostrás antes de decidir?",
          options: [
            "La lista de quién lo pidió tarde",
            "Qué se gana y qué se atrasa",
            "Todo el código que ya hiciste",
            "Los cambios que hubo el año pasado"
          ],
          correctIndex: 1,
          explanation: "La decisión necesita las dos caras. El error típico es contestar sí o no por reflejo.",
          concept: "cambio-alcance",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-5-e2",
          prompt: "Cada semana alguien agrega \"una cosita\" y nadie lo anota. ¿Qué pasa al final?",
          options: [
            "El sistema queda más simple",
            "La gente deja de pedir cosas",
            "El plan se atrasa y nadie sabe por qué",
            "Se termina antes de lo pensado"
          ],
          correctIndex: 2,
          explanation: "Cada agregado llevó tiempo que nadie contó. El error típico es pensar que lo chico no cuenta.",
          concept: "cambio-alcance",
          requires: []
        },
        {
          kind: "mc",
          id: "req-priorizar-5-e3",
          prompt: "Al ver la primera versión, la clienta dice: \"ahora veo que necesito otra cosa\". ¿Cómo lo tomás?",
          options: [
            "Como algo que aprendimos a tiempo",
            "Como una falta de respeto",
            "Como prueba de que mintió antes",
            "Como un motivo para parar todo"
          ],
          correctIndex: 0,
          explanation: "Para eso se mostró temprano. El error típico es defender el plan original contra lo que se acaba de descubrir.",
          concept: "cambio-alcance",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-priorizar-5-e4",
          prompt: "Llega un pedido de cambio. Ordená qué hacer:",
          steps: [
            "Entender para qué es",
            "Ver qué gana y qué atrasa",
            "Decidir con quien corresponde",
            "Avisar cómo quedó el plan"
          ],
          explanation: "Se entiende, se pesa, se decide y se avisa. El error típico es empezar a hacerlo antes de que alguien decida.",
          concept: "cambio-alcance",
          requires: []
        }
      ]
    }
  ]
};
