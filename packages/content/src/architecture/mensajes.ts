import type { Topic } from "@learn/shared";

/** Avisar sin esperar */
export const mensajes: Topic = {
  id: "arq-mensajes",
  title: "Avisar sin esperar",
  description: "Partes que se comunican con mensajes.",
  lessons: [
    {
      id: "arq-mensajes-1",
      title: "Dejarlo dicho",
      summary: "A veces alcanza con avisar que algo pasó y seguir trabajando.",
      cards: [
        {
          title: "Llamar o dejar un mensaje",
          text: "Si llamás, los dos tienen que estar. Si dejás un mensaje, seguís con lo tuyo y la otra persona lo escucha cuando puede.",
          visual: "message-queue",
          teaches: ["mensaje-asincronico", "cola-mensajes"]
        },
        {
          title: "Esperar o no esperar",
          text: "Sincrónico: pido y espero la respuesta. Asincrónico: aviso y sigo. Para saber un precio hay que esperar. Para mandar un correo, no.",
          teaches: ["mensaje-asincronico"]
        },
        {
          title: "Lo que cambia",
          text: "Quien compra ve \"listo\" enseguida y el correo sale un rato después. A cambio, hay un momento en que todavía no salió.",
          teaches: ["mensaje-asincronico"]
        }
      ],
      soundscape: "network",
      difficulty: 536,
      exercises: [
        {
          kind: "mc",
          id: "arq-mensajes-1-e1",
          prompt: "¿Qué tarea puede quedar para después, sin hacer esperar a quien compra?",
          options: [
            "Saber si queda stock",
            "Calcular el total a pagar",
            "Saber si el descuento vale",
            "Mandar el correo con el resumen"
          ],
          correctIndex: 3,
          explanation: "La compra ya está hecha y el correo puede salir más tarde. El error típico es hacer esperar por cosas que nadie está mirando.",
          concept: "mensaje-asincronico",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-mensajes-1-e2",
          prompt: "Completá qué tipo de comunicación es:",
          codeTemplate: [
            "Preguntar el precio y esperar: sincrónica",
            "Avisar \"se vendió\" y seguir: ___"
          ],
          blanks: [
            {
              options: ["sincrónica", "imposible", "asincrónica"],
              correctIndex: 2
            }
          ],
          explanation: "No se queda esperando. El error típico es pensar que \"asincrónica\" quiere decir más rápida: quiere decir que no espera.",
          concept: "mensaje-asincronico",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-mensajes-1-e3",
          prompt: "La persona ve \"compra lista\" y el correo tarda 2 minutos. ¿Está mal?",
          options: [
            "Sí, todo tiene que ser al instante",
            "No, si se le avisa que ya va a llegar",
            "Sí, porque la compra no se hizo",
            "No, porque nadie lee los correos"
          ],
          correctIndex: 1,
          explanation: "La compra vale desde el principio. El error típico es no contarle a la persona que todavía falta algo.",
          concept: "mensaje-asincronico",
          requires: []
        }
      ]
    },
    {
      id: "arq-mensajes-2",
      title: "Una cola en el medio",
      summary: "Los mensajes esperan en una cola hasta que alguien los toma.",
      cards: [
        {
          title: "La comanda de la cocina",
          text: "El mozo cuelga la comanda y vuelve al salón. La cocina las toma en orden. Si hay apuro, se juntan, pero no se pierden.",
          visual: "message-queue",
          teaches: ["cola-mensajes"]
        },
        {
          title: "La cola que ya conocés",
          text: "Uno encola y otro desencola. La diferencia es que son dos programas y la cola guarda los mensajes aunque uno se apague.",
          code: [
            "INICIO",
            "  avisos <- COLA()",
            "  ENCOLAR(avisos, \"correo a Ana\")",
            "  ENCOLAR(avisos, \"correo a Leo\")",
            "  ESCRIBIR \"tienda: listo\"",
            "  MIENTRAS NO VACIA(avisos) HACER",
            "    ESCRIBIR DESENCOLAR(avisos)",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["tienda: listo", "correo a Ana", "correo a Leo"],
          teaches: ["cola-mensajes"]
        },
        {
          title: "Absorbe los golpes",
          text: "En una hora de ofertas entran mil por minuto y se atienden cien. La cola crece y después baja. Si nunca baja, falta quien atienda.",
          teaches: ["cola-mensajes"]
        }
      ],
      soundscape: "engine",
      difficulty: 537,
      exercises: [
        {
          kind: "predict_output",
          id: "arq-mensajes-2-e1",
          prompt: "Entran 30 por minuto y se atienden 20. ¿Cuántos esperan después de 5 minutos?",
          code: [
            "INICIO",
            "  esperan <- 0",
            "  PARA minuto <- 1 HASTA 5 HACER",
            "    esperan <- esperan + 30 - 20",
            "  FIN PARA",
            "  ESCRIBIR esperan",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "Cada minuto quedan 10 más. El error típico es mirar un solo minuto y responder 10.",
          concept: "cola-mensajes",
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
          id: "arq-mensajes-2-e2",
          prompt: "El programa que manda correos se apaga una hora. ¿Qué pasa con los avisos si hay una cola?",
          options: [
            "Se pierden todos los de esa hora",
            "La tienda deja de vender",
            "Esperan ahí hasta que vuelva",
            "Se mandan solos sin el programa"
          ],
          correctIndex: 2,
          explanation: "La cola los guarda. El error típico es pensar que si uno se cae, el otro también tiene que parar.",
          concept: "cola-mensajes",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-mensajes-2-e3",
          prompt: "La cola crece todos los días y nunca se vacía. ¿Qué indica?",
          options: [
            "Que se atiende menos de lo que entra",
            "Que la cola funciona perfecto",
            "Que los mensajes están repetidos",
            "Que hay que apagar la tienda"
          ],
          correctIndex: 0,
          explanation: "Una cola absorbe golpes, no un desborde permanente. El error típico es agrandar la cola en vez de sumar quien atienda.",
          concept: "cola-mensajes",
          requires: []
        }
      ]
    },
    {
      id: "arq-mensajes-3",
      title: "Avisar a quien quiera",
      summary: "Uno publica lo que pasó y se enteran todos los suscriptos.",
      cards: [
        {
          title: "El canal del barrio",
          text: "El que avisa \"hay feria el sábado\" no sabe quién lo lee. A cada suscripto le llega su copia.",
          visual: "publish-subscribe",
          teaches: ["publicar-suscribir"]
        },
        {
          title: "Menos hilos",
          text: "Ventas dice \"se vendió\" y no conoce a stock, correos ni informes. Para sumar a otro, se suscribe: ventas no se toca.",
          code: [
            "CLASE Canal",
            "  oyentes <- []",
            "  ACCION suscribir(o)",
            "    AGREGAR(oyentes, o)",
            "  FIN ACCION",
            "  ACCION publicar(que)",
            "    PARA i <- 1 HASTA LONGITUD(oyentes) HACER",
            "      ESCRIBIR oyentes[i], \" recibe \", que",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Canal()",
            "  c.suscribir(\"stock\")",
            "  c.suscribir(\"correos\")",
            "  c.publicar(\"venta 9\")",
            "FIN"
          ],
          output: ["stock recibe venta 9", "correos recibe venta 9"],
          teaches: ["publicar-suscribir"]
        },
        {
          title: "Lo que se paga",
          text: "Es más difícil seguir el hilo: mirando ventas no sabés qué más va a pasar. Conviene tener escrito quién escucha qué.",
          teaches: ["publicar-suscribir"]
        }
      ],
      soundscape: "network",
      difficulty: 538,
      exercises: [
        {
          kind: "mc",
          id: "arq-mensajes-3-e1",
          prompt: "Ahora hay que mandar puntos por cada venta. Ventas ya publica \"se vendió\". ¿Qué se cambia?",
          options: [
            "Ventas llama al módulo de puntos",
            "Se suscribe un módulo de puntos",
            "Se saca a los otros suscriptos",
            "Stock suma los puntos"
          ],
          correctIndex: 1,
          explanation: "Ventas ni se entera. El error típico es volver a ventas y agregarle otra llamada.",
          concept: "publicar-suscribir",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-mensajes-3-e2",
          prompt: "¿Qué diferencia hay entre publicar para suscriptos y dejar mensajes en una cola común?",
          options: [
            "Los mensajes salen en orden inverso",
            "Nadie puede recibir mensajes",
            "Hay que esperar la respuesta",
            "Cada suscripto recibe su propia copia"
          ],
          correctIndex: 3,
          explanation: "En la cola, cada mensaje lo toma uno. El error típico es suponer que con una cola se enteran todos.",
          concept: "publicar-suscribir",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-mensajes-3-e3",
          prompt: "Completá para que el módulo de premios también se entere:",
          codeTemplate: [
            "CLASE Canal",
            "  oyentes <- []",
            "  ACCION suscribir(o)",
            "    AGREGAR(oyentes, o)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ventas <- NUEVO Canal()",
            "  ventas.suscribir(\"stock\")",
            "  ___",
            "  ESCRIBIR LONGITUD(ventas.oyentes)",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "premios <- \"ventas\"",
                "ventas.suscribir(\"premios\")",
                "ventas <- NUEVO Canal()"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Se suma a la lista de oyentes. El error típico es crear otro canal: ahí nadie publica nada.",
          concept: "publicar-suscribir",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "arq-mensajes-4",
      title: "El mismo mensaje dos veces",
      summary: "Un mensaje puede llegar repetido: hacerlo dos veces tiene que dar lo mismo.",
      cards: [
        {
          title: "Por qué se repite",
          text: "Si no llegó la confirmación, se manda de nuevo. Quizá el primero sí había llegado. Es normal, y hay que estar preparado.",
          teaches: ["idempotencia"]
        },
        {
          title: "Idempotente",
          text: "Una operación es idempotente si repetirla no cambia el resultado. \"Poner el estado en enviado\" lo es. \"Sumar 100\" no.",
          visual: "set-unique",
          teaches: ["idempotencia"]
        },
        {
          title: "Con un número",
          text: "Cada mensaje lleva un número único. Se anotan los que ya se hicieron, y si llega otra vez, se ignora.",
          code: [
            "INICIO",
            "  hechos <- CONJUNTO()",
            "  saldo <- 0",
            "  llegan <- [51, 52, 51]",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI TIENE(hechos, llegan[i]) == falso ENTONCES",
            "      saldo <- saldo + 100",
            "      AGREGAR(hechos, llegan[i])",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR saldo",
            "FIN"
          ],
          output: ["200"],
          teaches: ["idempotencia"]
        }
      ],
      soundscape: "terminal",
      difficulty: 539,
      exercises: [
        {
          kind: "mc",
          id: "arq-mensajes-4-e1",
          prompt: "¿Cuál de estas operaciones es idempotente?",
          options: [
            "Marcar el pedido 8 como pagado",
            "Sumar 50 puntos a la cuenta",
            "Agregar un producto al carrito",
            "Mandar un correo al cliente"
          ],
          correctIndex: 0,
          explanation: "Marcarlo dos veces lo deja igual que una. El error típico es pensar en si falla o no, y no en qué pasa al repetirla.",
          concept: "idempotencia",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-mensajes-4-e2",
          prompt: "El aviso 7 llega dos veces y no se controla. ¿Cuánto se cobra?",
          code: [
            "INICIO",
            "  avisos <- [7, 8, 7]",
            "  cobrado <- 0",
            "  PARA i <- 1 HASTA LONGITUD(avisos) HACER",
            "    cobrado <- cobrado + 30",
            "  FIN PARA",
            "  ESCRIBIR cobrado",
            "FIN"
          ],
          acceptedOutputs: ["90"],
          explanation: "Se cobra tres veces, aunque hay dos ventas. El error típico es responder 60, suponiendo que alguien notó el repetido.",
          concept: "idempotencia",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "arq-mensajes-4-e3",
          prompt: "¿Qué permite reconocer que un mensaje ya se procesó?",
          options: [
            "La hora a la que llegó",
            "El tamaño del mensaje",
            "Un número único anotado al hacerlo",
            "Que se parezca al anterior"
          ],
          correctIndex: 2,
          explanation: "Dos ventas iguales pueden ser distintas; el número no se repite. El error típico es comparar el contenido y descartar una venta de verdad.",
          concept: "idempotencia",
          requires: []
        }
      ]
    },
    {
      id: "arq-mensajes-5",
      title: "Un rato sin coincidir",
      summary: "Con mensajes, las partes pueden mostrar cosas distintas por un momento.",
      cards: [
        {
          title: "La noticia viaja",
          text: "Te mudaste y avisaste. El banco ya lo sabe; el club, todavía no. Por unos días hay dos direcciones tuyas. Después coinciden.",
          visual: "message-queue",
          teaches: ["consistencia-eventual"]
        },
        {
          title: "Consistencia eventual",
          text: "Quiere decir que, si nadie cambia nada más, tarde o temprano todos van a decir lo mismo. No ya: dentro de un rato.",
          teaches: ["consistencia-eventual"]
        },
        {
          title: "Dónde se puede",
          text: "Que un \"me gusta\" tarde unos segundos en aparecer no molesta a nadie. Con el último asiento de un avión, sí. Se decide caso por caso.",
          teaches: ["consistencia-eventual"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 540,
      exercises: [
        {
          kind: "mc",
          id: "arq-mensajes-5-e1",
          prompt: "¿Dónde se puede aceptar que dos partes no coincidan por unos segundos?",
          options: [
            "El saldo al extraer plata",
            "El último asiento del avión",
            "La dosis de un remedio",
            "La cantidad de vistas de un video"
          ],
          correctIndex: 3,
          explanation: "Nadie se perjudica si el número llega un poco tarde. El error típico es usar la misma exigencia para todo, o para nada.",
          concept: "consistencia-eventual",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-mensajes-5-e2",
          prompt: "Vendiste el último y stock todavía dice 1. Con consistencia eventual, ¿qué va a pasar?",
          options: [
            "Stock va a decir 1 para siempre",
            "Stock va a decir 0 en un rato",
            "La venta se va a cancelar sola",
            "Van a sumar dos ventas"
          ],
          correctIndex: 1,
          explanation: "El aviso está en camino. El error típico es creer que \"eventual\" quiere decir \"quizás\".",
          concept: "consistencia-eventual",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-mensajes-5-e3",
          prompt: "Completá qué conviene mostrarle a la persona:",
          codeTemplate: ["Tu pago se está confirmando", "___"],
          blanks: [
            {
              options: [
                "Te avisamos cuando esté listo",
                "El pago falló",
                "Volvé a pagar por las dudas"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Dice la verdad y qué esperar. El error típico es esconder la demora y que la persona pague dos veces.",
          concept: "consistencia-eventual",
          requires: []
        }
      ]
    }
  ]
};
