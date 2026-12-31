import type { Topic } from "@learn/shared";

/** Datos de cada objeto */
export const atributos: Topic = {
  id: "obj-atributos",
  title: "Datos de cada objeto",
  description: "Lo que cada objeto guarda y cómo cambia.",
  lessons: [
    {
      id: "obj-atributos-1",
      title: "Atributos",
      summary: "Los datos que guarda un objeto se llaman atributos.",
      cards: [
        {
          title: "Un nombre para los datos",
          text: "A los datos de un objeto se los llama atributos. En Perro, los atributos son nombre y edad.",
          visual: "class-mold",
          teaches: ["atributo"]
        },
        {
          title: "Leer y cambiar",
          text: "Con el punto leés un atributo o le das otro valor. Se comporta como una variable que vive adentro del objeto.",
          code: [
            "CLASE Pelicula",
            "  titulo <- \"Eco\"",
            "  minutos <- 90",
            "FIN CLASE",
            "INICIO",
            "  estreno <- NUEVO Pelicula()",
            "  estreno.minutos <- estreno.minutos + 15",
            "  ESCRIBIR estreno.titulo, \": \", estreno.minutos",
            "FIN"
          ],
          output: ["Eco: 105"],
          teaches: ["atributo"]
        },
        {
          title: "Solo los que declaró la clase",
          text: "No podés pedirle a un objeto un atributo que su clase no nombra. Si Pelicula no tiene director, estreno tampoco.",
          teaches: ["atributo"]
        }
      ],
      soundscape: "memory",
      difficulty: 256,
      exercises: [
        {
          kind: "mc",
          id: "obj-atributos-1-e1",
          prompt: "¿Cuáles serían atributos de una canción?",
          options: [
            "Reproducirse y pausarse",
            "La lista donde está guardada",
            "Quien la está escuchando",
            "Su título y su duración"
          ],
          correctIndex: 3,
          explanation: "Los atributos son datos propios de la canción. El error típico es mezclarlos con lo que se puede hacer con ella.",
          concept: "atributo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-atributos-1-e2",
          prompt: "¿Qué muestra el programa después de los dos cambios?",
          code: [
            "CLASE Heladera",
            "  grados <- 5",
            "FIN CLASE",
            "INICIO",
            "  cocina <- NUEVO Heladera()",
            "  cocina.grados <- cocina.grados - 2",
            "  cocina.grados <- cocina.grados * 2",
            "  ESCRIBIR cocina.grados",
            "FIN"
          ],
          acceptedOutputs: ["6"],
          explanation: "De 5 baja a 3 y el doble es 6. El error típico es hacer las dos cuentas sobre el 5 inicial.",
          concept: "atributo",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-atributos-1-e3",
          prompt: "La clase Libro solo tiene título y páginas. ¿Qué pasa si pedís libro.autor?",
          options: [
            "Da error, porque la clase no tiene ese atributo",
            "Muestra un texto vacío y sigue",
            "Se agrega el autor a la clase",
            "Muestra el título en su lugar"
          ],
          correctIndex: 0,
          explanation: "Un objeto solo tiene lo que su clase nombra. El error típico es suponer que se crea solo al pedirlo.",
          concept: "atributo",
          requires: ["mensaje"]
        }
      ]
    },
    {
      id: "obj-atributos-2",
      title: "Cada uno guarda lo suyo",
      summary: "Dos objetos de la misma clase tienen estados independientes.",
      cards: [
        {
          title: "El mensaje va a uno",
          text: "Cuando le mandás un mensaje a un objeto, cambia ese y nada más. El otro, aunque salió del mismo molde, no se entera.",
          visual: "own-state",
          teaches: ["estado-propio"]
        },
        {
          title: "El partido",
          text: "locales recibe dos goles y visitas uno. Cada objeto lleva su cuenta.",
          code: [
            "CLASE Equipo",
            "  goles <- 0",
            "  ACCION gol()",
            "    goles <- goles + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  locales <- NUEVO Equipo()",
            "  visitas <- NUEVO Equipo()",
            "  locales.gol()",
            "  visitas.gol()",
            "  locales.gol()",
            "  ESCRIBIR locales.goles, \" a \", visitas.goles",
            "FIN"
          ],
          output: ["2 a 1"],
          teaches: ["estado-propio"]
        },
        {
          title: "Mismo código, otro dueño",
          text: "La acción está escrita una sola vez. Cuando dice goles, se refiere a los goles del objeto que recibió el mensaje.",
          visual: "own-state",
          teaches: ["estado-propio"]
        }
      ],
      soundscape: "memory",
      difficulty: 257,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-atributos-2-e1",
          prompt: "Tres mensajes, dos billeteras. ¿Qué muestra?",
          code: [
            "CLASE Billetera",
            "  plata <- 100",
            "  ACCION gastar(cuanto)",
            "    plata <- plata - cuanto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  mia <- NUEVO Billetera()",
            "  tuya <- NUEVO Billetera()",
            "  mia.gastar(30)",
            "  tuya.gastar(10)",
            "  mia.gastar(20)",
            "  ESCRIBIR mia.plata",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "mia recibió 30 y 20: de 100 queda 50. El error típico es descontarle también los 10 de la otra.",
          concept: "estado-propio",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-atributos-2-e2",
          prompt: "Dos luces de la misma clase. Mandás cocina.prender(). ¿Qué pasa con la del patio?",
          options: [
            "También se prende",
            "Se apaga para compensar",
            "Sigue como estaba",
            "Deja de existir"
          ],
          correctIndex: 2,
          explanation: "El mensaje fue para cocina. El error típico es creer que compartir la clase es compartir el estado.",
          concept: "estado-propio",
          requires: ["mensaje"]
        },
        {
          kind: "fill_blank",
          id: "obj-atributos-2-e3",
          prompt: "Queremos que sume un punto solo Vera. Completá:",
          codeTemplate: [
            "CLASE Jugadora",
            "  puntos <- 0",
            "  ACCION anotar()",
            "    puntos <- puntos + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  vera <- NUEVO Jugadora()",
            "  olga <- NUEVO Jugadora()",
            "  ___.anotar()",
            "  ESCRIBIR vera.puntos, \"-\", olga.puntos",
            "FIN"
          ],
          blanks: [
            {
              options: ["olga", "vera", "Jugadora"],
              correctIndex: 1
            }
          ],
          explanation: "El objeto que va antes del punto es el que recibe el mensaje. El error típico es mandárselo a la clase.",
          concept: "estado-propio",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-atributos-3",
      title: "Con qué valor empieza",
      summary: "El valor inicial de un atributo dice cómo nace el objeto.",
      cards: [
        {
          title: "Nacer con sentido",
          text: "Un contador nace en 0, una puerta nace cerrada, un pedido nace pendiente. Ese primer valor es parte del diseño.",
          visual: "variable-box",
          teaches: ["valor-inicial"]
        },
        {
          title: "Un pedido recién hecho",
          text: "Nadie le dijo nada al pedido y ya sabe en qué estado está. El valor inicial evita que un dato quede sin definir.",
          code: [
            "CLASE Pedido",
            "  estado <- \"pendiente\"",
            "  ACCION enviar()",
            "    estado <- \"en camino\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  cena <- NUEVO Pedido()",
            "  ESCRIBIR cena.estado",
            "  cena.enviar()",
            "  ESCRIBIR cena.estado",
            "FIN"
          ],
          output: ["pendiente", "en camino"],
          teaches: ["valor-inicial"]
        },
        {
          title: "El mismo para todos",
          text: "Todos los objetos nacen con el mismo valor inicial. Si cada uno necesita el suyo, hay otra herramienta: la vas a ver al construir objetos.",
          teaches: ["valor-inicial"]
        }
      ],
      soundscape: "machine",
      difficulty: 258,
      exercises: [
        {
          kind: "mc",
          id: "obj-atributos-3-e1",
          prompt: "Una clase Semáforo tiene el atributo luz. ¿Con qué valor conviene que nazca?",
          options: [
            "\"verde\", para que nadie espere",
            "\"amarillo\", porque está en el medio",
            "Sin valor, hasta que alguien lo ponga",
            "\"rojo\", porque es lo más seguro"
          ],
          correctIndex: 3,
          explanation: "Nacer en rojo evita un accidente mientras arranca. El error típico es dejarlo sin valor y que falle al leerlo.",
          concept: "valor-inicial",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-atributos-3-e2",
          prompt: "¿En qué estado queda la segunda puerta?",
          code: [
            "CLASE Puerta",
            "  estado <- \"cerrada\"",
            "  ACCION abrir()",
            "    estado <- \"abierta\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  frente <- NUEVO Puerta()",
            "  fondo <- NUEVO Puerta()",
            "  frente.abrir()",
            "  ESCRIBIR fondo.estado",
            "FIN"
          ],
          acceptedOutputs: ["cerrada"],
          explanation: "fondo no recibió ningún mensaje y conserva su valor inicial. El error típico es mirar el último cambio sin ver a quién le tocó.",
          concept: "valor-inicial",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-atributos-3-e3",
          prompt: "Queremos que, después de perder una, queden 2 vidas. Completá:",
          codeTemplate: [
            "CLASE Partida",
            "  vidas <- ___",
            "  ACCION perder()",
            "    vidas <- vidas - 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  juego <- NUEVO Partida()",
            "  juego.perder()",
            "  ESCRIBIR juego.vidas",
            "FIN"
          ],
          blanks: [
            {
              options: ["3", "2", "0"],
              correctIndex: 0
            }
          ],
          explanation: "Nace con 3 y al perder una quedan 2. El error típico es poner el valor que se ve al final.",
          concept: "valor-inicial",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-atributos-4",
      title: "Dos nombres, un objeto",
      summary: "Asignar un objeto a otra variable no lo copia.",
      cards: [
        {
          title: "Un apodo no es un clon",
          text: "Si a tu perro le decís Rocco y también Gordo, sigue siendo uno solo. Con los objetos pasa igual: dos variables pueden nombrar al mismo.",
          teaches: ["misma-referencia"]
        },
        {
          title: "Se nota al cambiarlo",
          text: "otra no es una copia: es otro nombre para la misma lista de compras. Lo que hacés con un nombre se ve con el otro.",
          code: [
            "CLASE Compras",
            "  cosas <- 0",
            "  ACCION agregar()",
            "    cosas <- cosas + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  lista <- NUEVO Compras()",
            "  otra <- lista",
            "  otra.agregar()",
            "  ESCRIBIR lista.cosas",
            "FIN"
          ],
          output: ["1"],
          teaches: ["misma-referencia"]
        },
        {
          title: "Con los números es distinto",
          text: "Cuando copiás un número, cada variable guarda el suyo. Con un objeto, lo que se copia es la manera de llegar a él.",
          visual: "variable-box",
          teaches: ["misma-referencia"]
        },
        {
          title: "Para tener dos, dos NUEVO",
          text: "Cada NUEVO crea un objeto. Si querés dos separados, usá NUEVO dos veces.",
          visual: "class-mold",
          teaches: ["misma-referencia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 259,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-atributos-4-e1",
          prompt: "¿Cuánto vale la cuenta de ana?",
          code: [
            "CLASE Cuenta",
            "  saldo <- 10",
            "FIN CLASE",
            "INICIO",
            "  ana <- NUEVO Cuenta()",
            "  hogar <- ana",
            "  hogar.saldo <- 80",
            "  ESCRIBIR ana.saldo",
            "FIN"
          ],
          acceptedOutputs: ["80"],
          explanation: "ana y hogar nombran al mismo objeto. El error típico es creer que hogar es una copia y responder 10.",
          concept: "misma-referencia",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "obj-atributos-4-e2",
          prompt: "Escribís b <- a, y a es un objeto. ¿Cuántos objetos hay?",
          options: [
            "Dos iguales, uno por variable",
            "Uno, con dos nombres",
            "Ninguno, porque se pisan",
            "Dos, y el segundo está vacío"
          ],
          correctIndex: 1,
          explanation: "No se usó NUEVO otra vez, así que no apareció ningún objeto. El error típico es pensar en una copia, como con los números.",
          concept: "misma-referencia",
          requires: ["instancia", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "obj-atributos-4-e3",
          prompt: "Queremos dos mazos separados, así que el segundo no debe cambiar. Completá:",
          codeTemplate: [
            "CLASE Mazo",
            "  cartas <- 40",
            "FIN CLASE",
            "INICIO",
            "  uno <- NUEVO Mazo()",
            "  dos <- ___",
            "  uno.cartas <- 37",
            "  ESCRIBIR dos.cartas",
            "FIN"
          ],
          blanks: [
            {
              options: ["uno", "uno.cartas", "NUEVO Mazo()"],
              correctIndex: 2
            }
          ],
          explanation: "Con otro NUEVO hay dos objetos y el segundo sigue en 40. El error típico es escribir uno, que da dos nombres al mismo mazo.",
          concept: "misma-referencia",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        }
      ]
    },
    {
      id: "obj-atributos-5",
      title: "Iguales o el mismo",
      summary: "Dos objetos con los mismos datos siguen siendo dos.",
      cards: [
        {
          title: "Gemelos",
          text: "Dos remeras idénticas son iguales, pero no son la misma: si manchás una, la otra sigue limpia. Con los objetos pasa lo mismo.",
          visual: "own-state",
          teaches: ["identidad"]
        },
        {
          title: "Qué compara ==",
          text: "Entre objetos, == pregunta si son el mismo, no si se parecen. Para saber si se parecen, compará sus datos.",
          code: [
            "CLASE Moneda",
            "  valor <- 5",
            "FIN CLASE",
            "INICIO",
            "  una <- NUEVO Moneda()",
            "  otra <- NUEVO Moneda()",
            "  ESCRIBIR una == otra",
            "  ESCRIBIR una.valor == otra.valor",
            "FIN"
          ],
          output: ["falso", "verdadero"],
          teaches: ["identidad"]
        },
        {
          title: "Pensá qué necesitás",
          text: "¿Querés saber si es exactamente ese turno, o si es a la misma hora? Son preguntas distintas y se escriben distinto.",
          teaches: ["identidad"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 260,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-atributos-5-e1",
          prompt: "Hay un solo NUEVO. ¿Qué responde la comparación?",
          code: [
            "CLASE Llave",
            "  puerta <- 1",
            "FIN CLASE",
            "INICIO",
            "  original <- NUEVO Llave()",
            "  llavero <- original",
            "  ESCRIBIR original == llavero",
            "FIN"
          ],
          acceptedOutputs: ["verdadero"],
          explanation: "Las dos variables nombran al mismo objeto. El error típico es pensar que con dos nombres hay dos llaves.",
          concept: "identidad",
          requires: [
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "obj-atributos-5-e2",
          prompt: "Dos boletos distintos tienen el mismo destino y precio. ¿Qué da boleto1 == boleto2?",
          options: [
            "verdadero, porque tienen los mismos datos",
            "verdadero, porque son de la misma clase",
            "falso, porque son dos objetos",
            "falso, porque el precio no se compara"
          ],
          correctIndex: 2,
          explanation: "Entre objetos, == pregunta si son el mismo. El error típico es suponer que mira los datos.",
          concept: "identidad",
          requires: ["comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "obj-atributos-5-e3",
          prompt: "Queremos saber si las dos entradas son para la misma fila. Completá:",
          codeTemplate: [
            "CLASE Entrada",
            "  fila <- 3",
            "FIN CLASE",
            "INICIO",
            "  mia <- NUEVO Entrada()",
            "  tuya <- NUEVO Entrada()",
            "  ESCRIBIR \"Misma fila: \", ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["mia == tuya", "mia.fila == tuya.fila", "mia.fila == tuya"],
              correctIndex: 1
            }
          ],
          explanation: "Hay que comparar el dato, no los objetos. El error típico es usar mia == tuya, que da falso porque son dos entradas.",
          concept: "identidad",
          requires: [
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "comparaciones"
          ]
        },
        {
          kind: "write_code",
          id: "obj-atributos-5-e4",
          prompt: "Escribí la clase Contador: valor empieza en 0 y la acción subir() le suma 1.",
          starter: [
            "INICIO",
            "  a <- NUEVO Contador()",
            "  b <- NUEVO Contador()",
            "  LEER veces",
            "  PARA i <- 1 HASTA veces HACER",
            "    a.subir()",
            "  FIN PARA",
            "  b.subir()",
            "  ESCRIBIR a.valor",
            "  ESCRIBIR b.valor",
            "FIN"
          ],
          mustUse: ["CLASE", "ACCION"],
          tests: [
            { inputs: ["3"], output: ["3", "1"] },
            { inputs: ["1"], output: ["1", "1"] }
          ],
          solution: [
            "CLASE Contador",
            "  valor <- 0",
            "  ACCION subir()",
            "    valor <- valor + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Contador()",
            "  b <- NUEVO Contador()",
            "  LEER veces",
            "  PARA i <- 1 HASTA veces HACER",
            "    a.subir()",
            "  FIN PARA",
            "  b.subir()",
            "  ESCRIBIR a.valor",
            "  ESCRIBIR b.valor",
            "FIN"
          ],
          explanation: "Cada objeto lleva su propia cuenta. El error típico es olvidar FIN ACCION antes de FIN CLASE.",
          concept: "estado-propio",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "expresiones-aritmeticas", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
