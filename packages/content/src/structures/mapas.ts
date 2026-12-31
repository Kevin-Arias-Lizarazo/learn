import type { Topic } from "@learn/shared";

/** Mapas */
export const mapas: Topic = {
  id: "estr-mapas",
  title: "Mapas",
  description: "Encontrar un valor por su nombre.",
  lessons: [
    {
      id: "estr-mapas-1",
      title: "Clave y valor",
      summary: "Un mapa une cada clave con un valor.",
      cards: [
        {
          title: "Como un diccionario",
          text: "Buscás una palabra y encontrás su significado. En un mapa, la palabra es la clave y el significado es el valor.",
          visual: "map-lookup",
          teaches: ["mapa"]
        },
        {
          title: "Poner y obtener",
          text: "PONER(mapa, clave, valor) guarda. OBTENER(mapa, clave) responde el valor de esa clave. MAPA() crea uno vacío.",
          code: [
            "INICIO",
            "  agenda <- MAPA()",
            "  PONER(agenda, \"ana\", 4211)",
            "  PONER(agenda, \"beto\", 5520)",
            "  ESCRIBIR OBTENER(agenda, \"beto\")",
            "FIN"
          ],
          output: ["5520"],
          teaches: ["mapa"]
        },
        {
          title: "Una clave, un valor",
          text: "Las claves no se repiten. Si ponés otra vez una que ya está, el valor nuevo reemplaza al anterior. LONGITUD(mapa) dice cuántas claves hay.",
          teaches: ["mapa"]
        }
      ],
      soundscape: "memory",
      difficulty: 181,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-mapas-1-e1",
          prompt: "El kiosco cambia un precio. ¿Qué muestra?",
          code: [
            "INICIO",
            "  precios <- MAPA()",
            "  PONER(precios, \"alfajor\", 800)",
            "  PONER(precios, \"agua\", 600)",
            "  PONER(precios, \"alfajor\", 950)",
            "  ESCRIBIR OBTENER(precios, \"alfajor\"), \" \", LONGITUD(precios)",
            "FIN"
          ],
          acceptedOutputs: ["950 2"],
          explanation: "El segundo precio reemplaza al primero y siguen siendo dos productos. El error típico es contar tres.",
          concept: "mapa",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-mapas-1-e2",
          prompt: "En un mapa de países y capitales, donde preguntás por el país, ¿cuál es la clave?",
          options: ["La capital", "El número de orden", "Los dos juntos", "El país"],
          correctIndex: 3,
          explanation: "La clave es aquello por lo que preguntás. El error típico es confundirla con la respuesta.",
          concept: "mapa",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-mapas-1-e3",
          prompt: "Completá para guardar que el vuelo AR12 sale por la puerta 7:",
          codeTemplate: [
            "INICIO",
            "  puertas <- MAPA()",
            "  PONER(puertas, ___)",
            "  ESCRIBIR OBTENER(puertas, \"AR12\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["7, \"AR12\"", "\"AR12\", 7", "\"puerta\", 7"],
              correctIndex: 1
            }
          ],
          explanation: "Primero la clave, por la que vas a preguntar, y después el valor. El error típico es darlas vuelta: después nadie encuentra AR12.",
          concept: "mapa",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion"]
        }
      ]
    },
    {
      id: "estr-mapas-2",
      title: "Si la clave no está",
      summary: "Antes de obtener, conviene preguntar si la clave existe.",
      cards: [
        {
          title: "Nadie con ese nombre",
          text: "Si pedís una clave que no está, no hay valor para responder: es un error. Hay que preguntar antes.",
          visual: "map-lookup",
          teaches: ["clave-ausente"]
        },
        {
          title: "TIENE",
          text: "TIENE(mapa, clave) da verdadero o falso. Con un SI elegís qué hacer cuando la clave falta.",
          code: [
            "INICIO",
            "  stock <- MAPA()",
            "  PONER(stock, \"lápiz\", 40)",
            "  SI TIENE(stock, \"goma\") ENTONCES",
            "    ESCRIBIR OBTENER(stock, \"goma\")",
            "  SI NO",
            "    ESCRIBIR \"no vendemos\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["no vendemos"],
          teaches: ["clave-ausente"]
        },
        {
          title: "Falta no es cero",
          text: "Una goma con stock 0 está en el mapa: se vende, pero se agotó. Si la clave no está, el mapa no tiene ningún dato de ese producto.",
          teaches: ["clave-ausente"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 182,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-mapas-2-e1",
          prompt: "Un producto está agotado. ¿Qué muestra?",
          code: [
            "INICIO",
            "  stock <- MAPA()",
            "  PONER(stock, \"vela\", 0)",
            "  SI TIENE(stock, \"vela\") ENTONCES",
            "    ESCRIBIR \"quedan \", OBTENER(stock, \"vela\")",
            "  SI NO",
            "    ESCRIBIR \"no existe\"",
            "  FIN SI",
            "FIN"
          ],
          acceptedOutputs: ["quedan 0"],
          explanation: "La clave está, aunque su valor sea 0. El error típico es tratar el cero como si el producto no existiera.",
          concept: "clave-ausente",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-mapas-2-e2",
          prompt: "Completá para que no falle si el usuario no está registrado:",
          codeTemplate: [
            "INICIO",
            "  puntos <- MAPA()",
            "  PONER(puntos, \"mia\", 30)",
            "  SI ___ ENTONCES",
            "    ESCRIBIR OBTENER(puntos, \"leo\")",
            "  SI NO",
            "    ESCRIBIR \"sin registrar\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "TIENE(puntos, \"leo\")",
                "TIENE(puntos, \"mia\")",
                "LONGITUD(puntos) > 0"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Se pregunta por la misma clave que se va a pedir. El error típico es comprobar que haya algo en el mapa, que no asegura nada sobre leo.",
          concept: "clave-ausente",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "estr-mapas-2-e3",
          prompt: "¿Qué significa que una clave no esté en un mapa de notas por alumno?",
          options: [
            "Que ese alumno tiene un 0",
            "Que ese alumno no tiene nota cargada",
            "Que el mapa está vacío",
            "Que la nota se borró por error"
          ],
          correctIndex: 1,
          explanation: "No hay dato: es distinto de tener un cero. El error típico es suponer un valor que nadie cargó.",
          concept: "clave-ausente",
          requires: []
        }
      ]
    },
    {
      id: "estr-mapas-3",
      title: "Contar con un mapa",
      summary: "La clave es la cosa y el valor es cuántas veces apareció.",
      cards: [
        {
          title: "Votos en papel",
          text: "Para contar votos hacés una rayita al lado de cada nombre. Con un mapa: la clave es el nombre y el valor, la cuenta.",
          visual: "counter",
          teaches: ["contar-mapa"]
        },
        {
          title: "La primera vez es especial",
          text: "Si la clave no estaba, se pone 1. Si estaba, se guarda lo que había más uno.",
          code: [
            "INICIO",
            "  votos <- [\"sí\", \"no\", \"sí\"]",
            "  m <- MAPA()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    v <- votos[i]",
            "    SI TIENE(m, v) ENTONCES",
            "      PONER(m, v, OBTENER(m, v) + 1)",
            "    SI NO",
            "      PONER(m, v, 1)",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR OBTENER(m, \"sí\")",
            "FIN"
          ],
          output: ["2"],
          teaches: ["contar-mapa"]
        },
        {
          title: "Una sola pasada",
          text: "Sin mapa, por cada nombre recorrerías la lista entera. Con mapa pasás una vez y tenés todas las cuentas.",
          teaches: ["contar-mapa"]
        }
      ],
      soundscape: "engine",
      difficulty: 183,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-mapas-3-e1",
          prompt: "Se cuentan ventas por sabor. ¿Qué muestra?",
          code: [
            "INICIO",
            "  m <- MAPA()",
            "  PONER(m, \"limón\", 1)",
            "  PONER(m, \"coco\", 1)",
            "  PONER(m, \"limón\", OBTENER(m, \"limón\") + 1)",
            "  PONER(m, \"limón\", OBTENER(m, \"limón\") + 1)",
            "  ESCRIBIR OBTENER(m, \"limón\"), OBTENER(m, \"coco\")",
            "FIN"
          ],
          acceptedOutputs: ["31"],
          explanation: "limón llega a 3 y coco sigue en 1. El error típico es sumar los dos sabores en una sola cuenta.",
          concept: "contar-mapa",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "estr-mapas-3-e2",
          prompt: "Al contar, aparece una clave que no estaba. ¿Qué se guarda?",
          options: ["Un 0", "Nada", "Un 1", "El total"],
          correctIndex: 2,
          explanation: "Es su primera aparición, y ya cuenta. El error típico es arrancar en 0 y quedar siempre con uno de menos.",
          concept: "contar-mapa",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-mapas-3-e3",
          prompt: "La clave ya está en el mapa. Completá para sumar uno:",
          codeTemplate: [
            "INICIO",
            "  visitas <- MAPA()",
            "  PONER(visitas, \"inicio\", 9)",
            "  PONER(visitas, \"inicio\", ___)",
            "  ESCRIBIR OBTENER(visitas, \"inicio\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["1", "LONGITUD(visitas) + 1", "OBTENER(visitas, \"inicio\") + 1"],
              correctIndex: 2
            }
          ],
          explanation: "Se lee lo que había, se suma uno y se vuelve a guardar. El error típico es guardar un 1 y perder la cuenta anterior.",
          concept: "contar-mapa",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-mapas-4",
      title: "Por qué es tan rápido",
      summary: "Una cuenta con la clave dice en qué casillero mirar.",
      cards: [
        {
          title: "Los buzones del edificio",
          text: "El cartero no lee todos los buzones: el número del departamento le dice cuál es. Un mapa hace una cuenta con la clave y va directo.",
          teaches: ["funcion-hash"]
        },
        {
          title: "La función hash",
          text: "Esa cuenta se llama función hash. Esta recibe cuántas letras tiene la clave, y el resto da un casillero del 0 al 3. Con la misma clave da siempre lo mismo.",
          code: [
            "FUNCION casillero(letras)",
            "  RETORNAR letras MOD 4",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR casillero(3)",
            "  ESCRIBIR casillero(6)",
            "FIN"
          ],
          output: ["3", "2"],
          teaches: ["funcion-hash"]
        },
        {
          title: "Cuando dos coinciden",
          text: "Dos claves pueden caer en el mismo casillero: es una colisión. Se guardan juntas y se comparan ahí. Con buen reparto, buscar es O(1) en promedio.",
          visual: "hash-buckets",
          teaches: ["funcion-hash"]
        }
      ],
      soundscape: "machine",
      difficulty: 184,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-mapas-4-e1",
          prompt: "Hay 5 casilleros y la cuenta usa el número de socio. ¿A cuál va el socio 23?",
          code: [
            "FUNCION casillero(socio)",
            "  RETORNAR socio MOD 5",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR casillero(23)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "23 dividido 5 da 4 y sobran 3. El error típico es responder 4, que es el resultado de la división y no el resto.",
          concept: "funcion-hash",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "operador-mod",
            "funcion",
            "fin-funcion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "estr-mapas-4-e2",
          prompt: "Dos claves distintas cayeron en el mismo casillero. ¿Qué pasa?",
          options: [
            "Quedan las dos ahí y se comparan al buscar",
            "La segunda borra a la primera",
            "El mapa deja de funcionar",
            "La segunda se guarda sin clave"
          ],
          correctIndex: 0,
          explanation: "Es una colisión y está prevista. El error típico es pensar que cada casillero admite una sola clave.",
          concept: "funcion-hash",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-mapas-4-e3",
          prompt: "Una función hash mala manda todas las claves al casillero 0. ¿Qué se pierde?",
          options: [
            "Los datos: se borran entre sí",
            "La velocidad: hay que revisar todas",
            "El orden en que se agregaron",
            "Nada, funciona igual de rápido"
          ],
          correctIndex: 1,
          explanation: "Los datos siguen estando, pero se busca uno por uno. El error típico es creer que con cualquier cuenta es rápido.",
          concept: "funcion-hash",
          requires: []
        }
      ]
    },
    {
      id: "estr-mapas-5",
      title: "Recorrer un mapa",
      summary: "CLAVES da una lista con todas las claves.",
      cards: [
        {
          title: "Primero las claves",
          text: "Un mapa no tiene posición 1 ni 2. CLAVES(mapa) te da una lista de claves, y una lista sí se puede recorrer.",
          visual: "list-traverse",
          teaches: ["recorrer-mapa"]
        },
        {
          title: "De cada clave, su valor",
          text: "Con cada clave pedís su valor. Así sumás, mostrás o buscás el mayor.",
          code: [
            "INICIO",
            "  gastos <- MAPA()",
            "  PONER(gastos, \"luz\", 300)",
            "  PONER(gastos, \"gas\", 200)",
            "  k <- CLAVES(gastos)",
            "  total <- 0",
            "  PARA i <- 1 HASTA LONGITUD(k) HACER",
            "    total <- total + OBTENER(gastos, k[i])",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["500"],
          teaches: ["recorrer-mapa"]
        },
        {
          title: "No cuentes con el orden",
          text: "Según el lenguaje, las claves pueden salir en cualquier orden. Si te importa, ordená la lista de claves antes de recorrerla.",
          teaches: ["recorrer-mapa"]
        }
      ],
      soundscape: "network",
      difficulty: 185,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-mapas-5-e1",
          prompt: "¿Cuántos productos se están por agotar?",
          code: [
            "INICIO",
            "  stock <- MAPA()",
            "  PONER(stock, \"té\", 2)",
            "  PONER(stock, \"café\", 50)",
            "  PONER(stock, \"mate\", 1)",
            "  k <- CLAVES(stock)",
            "  pocos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(k) HACER",
            "    SI OBTENER(stock, k[i]) < 5 ENTONCES",
            "      pocos <- pocos + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pocos",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "té y mate tienen menos de 5. El error típico es sumar las cantidades en vez de contar los productos.",
          concept: "recorrer-mapa",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "posicion-lista",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-mapas-5-e2",
          prompt: "Completá para sumar la edad de cada persona:",
          codeTemplate: [
            "INICIO",
            "  edades <- MAPA()",
            "  PONER(edades, \"ana\", 20)",
            "  PONER(edades, \"luz\", 32)",
            "  k <- CLAVES(edades)",
            "  suma <- 0",
            "  PARA i <- 1 HASTA 2 HACER",
            "    suma <- suma + ___",
            "  FIN PARA",
            "  ESCRIBIR suma",
            "FIN"
          ],
          blanks: [
            {
              options: ["k[i]", "OBTENER(edades, k[i])", "OBTENER(edades, i)"],
              correctIndex: 1
            }
          ],
          explanation: "k[i] es el nombre, y con ese nombre se pide la edad. El error típico es sumar la clave o pedir por el número de vuelta.",
          concept: "recorrer-mapa",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "estr-mapas-5-e3",
          prompt: "Necesitás mostrar un mapa de contactos en orden alfabético. ¿Qué hacés?",
          options: [
            "Recorrerlo: ya sale en orden",
            "Ordenar los teléfonos de menor a mayor",
            "Agregar los contactos otra vez",
            "Ordenar la lista de claves y recorrerla"
          ],
          correctIndex: 3,
          explanation: "El mapa no promete ningún orden. El error típico es ver que una vez salió ordenado y confiar en eso.",
          concept: "recorrer-mapa",
          requires: []
        },
        {
          kind: "write_code",
          id: "estr-mapas-5-e4",
          prompt: "Leé cuántos votos hay y después cada voto. Mostrá cuántos sacó mate; si nadie lo votó, mostrá 0.",
          mustUse: ["MAPA"],
          tests: [
            { inputs: ["4", "mate", "café", "mate", "té"], output: ["2"] },
            { inputs: ["1", "café"], output: ["0"] },
            { inputs: ["3", "mate", "mate", "mate"], output: ["3"] }
          ],
          solution: [
            "INICIO",
            "  votos <- MAPA()",
            "  PONER(votos, \"mate\", 0)",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER v",
            "    SI TIENE(votos, v) ENTONCES",
            "      PONER(votos, v, OBTENER(votos, v) + 1)",
            "    SI NO",
            "      PONER(votos, v, 1)",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR OBTENER(votos, \"mate\")",
            "FIN"
          ],
          explanation: "Si la clave ya está, se suma 1; si no, se estrena con 1. El error típico es pedir OBTENER de una clave que todavía no existe.",
          concept: "contar-mapa",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
