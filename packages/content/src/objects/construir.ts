import type { Topic } from "@learn/shared";

/** Construir objetos */
export const construir: Topic = {
  id: "obj-construir",
  title: "Construir objetos",
  description: "Que cada objeto nazca con los datos que necesita.",
  lessons: [
    {
      id: "obj-construir-1",
      title: "Nacer con datos",
      summary: "Un constructor recibe los datos con los que nace el objeto.",
      cards: [
        {
          title: "Crear y después llenar cansa",
          text: "Hasta ahora creabas un objeto y después le cambiabas los datos uno por uno. Es fácil olvidarse de alguno.",
          teaches: ["constructor"]
        },
        {
          title: "Darlos al crear",
          text: "Con NUEVO podés pasar los datos entre paréntesis. El objeto los recibe y nace completo, como en el dibujo.",
          visual: "constructor-build",
          teaches: ["constructor"]
        },
        {
          title: "CONSTRUIR",
          text: "CONSTRUIR es lo primero que se ejecuta cuando nace un objeto: guarda los datos en los atributos. Por eso titular y saldo se escriben sin valor inicial.",
          code: [
            "CLASE Cuenta",
            "  titular",
            "  saldo",
            "  CONSTRUIR(quien, cuanto)",
            "    titular <- quien",
            "    saldo <- cuanto",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  cuenta <- NUEVO Cuenta(\"Ana\", 100)",
            "  ESCRIBIR cuenta.titular",
            "  ESCRIBIR cuenta.saldo",
            "FIN"
          ],
          output: ["Ana", "100"],
          teaches: ["constructor"]
        }
      ],
      soundscape: "machine",
      difficulty: 266,
      exercises: [
        {
          kind: "mc",
          id: "obj-construir-1-e1",
          prompt: "¿Cuándo se ejecuta CONSTRUIR?",
          options: [
            "Cada vez que se manda un mensaje",
            "Al empezar el programa, siempre",
            "Una vez, cuando nace cada objeto",
            "Cuando el objeto deja de usarse"
          ],
          correctIndex: 2,
          explanation: "NUEVO crea el objeto y lo construye en ese momento. El error típico es pensar que hay que llamarlo aparte.",
          concept: "constructor",
          requires: ["instancia"]
        },
        {
          kind: "predict_output",
          id: "obj-construir-1-e2",
          prompt: "¿Qué muestra el programa?",
          code: [
            "CLASE Camiseta",
            "  dorsal",
            "  CONSTRUIR(numero)",
            "    dorsal <- numero",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  arquero <- NUEVO Camiseta(1)",
            "  delantero <- NUEVO Camiseta(9)",
            "  ESCRIBIR arquero.dorsal + delantero.dorsal",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation: "Cada camiseta nació con su número: 1 y 9. El error típico es creer que las dos quedan con el último.",
          concept: "constructor",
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
          id: "obj-construir-1-e3",
          prompt: "¿Qué gana el programa con un constructor?",
          options: [
            "Que ningún objeto queda a medio llenar",
            "Que los objetos ocupan menos lugar",
            "Que ya no hacen falta atributos",
            "Que los datos no pueden cambiar después"
          ],
          correctIndex: 0,
          explanation: "Los datos se piden al crear, así que no se olvidan. El error típico es pensar que quedan fijos para siempre.",
          concept: "constructor",
          requires: []
        }
      ]
    },
    {
      id: "obj-construir-2",
      title: "Escribir un constructor",
      summary: "El constructor pasa cada dato recibido a su atributo.",
      cards: [
        {
          title: "Un dato, un atributo",
          text: "Los datos llegan en el orden en que los escribís entre paréntesis. Adentro, cada uno va a su atributo.",
          visual: "constructor-build",
          teaches: ["escribir-constructor"]
        },
        {
          title: "El orden importa",
          text: "Primero la ciudad y después los grados. Si los das vuelta, el programa no se queja: guarda cada cosa en el lugar equivocado.",
          code: [
            "CLASE Pronostico",
            "  ciudad",
            "  grados",
            "  CONSTRUIR(donde, cuantos)",
            "    ciudad <- donde",
            "    grados <- cuantos",
            "  FIN CONSTRUIR",
            "  ACCION resumen()",
            "    RETORNAR ciudad + \": \" + grados",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  hoy <- NUEVO Pronostico(\"Salta\", 24)",
            "  ESCRIBIR hoy.resumen()",
            "FIN"
          ],
          output: ["Salta: 24"],
          teaches: ["escribir-constructor"]
        },
        {
          title: "Ni más ni menos",
          text: "Si CONSTRUIR pide dos datos, NUEVO tiene que darle dos. Con uno solo, el programa da error antes de crear nada.",
          teaches: ["escribir-constructor"]
        }
      ],
      soundscape: "terminal",
      difficulty: 267,
      exercises: [
        {
          kind: "fill_blank",
          id: "obj-construir-2-e1",
          prompt: "Completá el constructor para que guarde el nombre:",
          codeTemplate: [
            "CLASE Barco",
            "  nombre",
            "  CONSTRUIR(elegido)",
            "    nombre <- ___",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  velero <- NUEVO Barco(\"Brisa\")",
            "  ESCRIBIR velero.nombre",
            "FIN"
          ],
          blanks: [
            {
              options: ["elegido", "nombre", "velero"],
              correctIndex: 0
            }
          ],
          explanation: "elegido trae el dato que llegó con NUEVO. El error típico es asignar el atributo a sí mismo, que todavía no tiene valor.",
          concept: "escribir-constructor",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "order_steps",
          id: "obj-construir-2-e2",
          prompt: "Ordená la clase Taza con su constructor y su uso:",
          steps: [
            "CLASE Taza",
            "color",
            "CONSTRUIR(pintura)",
            "color <- pintura",
            "FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "mate <- NUEVO Taza(\"verde\")",
            "ESCRIBIR mate.color",
            "FIN"
          ],
          explanation: "El atributo se nombra, el constructor lo llena, y recién entonces se crea. El error típico es cerrar la clase antes del constructor.",
          concept: "escribir-constructor",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "obj-construir-2-e3",
          prompt: "CONSTRUIR(nombre, edad) y alguien escribe NUEVO Persona(30, \"Lola\"). ¿Qué pasa?",
          options: [
            "Los datos se acomodan solos por su tipo",
            "Se crea, pero con los datos cambiados de lugar",
            "El programa cambia el orden del constructor",
            "Se crea sin nombre y sin edad"
          ],
          correctIndex: 1,
          explanation: "Los datos se asignan por orden, no por lo que significan. El error típico es confiar en que el programa se da cuenta.",
          concept: "escribir-constructor",
          requires: ["instancia", "constructor"]
        }
      ]
    },
    {
      id: "obj-construir-3",
      title: "Unos llegan, otros no",
      summary: "No todos los atributos tienen que venir de afuera.",
      cards: [
        {
          title: "Lo que siempre empieza igual",
          text: "El dueño de una cuenta llega con NUEVO, pero los movimientos siempre arrancan en 0. Ese no hace falta pedirlo.",
          visual: "constructor-build",
          teaches: ["datos-del-constructor"]
        },
        {
          title: "Mezcla de los dos",
          text: "nombre llega al crear. leidas arranca en 0 para todos y no aparece en el constructor.",
          code: [
            "CLASE Libro",
            "  titulo",
            "  leidas <- 0",
            "  CONSTRUIR(nombre)",
            "    titulo <- nombre",
            "  FIN CONSTRUIR",
            "  ACCION leer(paginas)",
            "    leidas <- leidas + paginas",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  novela <- NUEVO Libro(\"Niebla\")",
            "  novela.leer(30)",
            "  ESCRIBIR novela.titulo, \" \", novela.leidas",
            "FIN"
          ],
          output: ["Niebla 30"],
          teaches: ["datos-del-constructor"]
        },
        {
          title: "Calcular al nacer",
          text: "El constructor también puede calcular. Si una fiesta recibe los invitados, puede decidir sola cuántas mesas prepara.",
          teaches: ["datos-del-constructor"]
        }
      ],
      soundscape: "machine",
      difficulty: 268,
      exercises: [
        {
          kind: "mc",
          id: "obj-construir-3-e1",
          prompt: "Un juego nuevo siempre empieza en el nivel 1 y con el nombre de quien juega. ¿Qué pide el constructor?",
          options: [
            "Solo el nivel",
            "El nombre y el nivel",
            "Ninguno de los dos",
            "Solo el nombre"
          ],
          correctIndex: 3,
          explanation: "El nivel es igual para todos: alcanza con un valor inicial. El error típico es pedir datos que ya se saben.",
          concept: "datos-del-constructor",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-construir-3-e2",
          prompt: "El constructor calcula. ¿Cuántas mesas prepara?",
          code: [
            "CLASE Fiesta",
            "  mesas",
            "  CONSTRUIR(invitados)",
            "    mesas <- invitados DIV 8 + 1",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  casamiento <- NUEVO Fiesta(20)",
            "  ESCRIBIR casamiento.mesas",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "20 DIV 8 da 2, más 1 son 3 mesas. El error típico es olvidar la mesa que se agrega.",
          concept: "datos-del-constructor",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "division-entera",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-construir-3-e3",
          prompt: "El tanque recibe su tamaño y siempre nace vacío. Completá:",
          codeTemplate: [
            "CLASE Tanque",
            "  capacidad",
            "  litros <- ___",
            "  CONSTRUIR(tamano)",
            "    capacidad <- tamano",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  chacra <- NUEVO Tanque(1000)",
            "  ESCRIBIR chacra.capacidad - chacra.litros",
            "FIN"
          ],
          blanks: [
            {
              options: ["1000", "1", "0"],
              correctIndex: 2
            }
          ],
          explanation: "Nace vacío, así que quedan 1000 litros libres. El error típico es ponerle el tamaño y que nazca lleno.",
          concept: "datos-del-constructor",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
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
      id: "obj-construir-4",
      title: "Nacer bien",
      summary: "El constructor puede impedir que un objeto nazca con datos imposibles.",
      cards: [
        {
          title: "Un control en la puerta",
          text: "¿Una persona con -5 años? El constructor es el mejor lugar para evitarlo: es el único camino para nacer.",
          teaches: ["nacer-valido"]
        },
        {
          title: "Corregir lo imposible",
          text: "Si la edad es negativa, guarda 0. Todos los objetos de esta clase nacen con una edad posible.",
          code: [
            "CLASE Persona",
            "  edad",
            "  CONSTRUIR(anios)",
            "    SI anios < 0 ENTONCES",
            "      edad <- 0",
            "    SI NO",
            "      edad <- anios",
            "    FIN SI",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  rara <- NUEVO Persona(-5)",
            "  comun <- NUEVO Persona(40)",
            "  ESCRIBIR rara.edad",
            "  ESCRIBIR comun.edad",
            "FIN"
          ],
          output: ["0", "40"],
          teaches: ["nacer-valido"]
        },
        {
          title: "Avisar es otra opción",
          text: "A veces conviene corregir y a veces avisar. Lo que no conviene es dejar pasar el dato y que falle mucho después.",
          visual: "test-cases",
          teaches: ["nacer-valido"]
        }
      ],
      soundscape: "machine",
      difficulty: 269,
      exercises: [
        {
          kind: "mc",
          id: "obj-construir-4-e1",
          prompt: "¿Por qué revisar los datos en el constructor y no más tarde?",
          options: [
            "Porque así ningún objeto llega a existir mal",
            "Porque después no se pueden usar decisiones",
            "Porque el constructor se ejecuta muchas veces",
            "Porque los atributos no se pueden cambiar"
          ],
          correctIndex: 0,
          explanation: "Si nace bien, el resto del programa puede confiar. El error típico es revisar en cada lugar donde se usa.",
          concept: "nacer-valido",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-construir-4-e2",
          prompt: "¿Qué capacidad tiene el teatro?",
          code: [
            "CLASE Teatro",
            "  butacas",
            "  CONSTRUIR(pedidas)",
            "    SI pedidas > 500 ENTONCES",
            "      butacas <- 500",
            "    SI NO",
            "      butacas <- pedidas",
            "    FIN SI",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  colon <- NUEVO Teatro(800)",
            "  ESCRIBIR colon.butacas",
            "FIN"
          ],
          acceptedOutputs: ["500"],
          explanation: "800 pasa el máximo y el constructor lo corrige a 500. El error típico es suponer que guarda lo que se le pide.",
          concept: "nacer-valido",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-construir-4-e3",
          prompt: "Un dado tiene por lo menos 4 caras. Completá la condición que corrige:",
          codeTemplate: [
            "CLASE Dado",
            "  caras",
            "  CONSTRUIR(cuantas)",
            "    caras <- cuantas",
            "    SI caras ___ 4 ENTONCES",
            "      caras <- 4",
            "    FIN SI",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  chico <- NUEVO Dado(2)",
            "  grande <- NUEVO Dado(20)",
            "  ESCRIBIR chico.caras + grande.caras",
            "FIN"
          ],
          blanks: [
            {
              options: [">", "<", "=="],
              correctIndex: 1
            }
          ],
          explanation: "El 2 se corrige a 4 y el 20 queda: suman 24. El error típico es usar >, que arruina el dado grande.",
          concept: "nacer-valido",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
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
      id: "obj-construir-5",
      title: "Construir de a muchos",
      summary: "Podés crear objetos directamente en una lista y usarlos por su posición.",
      cards: [
        {
          title: "NUEVO adentro de una lista",
          text: "Podés crear objetos directamente en una lista, sin ponerle un nombre a cada uno. Después los encontrás por su posición.",
          visual: "list-boxes",
          teaches: ["crear-en-lista"]
        },
        {
          title: "Tres pasajeros",
          text: "Cada NUEVO de la lista recibe un nombre distinto. El bucle los saluda a todos.",
          code: [
            "CLASE Pasajero",
            "  nombre",
            "  CONSTRUIR(quien)",
            "    nombre <- quien",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  micro <- [NUEVO Pasajero(\"Ema\"), NUEVO Pasajero(\"Gino\"), NUEVO Pasajero(\"Lía\")]",
            "  PARA asiento <- 1 HASTA 3 HACER",
            "    ESCRIBIR asiento, \" \", micro[asiento].nombre",
            "  FIN PARA",
            "FIN"
          ],
          output: ["1 Ema", "2 Gino", "3 Lía"],
          teaches: ["crear-en-lista"]
        },
        {
          title: "Cuidado con repetir el mismo",
          text: "Si creás uno solo y lo ponés tres veces en la lista, tenés un objeto con tres lugares. Para tres distintos hacen falta tres NUEVO.",
          teaches: ["crear-en-lista"]
        }
      ],
      soundscape: "engine",
      difficulty: 270,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-construir-5-e1",
          prompt: "Se suman los precios de la lista. ¿Qué muestra?",
          code: [
            "CLASE Plato",
            "  precio",
            "  CONSTRUIR(valor)",
            "    precio <- valor",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  mesa <- [NUEVO Plato(70), NUEVO Plato(50), NUEVO Plato(30)]",
            "  cuenta <- 0",
            "  PARA i <- 1 HASTA LONGITUD(mesa) HACER",
            "    cuenta <- cuenta + mesa[i].precio",
            "  FIN PARA",
            "  ESCRIBIR cuenta",
            "FIN"
          ],
          acceptedOutputs: ["150"],
          explanation: "70 más 50 más 30 es 150. El error típico es sumar las posiciones y no los precios.",
          concept: "crear-en-lista",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-construir-5-e2",
          prompt: "robot <- NUEVO Robot() y después equipo <- [robot, robot]. ¿Cuántos robots hay?",
          options: [
            "Dos robots iguales",
            "Tres: uno suelto y dos en la lista",
            "Uno, anotado dos veces",
            "Ninguno, porque se repite"
          ],
          correctIndex: 2,
          explanation: "Hubo un solo NUEVO. El error típico es contar los lugares de la lista en vez de los objetos creados.",
          concept: "crear-en-lista",
          requires: ["instancia", "asignacion", "listas"]
        },
        {
          kind: "fill_blank",
          id: "obj-construir-5-e3",
          prompt: "Completá para que la segunda mascota sea otra, con su propio nombre:",
          codeTemplate: [
            "CLASE Mascota",
            "  nombre",
            "  CONSTRUIR(como)",
            "    nombre <- como",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  mora <- NUEVO Mascota(\"Mora\")",
            "  casa <- [mora, ___]",
            "  ESCRIBIR casa[1].nombre, \" y \", casa[2].nombre",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Mascota(\"Uma\")", "mora", "NUEVO Mascota(\"Mora\")"],
              correctIndex: 0
            }
          ],
          explanation: "Otro NUEVO con otro nombre da dos mascotas distintas. El error típico es repetir mora y tener la misma dos veces.",
          concept: "crear-en-lista",
          requires: [
            "clase-molde",
            "instancia",
            "constructor",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "write_code",
          id: "obj-construir-5-e4",
          prompt: "Escribí la clase Libro. Al construirse recibe un título y las páginas, y los guarda en titulo y paginas.",
          starter: [
            "INICIO",
            "  LEER cantidad",
            "  l <- NUEVO Libro(\"Faro\", cantidad)",
            "  ESCRIBIR l.titulo",
            "  ESCRIBIR l.paginas",
            "FIN"
          ],
          mustUse: ["CLASE", "CONSTRUIR"],
          tests: [
            { inputs: ["120"], output: ["Faro", "120"] },
            { inputs: ["80"], output: ["Faro", "80"] }
          ],
          solution: [
            "CLASE Libro",
            "  titulo",
            "  paginas",
            "  CONSTRUIR(t, p)",
            "    titulo <- t",
            "    paginas <- p",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  LEER cantidad",
            "  l <- NUEVO Libro(\"Faro\", cantidad)",
            "  ESCRIBIR l.titulo",
            "  ESCRIBIR l.paginas",
            "FIN"
          ],
          explanation: "CONSTRUIR recibe los datos y los guarda en los atributos. El error típico es darle al parámetro el mismo nombre que al atributo y guardar uno en sí mismo.",
          concept: "constructor",
          requires: ["mensaje", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "clase-molde", "instancia"]
        }
      ]
    }
  ]
};
