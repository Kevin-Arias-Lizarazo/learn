import type { Topic } from "@learn/shared";

/** Eventos y reactivo */
export const eventos: Topic = {
  id: "para-eventos",
  title: "Eventos y reactivo",
  description: "Programas que esperan y valores que se actualizan solos.",
  lessons: [
    {
      id: "para-eventos-1",
      title: "Un programa que espera",
      summary: "Un programa por eventos reacciona cuando pasa algo.",
      cards: [
        {
          title: "Esperar que pase algo",
          text: "Una app no avanza de arriba abajo: espera. Cuando tocás un botón o llega un mensaje, reacciona. Eso que pasa es un evento.",
          visual: "event-flow",
          teaches: ["evento"]
        },
        {
          title: "El evento y su reacción",
          text: "CUANDO une un evento con lo que hay que hacer. Mirá qué aparece si la persona hace esto: \"tocan comprar\" y otra vez \"tocan comprar\".",
          code: [
            "carrito <- 0",
            "CUANDO tocan comprar HACER",
            "  carrito <- carrito + 1",
            "  ESCRIBIR carrito",
            "FIN CUANDO"
          ],
          output: ["1", "2"],
          visual: "event-flow",
          teaches: ["evento"]
        },
        {
          title: "Si no pasa nada",
          text: "Si nadie toca el botón, la reacción no se ejecuta nunca. El programa no está roto: está esperando.",
          visual: "event-flow",
          teaches: ["evento"]
        }
      ],
      soundscape: "terminal",
      difficulty: 186,
      exercises: [
        {
          kind: "mc",
          id: "para-eventos-1-e1",
          prompt: "¿Cuál de estas cosas es un evento para una app de mensajes?",
          options: [
            "El color de fondo de la pantalla",
            "El nombre de la persona que la usa",
            "Que llegue un mensaje nuevo",
            "La lista de mensajes guardados"
          ],
          correctIndex: 2,
          explanation: "Un evento es algo que pasa en un momento. El error típico es confundirlo con un dato que está siempre ahí.",
          concept: "evento",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-eventos-1-e2",
          prompt: "Pasa una sola cosa: \"suena timbre\". ¿Qué se muestra?",
          code: [
            "CUANDO suena timbre HACER",
            "  ESCRIBIR \"Abrir la puerta\"",
            "FIN CUANDO"
          ],
          acceptedOutputs: ["Abrir la puerta"],
          explanation: "El evento ocurrió una vez y su reacción se ejecutó una vez. El error típico es creer que la reacción se repite sin parar.",
          concept: "evento",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "para-eventos-1-e3",
          prompt: "Un programa tiene una reacción para \"se corta la luz\", pero la luz nunca se corta. ¿Qué pasa con esa reacción?",
          options: [
            "Se ejecuta una vez al principio",
            "Se ejecuta al final, por las dudas",
            "Da error porque nadie la usa",
            "No se ejecuta, y está bien que así sea"
          ],
          correctIndex: 3,
          explanation: "La reacción solo corre si pasa su evento. El error típico es leer el código de arriba abajo como si todo se ejecutara.",
          concept: "evento",
          requires: []
        }
      ]
    },
    {
      id: "para-eventos-2",
      title: "Escribir una reacción",
      summary: "Una reacción se escribe con el evento y las órdenes que dispara.",
      cards: [
        {
          title: "Tres partes",
          text: "Primero, los valores iniciales. Después CUANDO con el evento, y adentro las órdenes. FIN CUANDO la cierra.",
          visual: "event-flow",
          teaches: ["escribir-reaccion"]
        },
        {
          title: "Un semáforo para peatones",
          text: "La reacción puede decidir. Si tocan dos veces, \"tocan boton\" y \"tocan boton\", la primera pide el cruce y la segunda ya estaba pedida.",
          code: [
            "pedido <- 0",
            "CUANDO tocan boton HACER",
            "  SI pedido == 0 ENTONCES",
            "    pedido <- 1",
            "    ESCRIBIR \"Esperá la luz\"",
            "  SI NO",
            "    ESCRIBIR \"Ya está pedido\"",
            "  FIN SI",
            "FIN CUANDO"
          ],
          output: ["Esperá la luz", "Ya está pedido"],
          visual: "condition-branch",
          teaches: ["escribir-reaccion"]
        },
        {
          title: "El estado queda",
          text: "Lo que cambia una reacción sigue ahí para la próxima. Por eso el segundo toque encontró el pedido hecho.",
          visual: "event-flow",
          teaches: ["escribir-reaccion"]
        }
      ],
      soundscape: "machine",
      difficulty: 187,
      exercises: [
        {
          kind: "order_steps",
          id: "para-eventos-2-e1",
          prompt: "Ordená el contador de visitas. Pasa esto: \"entra alguien\" y \"entra alguien\".",
          steps: [
            "visitas <- 10",
            "CUANDO entra alguien HACER",
            "visitas <- visitas + 1",
            "ESCRIBIR visitas",
            "FIN CUANDO"
          ],
          explanation: "El valor inicial va afuera; adentro se suma y se muestra: 11 y después 12. El error típico es poner el valor inicial adentro y empezar de cero cada vez.",
          concept: "escribir-reaccion",
          requires: [
            "evento",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-eventos-2-e2",
          prompt: "Completá para que cada \"cae moneda\" sume 25. Pasa \"cae moneda\" y \"cae moneda\":",
          codeTemplate: [
            "monto <- 0",
            "CUANDO cae moneda HACER",
            "  monto <- ___ + 25",
            "  ESCRIBIR monto",
            "FIN CUANDO"
          ],
          blanks: [
            {
              options: ["0", "monto", "25"],
              correctIndex: 1
            }
          ],
          explanation: "Se suma a lo que ya había: 25 y después 50. El error típico es sumar siempre desde 0 y perder la primera moneda.",
          concept: "escribir-reaccion",
          requires: [
            "evento",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "para-eventos-2-e3",
          prompt: "Pasan dos cosas: \"falla clave\", \"falla clave\". ¿Qué se muestra?",
          code: [
            "fallas <- 0",
            "CUANDO falla clave HACER",
            "  fallas <- fallas + 1",
            "  SI fallas == 2 ENTONCES",
            "    ESCRIBIR \"Cuenta bloqueada\"",
            "  FIN SI",
            "FIN CUANDO"
          ],
          acceptedOutputs: ["Cuenta bloqueada"],
          explanation: "La primera falla solo cuenta; con la segunda se cumple la condición. El error típico es creer que se muestra algo en cada falla.",
          concept: "escribir-reaccion",
          requires: [
            "evento",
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
      id: "para-eventos-3",
      title: "Varios eventos",
      summary: "El orden en que pasan los eventos decide qué se ejecuta primero.",
      cards: [
        {
          title: "Una reacción para cada uno",
          text: "Un programa puede tener muchas reacciones. Cada una espera su evento y no molesta a las demás.",
          visual: "event-flow",
          teaches: ["varios-eventos"]
        },
        {
          title: "Manda lo que pasa",
          text: "Arriba está escrita la reacción de subir, pero primero alguien bajó. Pasó esto: \"bajan\" y después \"suben\".",
          code: [
            "piso <- 5",
            "CUANDO suben HACER",
            "  piso <- piso + 1",
            "  ESCRIBIR \"Piso \", piso",
            "FIN CUANDO",
            "CUANDO bajan HACER",
            "  piso <- piso - 1",
            "  ESCRIBIR \"Piso \", piso",
            "FIN CUANDO"
          ],
          output: ["Piso 4", "Piso 5"],
          visual: "event-flow",
          teaches: ["varios-eventos"]
        },
        {
          title: "Difícil de adivinar",
          text: "Como no sabés en qué orden van a pasar las cosas, hay que pensar qué ocurre si llegan al revés. Ahí se esconden muchos errores.",
          visual: "state-changes",
          teaches: ["varios-eventos"]
        }
      ],
      soundscape: "network",
      difficulty: 188,
      exercises: [
        {
          kind: "mc",
          id: "para-eventos-3-e1",
          prompt: "Dos reacciones están escritas una arriba de la otra. ¿Cuál se ejecuta primero?",
          options: [
            "La que está escrita más arriba",
            "La del evento que pase primero",
            "La que tiene menos órdenes",
            "Las dos a la vez, siempre"
          ],
          correctIndex: 1,
          explanation: "El orden lo pone lo que pasa, no el texto. El error típico es leer las reacciones como una secuencia.",
          concept: "varios-eventos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-eventos-3-e2",
          prompt: "Pasan: \"entra auto\", \"entra auto\", \"sale auto\", \"piden cuenta\". ¿Qué se muestra?",
          code: [
            "autos <- 0",
            "CUANDO sale auto HACER",
            "  autos <- autos - 1",
            "FIN CUANDO",
            "CUANDO entra auto HACER",
            "  autos <- autos + 1",
            "FIN CUANDO",
            "CUANDO piden cuenta HACER",
            "  ESCRIBIR \"Autos: \", autos",
            "FIN CUANDO"
          ],
          acceptedOutputs: ["Autos: 1"],
          explanation: "Entran dos y sale uno: queda 1 cuando piden la cuenta. El error típico es empezar por la salida porque está escrita primero.",
          concept: "varios-eventos",
          requires: [
            "evento",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "para-eventos-3-e3",
          prompt: "Una app muestra el perfil antes de que lleguen los datos y falla. ¿Qué no se pensó?",
          options: [
            "Que las reacciones no pueden mostrar textos",
            "Que un programa solo puede tener un evento",
            "Que los eventos pueden llegar en otro orden",
            "Que los datos llegan siempre primero"
          ],
          correctIndex: 2,
          explanation: "Tocar \"perfil\" puede pasar antes de que lleguen los datos. El error típico es suponer que todo pasa en el orden que imaginaste.",
          concept: "varios-eventos",
          requires: []
        }
      ]
    },
    {
      id: "para-eventos-4",
      title: "Valores que se actualizan solos",
      summary: "Un valor reactivo se recalcula cuando cambia algo de lo que depende.",
      cards: [
        {
          title: "Como una planilla",
          text: "En una planilla de cálculo, si cambiás un número, el total cambia solo. Eso es un valor reactivo.",
          visual: "reactive-cells",
          teaches: ["valor-reactivo"]
        },
        {
          title: "SIEMPRE",
          text: "Con SIEMPRE decís una relación que se mantiene. Al pasar la cantidad de 2 a 3, el total va de 20 a 30 sin otra orden.",
          code: [
            "INICIO",
            "  precio <- 10",
            "  cantidad <- 2",
            "  SIEMPRE total = precio * cantidad",
            "  ESCRIBIR total",
            "  cantidad <- 3",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["20", "30"],
          visual: "reactive-cells",
          teaches: ["valor-reactivo"]
        },
        {
          title: "Está en todos lados",
          text: "El contador del carrito, el botón que se activa al completar un formulario: muchas pantallas funcionan con valores que siguen a otros.",
          visual: "reactive-cells",
          teaches: ["valor-reactivo"]
        }
      ],
      soundscape: "network",
      difficulty: 189,
      exercises: [
        {
          kind: "mc",
          id: "para-eventos-4-e1",
          prompt: "¿Qué ejemplo se comporta como un valor reactivo?",
          options: [
            "El total de una planilla que cambia con sus celdas",
            "Un total anotado en un papel con lapicera",
            "La fecha de nacimiento en un documento",
            "El precio impreso en una etiqueta vieja"
          ],
          correctIndex: 0,
          explanation: "Es el único que se actualiza cuando cambia aquello de lo que depende. El error típico es fijarse solo en que sea un número.",
          concept: "valor-reactivo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-eventos-4-e2",
          prompt: "El largo cambia antes de mostrar. ¿Qué superficie aparece?",
          code: [
            "INICIO",
            "  largo <- 4",
            "  ancho <- 2",
            "  SIEMPRE superficie = largo * ancho",
            "  largo <- 6",
            "  ESCRIBIR superficie",
            "FIN"
          ],
          acceptedOutputs: ["12"],
          explanation: "Al cambiar largo a 6, la superficie se recalcula: 6 por 2. El error típico es quedarse con 8, el valor del comienzo.",
          concept: "valor-reactivo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-eventos-4-e3",
          prompt: "El premio tiene que ser siempre el doble de los puntos. Completá:",
          codeTemplate: [
            "INICIO",
            "  puntos <- 5",
            "  SIEMPRE premio = ___",
            "  puntos <- 9",
            "  ESCRIBIR premio",
            "FIN"
          ],
          blanks: [
            {
              options: ["puntos * 2", "5 * 2", "puntos + 5"],
              correctIndex: 0
            }
          ],
          explanation: "La relación nombra a puntos, así que con 9 da 18. El error típico es escribir el número de ese momento, que ya no sigue ningún cambio.",
          concept: "valor-reactivo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-eventos-5",
      title: "SIEMPRE no es una flecha",
      summary: "La flecha guarda un valor ahora; SIEMPRE mantiene una relación.",
      cards: [
        {
          title: "Guardar ahora",
          text: "La flecha calcula una vez y guarda el resultado. Si después cambia la cantidad, el total no se entera.",
          code: [
            "INICIO",
            "  precio <- 10",
            "  cantidad <- 2",
            "  total <- precio * cantidad",
            "  cantidad <- 3",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["20"],
          visual: "assignment-update",
          teaches: ["flecha-o-siempre"]
        },
        {
          title: "Mantener la relación",
          text: "Con SIEMPRE, el total se vuelve a calcular en cada cambio. Es el mismo programa, pero ahora termina en 30.",
          code: [
            "INICIO",
            "  precio <- 10",
            "  cantidad <- 2",
            "  SIEMPRE total = precio * cantidad",
            "  cantidad <- 3",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["30"],
          visual: "reactive-cells",
          teaches: ["flecha-o-siempre"]
        },
        {
          title: "Cuál conviene",
          text: "Si querés recordar un valor de un momento, como lo que ya se cobró, usá la flecha. Si querés que siga a otros, usá SIEMPRE.",
          visual: "reactive-cells",
          teaches: ["flecha-o-siempre"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 190,
      exercises: [
        {
          kind: "mc",
          id: "para-eventos-5-e1",
          prompt: "Una factura ya emitida no tiene que cambiar aunque suban los precios. ¿Qué usás para su total?",
          options: [
            "SIEMPRE, para que siga a los precios nuevos",
            "La flecha, para guardar el valor de ese momento",
            "SIEMPRE, porque es un cálculo",
            "La flecha, porque recalcula cada vez"
          ],
          correctIndex: 1,
          explanation: "Se quiere conservar lo que se cobró. El error típico es usar SIEMPRE y que las facturas viejas cambien.",
          concept: "flecha-o-siempre",
          requires: ["valor-reactivo"]
        },
        {
          kind: "predict_output",
          id: "para-eventos-5-e2",
          prompt: "Una usa flecha y la otra SIEMPRE. ¿Qué muestra?",
          code: [
            "INICIO",
            "  base <- 1",
            "  fijo <- base + 1",
            "  SIEMPRE vivo = base + 1",
            "  base <- 7",
            "  ESCRIBIR fijo, \" y \", vivo",
            "FIN"
          ],
          acceptedOutputs: ["2 y 8"],
          explanation: "fijo se calculó cuando base era 1; vivo se recalculó con 7. El error típico es creer que los dos se actualizan.",
          concept: "flecha-o-siempre",
          requires: [
            "valor-reactivo",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-eventos-5-e3",
          prompt: "El cartel tiene que mostrar los lugares libres actuales. Completá la línea:",
          codeTemplate: [
            "INICIO",
            "  ocupados <- 3",
            "  ___",
            "  ocupados <- 8",
            "  ESCRIBIR libres",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "libres <- 10 - ocupados",
                "SIEMPRE libres = 10 - 3",
                "SIEMPRE libres = 10 - ocupados"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Los lugares libres dependen de los ocupados y quedan en 2. El error típico es calcularlo una sola vez y mostrar 7.",
          concept: "flecha-o-siempre",
          requires: [
            "valor-reactivo",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
