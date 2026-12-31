import type { Topic } from "@learn/shared";

/** Objetos */
export const objetos: Topic = {
  id: "para-objetos",
  title: "Objetos",
  description: "Juntar datos y acciones, y resolver con mensajes.",
  lessons: [
    {
      id: "para-objetos-1",
      title: "Datos y acciones juntos",
      summary: "Un objeto junta sus datos con las acciones que los usan.",
      cards: [
        {
          title: "Una cosa que sabe hacer cosas",
          text: "Un objeto junta datos y acciones. La cuenta del dibujo guarda un saldo y sabe depositar: cuando se lo piden, ella misma cambia su saldo.",
          visual: "object-message",
          teaches: ["objeto", "mensaje"]
        },
        {
          title: "Cómo se escribe",
          text: "Arriba van los datos con su valor inicial. Cada ACCION es como una función que vive adentro del objeto y puede cambiar sus datos.",
          code: [
            "OBJETO cuenta",
            "  saldo <- 100",
            "  ACCION depositar(monto)",
            "    saldo <- saldo + monto",
            "  FIN ACCION",
            "FIN OBJETO"
          ],
          visual: "object-message",
          teaches: ["objeto"]
        },
        {
          title: "Mirar un dato",
          text: "Con un punto se nombra lo que hay adentro: cuenta, punto, saldo. Todavía nadie depositó, así que sigue en 100.",
          code: [
            "OBJETO cuenta",
            "  saldo <- 100",
            "  ACCION depositar(monto)",
            "    saldo <- saldo + monto",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  ESCRIBIR cuenta.saldo",
            "FIN"
          ],
          output: ["100"],
          teaches: ["objeto"]
        }
      ],
      soundscape: "machine",
      difficulty: 221,
      exercises: [
        {
          kind: "mc",
          id: "para-objetos-1-e1",
          prompt: "Un ascensor virtual guarda en qué piso está y sabe subir y bajar. ¿Qué son \"subir\" y \"bajar\"?",
          options: ["Sus datos", "Sus acciones", "Sus pisos", "Sus tablas"],
          correctIndex: 1,
          explanation: "El piso es un dato y subir o bajar son acciones que lo cambian. El error típico es mezclar lo que guarda con lo que hace.",
          concept: "objeto",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-objetos-1-e2",
          prompt: "Queremos una lámpara que empiece apagada. Completá su dato:",
          codeTemplate: [
            "OBJETO lampara",
            "  encendida <- ___",
            "  ACCION prender()",
            "    encendida <- 1",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  ESCRIBIR \"Encendida: \", lampara.encendida",
            "FIN"
          ],
          blanks: [
            {
              options: ["1", "2", "0"],
              correctIndex: 2
            }
          ],
          explanation: "Con 0 empieza apagada, y prender la pasaría a 1. El error típico es escribir el valor que deja la acción.",
          concept: "objeto",
          requires: ["mensaje", "estructura-algoritmo", "escribir-salida", "asignacion"]
        },
        {
          kind: "mc",
          id: "para-objetos-1-e3",
          prompt: "¿Qué gana un programa al juntar el saldo y la acción depositar en un objeto?",
          options: [
            "Que cualquier parte puede cambiar el saldo directo",
            "Que la cuenta no necesita guardar datos",
            "Que todo lo de la cuenta está en un solo lugar",
            "Que depositar se ejecuta sin que la llamen"
          ],
          correctIndex: 2,
          explanation: "Quien busque algo de la cuenta sabe dónde mirar. El error típico es creer que la acción se ejecuta sola: hay que pedírsela.",
          concept: "objeto",
          requires: []
        }
      ]
    },
    {
      id: "para-objetos-2",
      title: "Mandar un mensaje",
      summary: "A un objeto se le pide una acción mandándole un mensaje.",
      cards: [
        {
          title: "Pedir, no tocar",
          text: "Para que un objeto haga algo le mandás un mensaje: su nombre, un punto y la acción con sus datos. Él sabe cómo hacerlo.",
          visual: "object-message",
          teaches: ["mensaje"]
        },
        {
          title: "Depositar 50",
          text: "El mensaje llega con el valor 50. La cuenta ejecuta su acción y cambia su propio saldo.",
          code: [
            "OBJETO cuenta",
            "  saldo <- 100",
            "  ACCION depositar(monto)",
            "    saldo <- saldo + monto",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  cuenta.depositar(50)",
            "  ESCRIBIR cuenta.saldo",
            "FIN"
          ],
          output: ["150"],
          visual: "object-message",
          teaches: ["mensaje"]
        },
        {
          title: "El objeto se acuerda",
          text: "El objeto conserva su estado entre un mensaje y otro. Si le mandás dos, el segundo trabaja sobre lo que dejó el primero.",
          code: [
            "OBJETO marcador",
            "  goles <- 0",
            "  ACCION gol()",
            "    goles <- goles + 1",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  marcador.gol()",
            "  marcador.gol()",
            "  ESCRIBIR marcador.goles",
            "FIN"
          ],
          output: ["2"],
          visual: "variable-box",
          teaches: ["mensaje"]
        }
      ],
      soundscape: "network",
      difficulty: 222,
      exercises: [
        {
          kind: "mc",
          id: "para-objetos-2-e1",
          prompt: "En timbre.sonar(3), ¿qué es el 3?",
          options: [
            "Un dato que viaja con el mensaje",
            "La cantidad de objetos del programa",
            "El nombre de la acción que se pide",
            "El valor que devuelve el timbre"
          ],
          correctIndex: 0,
          explanation: "timbre es el objeto, sonar la acción y 3 el dato que recibe. El error típico es confundir el dato con el resultado.",
          concept: "mensaje",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-objetos-2-e2",
          prompt: "El tanque recibe dos mensajes. ¿Cuántos litros quedan?",
          code: [
            "OBJETO tanque",
            "  litros <- 10",
            "  ACCION cargar(cantidad)",
            "    litros <- litros + cantidad",
            "  FIN ACCION",
            "  ACCION usar(cantidad)",
            "    litros <- litros - cantidad",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  tanque.cargar(20)",
            "  tanque.usar(5)",
            "  ESCRIBIR tanque.litros",
            "FIN"
          ],
          acceptedOutputs: ["25"],
          explanation: "10 más 20 es 30, y al usar 5 quedan 25. El error típico es olvidar los 10 litros que ya tenía.",
          concept: "mensaje",
          requires: [
            "objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "para-objetos-2-e3",
          prompt: "Ordená el objeto alcancía, el mensaje y la salida:",
          steps: [
            "OBJETO alcancia",
            "monedas <- 5",
            "ACCION agregar(cantidad)",
            "monedas <- monedas + cantidad",
            "FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "alcancia.agregar(3)",
            "ESCRIBIR alcancia.monedas",
            "FIN"
          ],
          explanation: "Primero se describe el objeto con su dato y su acción, después se le manda el mensaje y se mira el resultado, 8. El error típico es mirar antes de agregar.",
          concept: "mensaje",
          requires: [
            "objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-objetos-3",
      title: "El objeto cuida su dato",
      summary: "Una acción puede revisar un pedido antes de cambiar los datos.",
      cards: [
        {
          title: "Un portero para el dato",
          text: "Si todos los cambios pasan por las acciones, el objeto puede revisar cada pedido. Los que no corresponden, los rechaza.",
          visual: "condition-branch",
          teaches: ["objeto-protege"]
        },
        {
          title: "No alcanza el saldo",
          text: "Se piden 150 y hay 100. La acción pregunta antes de restar y el saldo queda como estaba.",
          code: [
            "OBJETO billetera",
            "  saldo <- 100",
            "  ACCION retirar(monto)",
            "    SI monto <= saldo ENTONCES",
            "      saldo <- saldo - monto",
            "    SI NO",
            "      ESCRIBIR \"No alcanza\"",
            "    FIN SI",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  billetera.retirar(150)",
            "  ESCRIBIR billetera.saldo",
            "FIN"
          ],
          output: ["No alcanza", "100"],
          visual: "condition-branch",
          teaches: ["objeto-protege"]
        },
        {
          title: "La regla en un solo lugar",
          text: "La regla \"no se puede quedar en negativo\" está escrita una sola vez, adentro del objeto. Mientras los cambios pasen por las acciones, nadie se la puede olvidar.",
          visual: "object-message",
          teaches: ["objeto-protege"]
        }
      ],
      soundscape: "machine",
      difficulty: 223,
      exercises: [
        {
          kind: "mc",
          id: "para-objetos-3-e1",
          prompt: "¿Por qué conviene que el saldo cambie solo a través de las acciones de la cuenta?",
          options: [
            "Porque así el saldo ocupa menos lugar",
            "Porque la cuenta puede rechazar cambios inválidos",
            "Porque el programa no puede hacer restas",
            "Porque las acciones se ejecutan más rápido"
          ],
          correctIndex: 1,
          explanation: "La acción revisa antes de cambiar el dato. El error típico es pensar que es por velocidad y no por seguridad.",
          concept: "objeto-protege",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-objetos-3-e2",
          prompt: "El aula tiene 2 lugares. Completá para que no entre nadie más cuando está llena:",
          codeTemplate: [
            "OBJETO aula",
            "  lugares <- 2",
            "  ACCION entrar()",
            "    SI lugares ___ 0 ENTONCES",
            "      lugares <- lugares - 1",
            "    FIN SI",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  aula.entrar()",
            "  aula.entrar()",
            "  aula.entrar()",
            "  ESCRIBIR aula.lugares",
            "FIN"
          ],
          blanks: [
            {
              options: [">=", ">", "<"],
              correctIndex: 1
            }
          ],
          explanation: "Solo se resta si queda algún lugar, y termina en 0. El error típico es usar >=, que deja entrar uno de más y da -1.",
          concept: "objeto-protege",
          requires: [
            "objeto",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "para-objetos-3-e3",
          prompt: "Se piden dos subidas de volumen. ¿En qué nivel queda?",
          code: [
            "OBJETO volumen",
            "  nivel <- 8",
            "  ACCION subir(cuanto)",
            "    SI nivel + cuanto <= 10 ENTONCES",
            "      nivel <- nivel + cuanto",
            "    FIN SI",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  volumen.subir(5)",
            "  volumen.subir(1)",
            "  ESCRIBIR volumen.nivel",
            "FIN"
          ],
          acceptedOutputs: ["9"],
          explanation: "Subir 5 pasaría de 10 y se rechaza; subir 1 lleva a 9. El error típico es sumar los dos pedidos y responder 14.",
          concept: "objeto-protege",
          requires: [
            "objeto",
            "mensaje",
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
      id: "para-objetos-4",
      title: "Objetos que colaboran",
      summary: "Un programa con objetos avanza porque se mandan mensajes entre ellos.",
      cards: [
        {
          title: "Cada uno, su parte",
          text: "El pedido no toca el saldo: le pide a la cuenta que pague. La cuenta cambia lo suyo y el pedido, lo suyo.",
          visual: "objects-collaborate",
          teaches: ["objetos-colaboran"]
        },
        {
          title: "El pago del dibujo",
          text: "El programa manda un solo mensaje, al pedido. Adentro de esa acción, el pedido le habla a la cuenta.",
          code: [
            "OBJETO cuenta",
            "  saldo <- 100",
            "  ACCION pagar(monto)",
            "    saldo <- saldo - monto",
            "  FIN ACCION",
            "FIN OBJETO",
            "OBJETO pedido",
            "  estado <- \"pendiente\"",
            "  ACCION confirmar(monto)",
            "    cuenta.pagar(monto)",
            "    estado <- \"pagado\"",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  pedido.confirmar(30)",
            "  ESCRIBIR cuenta.saldo",
            "  ESCRIBIR pedido.estado",
            "FIN"
          ],
          output: ["70", "pagado"],
          visual: "objects-collaborate",
          teaches: ["objetos-colaboran"]
        },
        {
          title: "Quién sabe qué",
          text: "El pedido no necesita saber cómo se descuenta. Si la cuenta cambia su forma de pagar, el pedido sigue igual.",
          visual: "objects-collaborate",
          teaches: ["objetos-colaboran"]
        }
      ],
      soundscape: "network",
      difficulty: 224,
      exercises: [
        {
          kind: "mc",
          id: "para-objetos-4-e1",
          prompt: "El mozo le pide un café a la cocina y no sabe usar la cafetera. ¿Qué idea de objetos muestra?",
          options: [
            "Un solo objeto tiene que saber hacer todo",
            "El mozo cambia los datos de la cocina",
            "La cocina y el mozo son el mismo objeto",
            "Cada uno hace su parte y pide lo demás"
          ],
          correctIndex: 3,
          explanation: "El mozo manda un mensaje y la cocina sabe cómo cumplirlo. El error típico es querer que un objeto se encargue de todo.",
          concept: "objetos-colaboran",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-objetos-4-e2",
          prompt: "¿Cuántas entradas quedan en la boletería?",
          code: [
            "OBJETO boleteria",
            "  entradas <- 20",
            "  ACCION vender(cantidad)",
            "    entradas <- entradas - cantidad",
            "  FIN ACCION",
            "FIN OBJETO",
            "OBJETO grupo",
            "  personas <- 4",
            "  ACCION comprar()",
            "    boleteria.vender(personas)",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  grupo.comprar()",
            "  ESCRIBIR boleteria.entradas",
            "FIN"
          ],
          acceptedOutputs: ["16"],
          explanation: "El grupo le pide 4 a la boletería, que baja de 20 a 16. El error típico es descontar una sola entrada por haber un solo mensaje.",
          concept: "objetos-colaboran",
          requires: [
            "objeto",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "para-objetos-4-e3",
          prompt: "En ese programa, ¿quién cambia la cantidad de entradas?",
          options: [
            "La boletería, cuando recibe el mensaje",
            "El grupo, cuando decide comprar",
            "El programa principal, después del mensaje",
            "Las personas del grupo, de a una"
          ],
          correctIndex: 0,
          explanation: "Cada objeto cambia solo sus propios datos. El error típico es decir que fue el grupo: él solo hizo el pedido.",
          concept: "objetos-colaboran",
          requires: []
        }
      ]
    },
    {
      id: "para-objetos-5",
      title: "Cuándo ayudan",
      summary: "Los objetos sirven cuando hay cosas con estado propio y comportamiento.",
      cards: [
        {
          title: "Cosas con vida propia",
          text: "Un jugador, un pedido o una cuenta tienen datos que cambian y acciones propias. Ahí los objetos ordenan mucho.",
          visual: "objects-collaborate",
          teaches: ["cuando-objetos"]
        },
        {
          title: "Cuándo sobran",
          text: "Para una cuenta suelta alcanza una función. Un objeto sin estado que recordar agrega vueltas y no aporta nada.",
          code: [
            "FUNCION aGrados(fahrenheit)",
            "  RETORNAR (fahrenheit - 32) * 5 / 9",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR aGrados(212)",
            "FIN"
          ],
          output: ["100"],
          visual: "function-machine",
          teaches: ["cuando-objetos"]
        },
        {
          title: "Esto recién empieza",
          text: "Clases, herencia y polimorfismo son herramientas para trabajar con muchos objetos. Las vas a ver en su propia sección.",
          visual: "objects-collaborate",
          teaches: ["cuando-objetos"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 225,
      exercises: [
        {
          kind: "mc",
          id: "para-objetos-5-e1",
          prompt: "¿Cuál de estas cosas pide a gritos un objeto?",
          options: [
            "La cuenta de cuántos días tiene un año",
            "El cambio de kilómetros a metros",
            "Un personaje con vida, energía y movimientos",
            "La suma de dos números que da la persona"
          ],
          correctIndex: 2,
          explanation: "El personaje tiene estado que cambia y acciones propias. El error típico es crear objetos para cálculos que no recuerdan nada.",
          concept: "cuando-objetos",
          requires: []
        },
        {
          kind: "mc",
          id: "para-objetos-5-e2",
          prompt: "Un programa solo convierte pesos a dólares. Alguien propone un objeto \"conversor\". ¿Qué le dirías?",
          options: [
            "Que los objetos no pueden hacer cuentas",
            "Que hacen falta dos objetos, uno por moneda",
            "Que sin objetos el programa no funciona",
            "Que con una función alcanza: no guarda estado"
          ],
          correctIndex: 3,
          explanation: "No hay nada que recordar entre una conversión y otra. El error típico es usar objetos en todo porque parecen más completos.",
          concept: "cuando-objetos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-objetos-5-e3",
          prompt: "El termo recuerda cuánto queda. ¿Qué muestra?",
          code: [
            "OBJETO termo",
            "  cebadas <- 12",
            "  ACCION cebar()",
            "    cebadas <- cebadas - 1",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  PARA ronda <- 1 HASTA 5 HACER",
            "    termo.cebar()",
            "  FIN PARA",
            "  ESCRIBIR \"Quedan \", termo.cebadas",
            "FIN"
          ],
          acceptedOutputs: ["Quedan 7"],
          explanation: "Son cinco mensajes y cada uno resta 1: de 12 a 7. El error típico es creer que el objeto vuelve a empezar en cada mensaje.",
          concept: "cuando-objetos",
          requires: [
            "objeto",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "para-objetos-5-e4",
          prompt: "Escribí el objeto alcancia: empieza con total en 0 y tiene la acción guardar(monto), que lo suma.",
          starter: [
            "INICIO",
            "  LEER monto",
            "  alcancia.guardar(monto)",
            "  alcancia.guardar(5)",
            "  ESCRIBIR alcancia.total",
            "FIN"
          ],
          mustUse: ["OBJETO", "ACCION"],
          tests: [
            { inputs: ["10"], output: ["15"] },
            { inputs: ["0"], output: ["5"] }
          ],
          solution: [
            "OBJETO alcancia",
            "  total <- 0",
            "  ACCION guardar(monto)",
            "    total <- total + monto",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  LEER monto",
            "  alcancia.guardar(monto)",
            "  alcancia.guardar(5)",
            "  ESCRIBIR alcancia.total",
            "FIN"
          ],
          explanation: "El dato y la acción que lo cambia viven juntos. El error típico es escribir total <- monto, que pisa lo que ya había.",
          concept: "objeto",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "expresiones-aritmeticas", "mensaje"]
        }
      ]
    }
  ]
};
