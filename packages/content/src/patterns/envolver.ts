import type { Topic } from "@learn/shared";

/** Decorador e intermediario */
export const patEnvolver: Topic = {
  id: "pat-envolver",
  title: "Decorador e intermediario",
  description: "Envolver un objeto para sumarle o cuidarlo.",
  lessons: [
    {
      id: "pat-envolver-1",
      title: "Capas de abrigo",
      summary: "Un decorador envuelve un objeto y le agrega algo, sin cambiarlo.",
      cards: [
        {
          title: "Un café con agregados",
          text: "El café vale 100. Lo envolvés con leche y vale 130; con crema, 180. Cada capa suma lo suyo y le pregunta a la de adentro. En inglés, Decorator.",
          visual: "decorator-wrap",
          teaches: ["decorador"]
        },
        {
          title: "Por fuera, igual",
          text: "El café con leche también es un café: responde a las mismas acciones. Por eso se puede volver a envolver.",
          teaches: ["decorador"]
        },
        {
          title: "Sin una clase por mezcla",
          text: "Con 5 agregados hay 32 mezclas posibles. Con decoradores hacen falta 5 clases, no 32.",
          teaches: ["decorador"]
        }
      ],
      soundscape: "machine",
      difficulty: 376,
      exercises: [
        {
          kind: "mc",
          id: "pat-envolver-1-e1",
          prompt: "¿Qué hace un decorador con el objeto que envuelve?",
          options: [
            "Le pide su parte y le suma algo",
            "Lo reemplaza por otro",
            "Lo cambia por dentro",
            "Lo copia varias veces"
          ],
          correctIndex: 0,
          explanation: "El de adentro sigue igual y hace su trabajo. El error típico es pensar que lo modifica.",
          concept: "decorador",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-envolver-1-e2",
          prompt: "Una app de fotos tiene 4 efectos que se pueden mezclar como quieras. ¿Cuántas clases de efecto hacen falta con decoradores?",
          options: ["16", "4", "1", "8"],
          correctIndex: 1,
          explanation: "Las mezclas se arman envolviendo. El error típico es crear una clase por cada combinación, que serían 16.",
          concept: "decorador",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-envolver-1-e3",
          prompt: "Café con leche y crema. Completá la cuenta de la última capa:",
          codeTemplate: ["Café: 100", "Leche(Café): 100 + 30", "Crema(Leche(Café)): ___"],
          blanks: [
            {
              options: ["130 + 50", "100 + 50", "30 + 50"],
              correctIndex: 0
            }
          ],
          explanation: "La crema le suma a lo que ya tenía el café con leche. El error típico es volver a empezar desde el café solo.",
          concept: "decorador",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "pat-envolver-2",
      title: "En código",
      summary: "El envoltorio guarda al de adentro y responde usando su respuesta.",
      cards: [
        {
          title: "La misma acción",
          text: "El envoltorio tiene precio(), igual que el café. Cuando se lo piden, pregunta al de adentro y suma.",
          visual: "decorator-wrap",
          teaches: ["decorador-codigo"]
        },
        {
          title: "Dos clases",
          text: "ConLeche recibe cualquier cosa que tenga precio(). No le importa si ya está envuelta.",
          code: [
            "CLASE Cafe",
            "  ACCION precio()",
            "    RETORNAR 100",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE ConLeche",
            "  adentro",
            "  CONSTRUIR(b)",
            "    adentro <- b",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR adentro.precio() + 30",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  b <- NUEVO ConLeche(NUEVO Cafe())",
            "  ESCRIBIR b.precio()",
            "FIN"
          ],
          output: ["130"],
          teaches: ["decorador-codigo"]
        },
        {
          title: "Se puede repetir",
          text: "¿Doble leche? NUEVO ConLeche(b) envuelve otra vez y da 160. Nadie escribió una clase para eso.",
          teaches: ["decorador-codigo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 377,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-envolver-2-e1",
          prompt: "Se envuelve dos veces. ¿Qué muestra?",
          code: [
            "CLASE Texto",
            "  ACCION ver()",
            "    RETORNAR \"hola\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Marco",
            "  adentro",
            "  CONSTRUIR(t)",
            "    adentro <- t",
            "  FIN CONSTRUIR",
            "  ACCION ver()",
            "    RETORNAR \"[\" + adentro.ver() + \"]\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Marco(NUEVO Marco(NUEVO Texto()))",
            "  ESCRIBIR m.ver()",
            "FIN"
          ],
          acceptedOutputs: ["[[hola]]"],
          explanation: "Cada marco agrega los suyos. El error típico es creer que el segundo reemplaza al primero.",
          concept: "decorador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-envolver-2-e2",
          prompt: "Completá para que el seguro sume 40 a lo que ya valía:",
          codeTemplate: [
            "CLASE Viaje",
            "  ACCION precio()",
            "    RETORNAR 200",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE ConSeguro",
            "  adentro",
            "  CONSTRUIR(v)",
            "    adentro <- v",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  v <- NUEVO ConSeguro(NUEVO Viaje())",
            "  ESCRIBIR v.precio()",
            "FIN"
          ],
          blanks: [
            {
              options: ["40", "200 + 30", "adentro.precio() + 40"],
              correctIndex: 2
            }
          ],
          explanation: "Pregunta al de adentro y suma lo suyo. El error típico es devolver solo el agregado y perder el precio del viaje.",
          concept: "decorador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-envolver-2-e3",
          prompt: "ConLeche es un decorador que suma 30 al precio() de lo que envuelve. ¿Qué necesita cumplir algo para que lo envuelva?",
          options: [
            "Ser exactamente un Cafe",
            "No estar envuelto todavía",
            "Valer más de 30",
            "Tener la acción precio()"
          ],
          correctIndex: 3,
          explanation: "El envoltorio solo le pide eso. El error típico es exigir una clase concreta y no poder repetir capas.",
          concept: "decorador-codigo",
          requires: []
        }
      ]
    },
    {
      id: "pat-envolver-3",
      title: "El orden de las capas",
      summary: "Envolver en otro orden puede dar otro resultado.",
      cards: [
        {
          title: "Medias y zapatos",
          text: "Primero medias, después zapatos. Al revés también se puede, pero no es lo mismo. Con los envoltorios pasa igual.",
          teaches: ["decorador-orden"]
        },
        {
          title: "Sumar y multiplicar",
          text: "Con envío y después impuesto, el impuesto alcanza al envío. Al revés, no.",
          code: [
            "INICIO",
            "  precio <- 100",
            "  envio <- 20",
            "  a <- (precio + envio) * 2",
            "  b <- precio * 2 + envio",
            "  ESCRIBIR a",
            "  ESCRIBIR b",
            "FIN"
          ],
          output: ["240", "220"],
          teaches: ["decorador-orden"]
        },
        {
          title: "Cuándo da igual",
          text: "Si todas las capas suman un número fijo, el orden no importa. Si alguna multiplica, corta o cambia el texto, puede importar: conviene probarlo.",
          visual: "decorator-wrap",
          teaches: ["decorador-orden"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 378,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-envolver-3-e1",
          prompt: "Primero el recargo de 10 y encima el doble. ¿Qué muestra?",
          code: [
            "CLASE Base",
            "  ACCION v()",
            "    RETORNAR 5",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Mas10",
            "  a",
            "  CONSTRUIR(x)",
            "    a <- x",
            "  FIN CONSTRUIR",
            "  ACCION v()",
            "    RETORNAR a.v() + 10",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Doble",
            "  a",
            "  CONSTRUIR(x)",
            "    a <- x",
            "  FIN CONSTRUIR",
            "  ACCION v()",
            "    RETORNAR a.v() * 2",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  d <- NUEVO Doble(NUEVO Mas10(NUEVO Base()))",
            "  ESCRIBIR d.v()",
            "FIN"
          ],
          acceptedOutputs: ["30"],
          explanation: "Adentro da 15 y la capa de afuera lo duplica. El error típico es duplicar primero y responder 20.",
          concept: "decorador-orden",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-envolver-3-e2",
          prompt: "Tres capas suman 10, 20 y 5. ¿Importa el orden?",
          options: [
            "No: el total es el mismo",
            "Sí: la de 20 tiene que ir afuera",
            "Sí: la de 5 tiene que ir adentro",
            "Sí: van de menor a mayor"
          ],
          correctIndex: 0,
          explanation: "Sumar números fijos da igual en cualquier orden. El error típico es suponer que siempre importa.",
          concept: "decorador-orden",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-envolver-3-e3",
          prompt: "Una capa achica el mensaje y la de afuera lo cifra: lo vuelve ilegible sin una clave. Al leerlo, ¿cómo se deshacen?",
          options: [
            "En el mismo orden en que se pusieron",
            "Las dos a la vez",
            "En el orden contrario al que se pusieron",
            "Solo la primera que se puso"
          ],
          correctIndex: 2,
          explanation: "La última capa que se puso es la primera que se saca. El error típico es repetir el orden de ida.",
          concept: "decorador-orden",
          requires: []
        }
      ]
    },
    {
      id: "pat-envolver-4",
      title: "¿Decorador o herencia?",
      summary: "La herencia se elige al escribir la clase; el decorador, al usarla.",
      cards: [
        {
          title: "Hijas para todo",
          text: "CafeConLeche, CafeConCrema, CafeConLecheYCrema... Con herencia cada mezcla pide otra hija. Y no podés agregar crema a un café que ya creaste.",
          visual: "inherit-tree",
          teaches: ["decorador-o-herencia"]
        },
        {
          title: "Cada uno en lo suyo",
          text: "Herencia: algo que ES una variante fija, como un cuadrado que es una figura. Decorador: agregados que se ponen y se mezclan.",
          teaches: ["decorador-o-herencia"]
        },
        {
          title: "Lo que se paga",
          text: "Muchos objetos chicos, uno adentro de otro. Al buscar un error hay que ir abriendo capas para ver quién hizo qué.",
          teaches: ["decorador-o-herencia"]
        }
      ],
      soundscape: "network",
      difficulty: 379,
      exercises: [
        {
          kind: "mc",
          id: "pat-envolver-4-e1",
          prompt: "Un aviso puede sumar sonido, vibración y luz, en cualquier mezcla, mientras el programa corre. ¿Qué conviene?",
          options: [
            "Una hija por mezcla",
            "Una clase con todo",
            "Copiar la clase",
            "Decoradores"
          ],
          correctIndex: 3,
          explanation: "Las mezclas se arman al usarla. El error típico es escribir una hija por combinación y no terminar nunca.",
          concept: "decorador-o-herencia",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-envolver-4-e2",
          prompt: "¿Qué desventaja tienen muchos decoradores encadenados?",
          options: [
            "No se pueden mezclar",
            "Cuesta ver qué capa hizo qué",
            "El objeto de adentro se rompe",
            "Hace falta una hija por capa"
          ],
          correctIndex: 1,
          explanation: "Hay que ir abriendo una por una. El error típico es apilar tantas que nadie puede seguirlas.",
          concept: "decorador-o-herencia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-envolver-4-e3",
          prompt: "Completá qué conviene en cada caso, herencia o decoradores:",
          codeTemplate: [
            "Un perro es un animal: herencia",
            "Un texto con marco y sombra, a elección: ___"
          ],
          blanks: [
            {
              options: ["herencia", "decoradores", "una fábrica"],
              correctIndex: 1
            }
          ],
          explanation: "Se agregan y se sacan. El error típico es heredar de Texto para cada adorno.",
          concept: "decorador-o-herencia",
          requires: []
        }
      ]
    },
    {
      id: "pat-envolver-5",
      title: "Alguien en la puerta",
      summary: "Un intermediario responde en lugar de otro y decide cuándo molestarlo.",
      cards: [
        {
          title: "La secretaria",
          text: "Atiende igual que el jefe, pero antes de pasarte mira si corresponde. En inglés se dice Proxy: alguien que actúa por otro.",
          visual: "proxy-guard",
          teaches: ["intermediario"]
        },
        {
          title: "Para qué se usa",
          text: "Controlar permisos, guardar respuestas para no repetir trabajo, o crear algo pesado recién cuando hace falta.",
          code: [
            "CLASE Archivo",
            "  ACCION leer()",
            "    RETORNAR \"sueldos\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Guardia",
            "  quien",
            "  archivo <- NUEVO Archivo()",
            "  CONSTRUIR(q)",
            "    quien <- q",
            "  FIN CONSTRUIR",
            "  ACCION leer()",
            "    SI quien != \"Ana\" ENTONCES",
            "      RETORNAR \"sin permiso\"",
            "    FIN SI",
            "    RETORNAR archivo.leer()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Guardia(\"Leo\")",
            "  b <- NUEVO Guardia(\"Ana\")",
            "  ESCRIBIR a.leer()",
            "  ESCRIBIR b.leer()",
            "FIN"
          ],
          output: ["sin permiso", "sueldos"],
          teaches: ["intermediario"]
        },
        {
          title: "Se parece al decorador",
          text: "Los dos envuelven. El decorador agrega algo a la respuesta. El intermediario decide si se llega al de adentro, y cuándo.",
          teaches: ["intermediario"]
        }
      ],
      soundscape: "engine",
      difficulty: 380,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-envolver-5-e1",
          prompt: "El de adentro cuenta cuántas veces trabajó. ¿Qué muestra?",
          code: [
            "CLASE Mapa",
            "  veces <- 0",
            "  ACCION calcular()",
            "    veces <- veces + 1",
            "    RETORNAR 42",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Memoria",
            "  mapa",
            "  guardado <- 0",
            "  CONSTRUIR(m)",
            "    mapa <- m",
            "  FIN CONSTRUIR",
            "  ACCION calcular()",
            "    SI guardado == 0 ENTONCES",
            "      guardado <- mapa.calcular()",
            "    FIN SI",
            "    RETORNAR guardado",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Mapa()",
            "  p <- NUEVO Memoria(m)",
            "  a <- p.calcular()",
            "  b <- p.calcular()",
            "  ESCRIBIR m.veces",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation: "La segunda vez responde el intermediario con lo que guardó. El error típico es contar una vez por cada pedido.",
          concept: "intermediario",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-envolver-5-e2",
          prompt: "Antes de mostrar una foto enorme, algo muestra un recuadro gris y la carga recién cuando la mirás. ¿Qué es?",
          options: ["Un observador", "Un armador", "Un intermediario", "Una fachada"],
          correctIndex: 2,
          explanation: "Ocupa su lugar y decide cuándo molestar al de verdad. El error típico es llamarlo fachada: no simplifica varias piezas, reemplaza a una.",
          concept: "intermediario",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-envolver-5-e3",
          prompt: "Completá la diferencia:",
          codeTemplate: ["Decorador: agrega algo a la respuesta", "Intermediario: ___"],
          blanks: [
            {
              options: [
                "decide si llega al de adentro",
                "agrega otra capa de precio",
                "junta varias clases"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Puede no dejarte pasar. El error típico es confundirlos porque los dos envuelven.",
          concept: "intermediario",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-envolver-5-e4",
          prompt: "Escribí el decorador ConQueso: recibe algo con precio() y su propio precio() suma 30.",
          starter: [
            "CLASE Pan",
            "  valor",
            "  CONSTRUIR(v)",
            "    valor <- v",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR valor",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER v",
            "  a <- NUEVO ConQueso(NUEVO Pan(v))",
            "  b <- NUEVO ConQueso(a)",
            "  ESCRIBIR a.precio()",
            "  ESCRIBIR b.precio()",
            "FIN"
          ],
          mustUse: ["CONSTRUIR"],
          tests: [
            { inputs: ["100"], output: ["130", "160"] },
            { inputs: ["50"], output: ["80", "110"] }
          ],
          solution: [
            "CLASE Pan",
            "  valor",
            "  CONSTRUIR(v)",
            "    valor <- v",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR valor",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE ConQueso",
            "  base",
            "  CONSTRUIR(b)",
            "    base <- b",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR base.precio() + 30",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER v",
            "  a <- NUEVO ConQueso(NUEVO Pan(v))",
            "  b <- NUEVO ConQueso(a)",
            "  ESCRIBIR a.precio()",
            "  ESCRIBIR b.precio()",
            "FIN"
          ],
          explanation: "Le pregunta el precio a lo que envuelve, y por eso se puede repetir. El error típico es escribir un precio fijo: el doble queso costaría igual.",
          concept: "decorador-codigo",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "expresiones-aritmeticas", "objeto", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
