import type { Topic } from "@learn/shared";

/** Cliente y servidor */
export const arqServidor: Topic = {
  id: "arq-servidor",
  title: "Cliente y servidor",
  description: "Programas que se hablan por la red.",
  lessons: [
    {
      id: "arq-servidor-1",
      title: "Uno pide, otro atiende",
      summary: "El cliente pide y el servidor responde, muchas veces en máquinas distintas.",
      cards: [
        {
          title: "La ventanilla",
          text: "Vos vas a la ventanilla y pedís. Del otro lado atienden a todos. El teléfono es el cliente; la máquina lejana, el servidor.",
          visual: "client-server",
          teaches: ["cliente-servidor", "pedido-respuesta"]
        },
        {
          title: "Un papel, no una máquina",
          text: "Son papeles que se cumplen en una conversación. Un servidor puede ser cliente de otro: le pide el clima a un servicio, por ejemplo.",
          teaches: ["cliente-servidor"]
        },
        {
          title: "Qué va en cada lado",
          text: "En el servidor, lo compartido y lo que hay que cuidar. En el cliente, mostrar rápido y recibir toques.",
          teaches: ["cliente-servidor"]
        }
      ],
      soundscape: "network",
      difficulty: 471,
      exercises: [
        {
          kind: "mc",
          id: "arq-servidor-1-e1",
          prompt: "Una app del clima en tu teléfono pide el pronóstico por internet. ¿Quién es el servidor?",
          options: [
            "La máquina que responde el pronóstico",
            "El teléfono que muestra el pronóstico",
            "La persona que mira la pantalla",
            "La antena que te da la señal"
          ],
          correctIndex: 0,
          explanation: "Es quien atiende el pedido. El error típico es llamar servidor a lo que tenés en la mano porque ahí se ve el resultado.",
          concept: "cliente-servidor",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-servidor-1-e2",
          prompt: "¿Dónde conviene guardar cuántas entradas quedan para un recital?",
          options: [
            "En el teléfono de cada persona",
            "En el servidor, que es uno para todos",
            "En el cartel de la boletería",
            "En los dos, sin avisarse"
          ],
          correctIndex: 1,
          explanation: "Todos tienen que ver el mismo número. El error típico es guardarlo en cada cliente y vender dos veces el mismo asiento.",
          concept: "cliente-servidor",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-servidor-1-e3",
          prompt: "Un servidor de viajes le pide el clima a otro servicio. Completá su papel en esa conversación:",
          codeTemplate: ["Con tu teléfono: es servidor", "Con el servicio del clima: es ___"],
          blanks: [
            {
              options: ["cliente", "servidor", "teléfono"],
              correctIndex: 0
            }
          ],
          explanation: "Ahí es quien pide. El error típico es creer que una máquina tiene un solo papel para siempre.",
          concept: "cliente-servidor",
          requires: []
        }
      ]
    },
    {
      id: "arq-servidor-2",
      title: "Ida y vuelta",
      summary: "Un pedido dice qué se quiere; una respuesta dice cómo salió.",
      cards: [
        {
          title: "Una carta con datos",
          text: "El pedido lleva qué querés hacer, sobre qué cosa y los datos que hagan falta. La respuesta trae un resultado y un código.",
          visual: "client-server",
          teaches: ["pedido-respuesta"]
        },
        {
          title: "Códigos que vas a ver",
          text: "En la web, los que empiezan con 2 dicen que salió bien. Con 4, que el pedido tiene un problema. Con 5, que falló el servidor.",
          code: ["200  salió bien", "404  eso no existe", "500  falló el servidor"],
          teaches: ["pedido-respuesta"]
        },
        {
          title: "Puede no volver",
          text: "La red se corta. Quien pide tiene que decidir cuánto espera y qué muestra mientras. Una pantalla congelada es no haberlo decidido.",
          teaches: ["pedido-respuesta"]
        }
      ],
      soundscape: "terminal",
      difficulty: 472,
      exercises: [
        {
          kind: "mc",
          id: "arq-servidor-2-e1",
          prompt: "Pedís la foto 9999 y la respuesta es 404. ¿Qué pasó?",
          options: [
            "El servidor se rompió",
            "La foto llegó bien",
            "No tenés conexión",
            "Esa foto no existe"
          ],
          correctIndex: 3,
          explanation: "Los que empiezan con 4 hablan del pedido. El error típico es pensar que cualquier número raro es una caída.",
          concept: "pedido-respuesta",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-servidor-2-e2",
          prompt: "Completá qué anuncia la respuesta:",
          codeTemplate: ["Pedido: guardar un turno", "Respuesta: 500", "Quiere decir: ___"],
          blanks: [
            {
              options: ["el turno se guardó", "ese turno no existe", "falló el servidor"],
              correctIndex: 2
            }
          ],
          explanation: "Los que empiezan con 5 son del lado que atiende. El error típico es decirle a la persona que escribió algo mal.",
          concept: "pedido-respuesta",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-servidor-2-e3",
          prompt: "La app mandó un pedido y no llegó ninguna respuesta. ¿Qué se sabe seguro?",
          options: [
            "Que no se sabe si se hizo",
            "Que el pedido no llegó",
            "Que se hizo correctamente",
            "Que el servidor no existe"
          ],
          correctIndex: 0,
          explanation: "Pudo perderse la ida o la vuelta. El error típico es suponer que no se hizo y repetirlo: se puede cobrar dos veces.",
          concept: "pedido-respuesta",
          requires: []
        }
      ]
    },
    {
      id: "arq-servidor-3",
      title: "El menú del servidor",
      summary: "Una API es la lista de cosas que un programa le puede pedir a otro.",
      cards: [
        {
          title: "La carta",
          text: "En un restaurante elegís de la carta, no entrás a la cocina. La API es la carta: qué podés pedir, con qué datos y qué te traen.",
          visual: "function-parameters",
          teaches: ["api"]
        },
        {
          title: "Cosas y acciones",
          text: "Muchas APIs web nombran la cosa con una dirección y la acción con un verbo corto en inglés.",
          code: [
            "GET    /turnos      ver los turnos",
            "POST   /turnos      crear uno",
            "DELETE /turnos/8    borrar el 8"
          ],
          teaches: ["api"]
        },
        {
          title: "Es una promesa",
          text: "Otros programas se apoyan en ella. Agregar algo nuevo suele ser seguro; cambiar o sacar lo que ya existe rompe a quien lo usa.",
          teaches: ["api"]
        }
      ],
      soundscape: "memory",
      difficulty: 473,
      exercises: [
        {
          kind: "mc",
          id: "arq-servidor-3-e1",
          prompt: "¿Qué es la API de un servicio de mapas?",
          options: [
            "La pantalla donde se ve el mapa",
            "El conjunto de calles guardadas",
            "Lo que otros programas le pueden pedir",
            "La persona que contesta los reclamos"
          ],
          correctIndex: 2,
          explanation: "Es la carta para programas. El error típico es confundirla con lo que ve la gente.",
          concept: "api",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-servidor-3-e2",
          prompt: "Cien apps usan tu API. ¿Qué cambio es más seguro?",
          options: [
            "Cambiarle el nombre a un dato que ya está",
            "Sacar un pedido que casi nadie usa",
            "Devolver un texto donde había un número",
            "Agregar un dato nuevo a la respuesta"
          ],
          correctIndex: 3,
          explanation: "Quien no conoce el dato nuevo lo ignora. El error típico es renombrar \"para que quede más claro\" y romper cien apps.",
          concept: "api",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-servidor-3-e3",
          prompt: "Siguiendo el estilo de la primera línea, completá el pedido para ver los libros:",
          codeTemplate: ["GET /socios   ver los socios", "GET /___      ver los libros"],
          blanks: [
            {
              options: ["verLibros", "libros", "socios"],
              correctIndex: 1
            }
          ],
          explanation: "La dirección nombra la cosa y GET ya dice que es para ver. El error típico es repetir la acción en la dirección.",
          concept: "api",
          requires: []
        }
      ]
    },
    {
      id: "arq-servidor-4",
      title: "Sin memoria de vos",
      summary: "Un servidor sin estado atiende cada pedido con lo que el pedido trae.",
      cards: [
        {
          title: "Cualquier ventanilla",
          text: "Si cada pedido lleva tu número de trámite, te puede atender cualquier ventanilla. Si solo Marta recuerda tu caso, tenés que esperar a Marta.",
          visual: "load-balance",
          teaches: ["sin-estado", "balanceador"]
        },
        {
          title: "Qué quiere decir",
          text: "El servidor no guarda en su memoria en qué andabas. Lo importante está en el pedido o en la base de datos, que ven todos los servidores.",
          teaches: ["sin-estado"]
        },
        {
          title: "Qué se gana",
          text: "Podés poner más servidores iguales, y si uno se cae, el siguiente pedido lo atiende otro. A cambio, cada pedido lleva algo más de información.",
          teaches: ["sin-estado"]
        }
      ],
      soundscape: "engine",
      difficulty: 474,
      exercises: [
        {
          kind: "mc",
          id: "arq-servidor-4-e1",
          prompt: "Los carritos se guardan en la memoria de un solo servidor. Ese servidor se reinicia. ¿Qué pasa?",
          options: [
            "Pasan solos a otro servidor",
            "Se pierden los carritos que tenía",
            "Quedan guardados en el teléfono",
            "No pasa nada, vuelve igual"
          ],
          correctIndex: 1,
          explanation: "Nadie más los conocía. El error típico es guardar algo importante donde solo lo ve una máquina.",
          concept: "sin-estado",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-servidor-4-e2",
          prompt: "¿Dónde va el carrito para que lo atienda cualquier servidor?",
          options: [
            "En la memoria del más rápido",
            "En una variable de cada servidor",
            "En la base de datos que todos ven",
            "En ninguna parte"
          ],
          correctIndex: 2,
          explanation: "Cualquiera puede buscarlo. El error típico es copiarlo a mano entre servidores.",
          concept: "sin-estado",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-servidor-4-e3",
          prompt: "El pedido trae el número de cliente y cualquier servidor busca en la base común. ¿Qué muestra?",
          code: [
            "CLASE Servidor",
            "  base",
            "  CONSTRUIR(b)",
            "    base <- b",
            "  FIN CONSTRUIR",
            "  ACCION carrito(cliente)",
            "    RETORNAR OBTENER(base, cliente)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  base <- MAPA()",
            "  PONER(base, 7, \"2 libros\")",
            "  a <- NUEVO Servidor(base)",
            "  b <- NUEVO Servidor(base)",
            "  ESCRIBIR a.carrito(7) == b.carrito(7)",
            "FIN"
          ],
          acceptedOutputs: ["verdadero"],
          explanation: "Los dos miran la misma base. El error típico es pensar que solo sabe responder el que atendió la primera vez.",
          concept: "sin-estado",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "arq-servidor-5",
      title: "No confíes en el cliente",
      summary: "Lo que llega de afuera se controla en el servidor, siempre.",
      cards: [
        {
          title: "Cualquiera puede escribirte",
          text: "Tu app controla que la cantidad sea positiva. Pero alguien puede mandarle un pedido al servidor sin usar tu app, con lo que quiera.",
          visual: "capsule-guard",
          teaches: ["validar-servidor"]
        },
        {
          title: "Dos controles, dos motivos",
          text: "En el cliente, para avisar rápido y ayudar. En el servidor, para cuidar los datos. El segundo no se puede saltear.",
          code: [
            "CLASE Servidor",
            "  ACCION comprar(cantidad)",
            "    SI cantidad < 1 ENTONCES",
            "      RETORNAR \"400 cantidad inválida\"",
            "    FIN SI",
            "    RETORNAR \"200 ok\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  s <- NUEVO Servidor()",
            "  ESCRIBIR s.comprar(-5)",
            "FIN"
          ],
          output: ["400 cantidad inválida"],
          teaches: ["validar-servidor"]
        },
        {
          title: "El precio, menos que menos",
          text: "Si la app manda el precio, alguien va a mandar 1. El servidor recibe qué producto es y busca él el precio.",
          teaches: ["validar-servidor"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 475,
      exercises: [
        {
          kind: "mc",
          id: "arq-servidor-5-e1",
          prompt: "La app ya revisa que la edad sea 18 o más. ¿Hace falta revisarlo en el servidor?",
          options: [
            "Sí: se le puede hablar sin usar la app",
            "No: sería hacer el trabajo dos veces",
            "Solo si la app es muy usada",
            "No: los clientes no mienten"
          ],
          correctIndex: 0,
          explanation: "El control del cliente se puede saltear. El error típico es verlo como un trabajo repetido.",
          concept: "validar-servidor",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-servidor-5-e2",
          prompt: "En una compra, ¿qué dato tiene que buscar el servidor por su cuenta, aunque la app lo mande?",
          options: [
            "El código del producto",
            "El precio del producto",
            "La cantidad pedida",
            "La dirección de entrega"
          ],
          correctIndex: 1,
          explanation: "El servidor lo sabe y no necesita que se lo digan. El error típico es usar el que manda la app porque ya viene calculado.",
          concept: "validar-servidor",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-servidor-5-e3",
          prompt: "Alguien pide borrar el turno 8. Completá lo que falta controlar:",
          codeTemplate: [
            "CLASE Servidor",
            "  ACCION borrar(turno, quien)",
            "    SI ___ ENTONCES",
            "      RETORNAR \"no es tuyo\"",
            "    FIN SI",
            "    RETORNAR \"borrado\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  s <- NUEVO Servidor()",
            "  ESCRIBIR s.borrar([\"8\", \"Ana\"], \"Leo\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["turno[2] != quien", "turno[2] == quien", "turno[1] == quien"],
              correctIndex: 0
            }
          ],
          explanation: "El turno es de Ana y lo pide Leo. El error típico es revisar que el turno exista y olvidar de quién es.",
          concept: "validar-servidor",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar",
            "listas",
            "posicion-lista",
            "comparaciones"
          ]
        }
      ]
    }
  ]
};
