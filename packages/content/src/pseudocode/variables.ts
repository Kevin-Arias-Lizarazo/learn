import type { Topic } from "@learn/shared";

/** Variables */
export const variables: Topic = {
  id: "pseudo-variables",
  title: "Variables",
  description: "Cajas con nombre que guardan valores que pueden cambiar.",
  lessons: [
    {
      id: "s1-l2",
      title: "Variables y asignación",
      summary:
        "Una variable es una caja con un nombre que guarda un valor que puede cambiar. La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda.",
      cards: [
        {
          title: "Una caja con nombre",
          text: "Una variable es una caja con un nombre que guarda un valor. Por ejemplo, la variable edad puede guardar 15. Ese valor puede cambiar más adelante.",
          visual: "variable-box",
          teaches: ["variables"]
        },
        {
          title: "Guardar con <-",
          text: "La asignación guarda un valor con una flecha: edad <- 15 guarda 15 en edad. A la izquierda va el nombre de la variable y a la derecha, el valor.",
          visual: "variable-box",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        },
        {
          title: "Se sobrescribe",
          text: "Cada asignación reemplaza el valor anterior.",
          code: [
            "INICIO",
            "  edad <- 15",
            "  edad <- 20",
            "  ESCRIBIR edad",
            "FIN"
          ],
          output: ["20"],
          visual: "variable-box",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "memory",
      difficulty: 61,
      exercises: [
        {
          kind: "mc",
          id: "s1-l2-e5",
          prompt: "Después de x <- 3 y luego x <- 8, ¿cuánto vale x?",
          options: ["3", "8", "11", "0"],
          correctIndex: 1,
          explanation:
            "La segunda asignación reemplaza el valor anterior: x pasa de 3 a 8. El error típico es sumar los valores y responder 11 en lugar de quedarse con el último.",
          concept: "asignacion-sobrescribe",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-l2-e6",
          prompt: "Completá la asignación para guardar el texto \"Ana\" en la variable nombre:",
          codeTemplate: ["INICIO", "  nombre <- ___", "  ESCRIBIR nombre", "FIN"],
          blanks: [{ options: ["\"Fin\"", "\"Beto\"", "\"Ana\""], correctIndex: 2 }],
          explanation:
            "La asignación guarda el texto Ana en nombre y ESCRIBIR lo muestra sin comillas. El error típico es elegir otro texto o confundir el valor con el nombre de la variable.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l2-e7",
          prompt: "Ordená un algoritmo que guarda 7 en numero y lo muestra:",
          steps: ["INICIO", "numero <- 7", "ESCRIBIR numero", "FIN"],
          explanation:
            "Primero se guarda el valor con la asignación, después se muestra y al final se cierra con FIN. El error típico es mostrar la variable antes de asignarle un valor.",
          concept: "asignacion",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-variables-2",
      title: "Leer asignaciones",
      summary:
        "Para leer asignaciones se sigue el valor de cada variable línea por línea; una copia guarda el valor de ese momento.",
      cards: [
        {
          title: "Seguir el valor",
          text: "Para leer asignaciones, anotá el valor de cada variable línea por línea.",
          code: [
            "INICIO",
            "  a <- 4",
            "  b <- a",
            "  ESCRIBIR b",
            "FIN"
          ],
          output: ["4"],
          visual: "variable-box",
          teaches: ["seguimiento-variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Copiar no es atar",
          text: "Cuando hacés b <- a, b recibe una copia del valor actual de a. Si después a cambia, b conserva el valor que ya tenía.",
          visual: "variable-box",
          teaches: ["seguimiento-variables"]
        },
        {
          title: "El último valor queda",
          text: "Si una variable se asigna varias veces, al leerla vale lo último que guardó antes de esa línea. Seguí el orden para no mezclar valores.",
          visual: "variable-box",
          teaches: ["seguimiento-variables", "asignacion-sobrescribe"]
        }
      ],
      soundscape: "terminal",
      difficulty: 62,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-variables-2-e1",
          prompt: "Después de cambiar a, ¿qué número muestra el algoritmo con b?",
          code: [
            "INICIO",
            "  a <- 4",
            "  b <- a",
            "  a <- 7",
            "  ESCRIBIR b",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation:
            "b guarda una copia del valor de a cuando valía 4, y no cambia aunque a pase a 7. El error típico es creer que b sigue a a después de la copia.",
          concept: "seguimiento-variables",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-variables-2-e2",
          prompt: "Después de x <- 5 y y <- x, ¿qué pasa si x <- 9?",
          options: [
            "y vale lo mismo que x",
            "y también pasa a valer 9",
            "y conserva el valor 5",
            "y queda sin ningún valor"
          ],
          correctIndex: 2,
          explanation:
            "La asignación y <- x copió el valor 5 en el momento; luego x cambia sin tocar a y. El error típico es pensar que y queda atada a x para siempre.",
          concept: "seguimiento-variables",
          requires: ["variables", "asignacion", "asignacion-sobrescribe"]
        },
        {
          kind: "order_steps",
          id: "pseudo-variables-2-e3",
          prompt: "Ordená las líneas para que y reciba el valor actual de x y después se muestre:",
          steps: ["INICIO", "x <- 2", "y <- x", "ESCRIBIR y", "FIN"],
          explanation:
            "Primero x recibe 2, después y copia ese valor y al final se muestra. El error típico es copiar y <- x antes de que x tenga valor.",
          concept: "seguimiento-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-variables-2-e4",
          prompt: "Completá la asignación que copia el valor actual de a en b:",
          codeTemplate: [
            "INICIO",
            "  a <- 9",
            "  b <- ___",
            "  ESCRIBIR b",
            "FIN"
          ],
          blanks: [{ options: ["a", "6", "b"], correctIndex: 0 }],
          explanation:
            "Para copiar el valor de a se escribe b <- a, con la variable a a la derecha. El error típico es escribir b <- b o un número fijo distinto del valor de a.",
          concept: "seguimiento-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-variables-3",
      title: "Escribir asignaciones",
      summary:
        "Para escribir una asignación van el nombre de la variable, la flecha <- y el valor; el nombre evita espacios y describe qué guarda.",
      cards: [
        {
          title: "Izquierda y derecha",
          text: "En una asignación, el nombre de la variable va a la izquierda de <- y el valor a la derecha.",
          code: [
            "INICIO",
            "  total <- 10",
            "  ESCRIBIR total",
            "FIN"
          ],
          output: ["10"],
          visual: "variable-box",
          teaches: ["escritura-asignacion", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Nombres claros",
          text: "Usá nombres sin espacios que digan qué guardan: edad, nombre o precio. Un nombre como x1 sirve, pero edad se entiende mejor. No empieces con número.",
          visual: "variable-box",
          teaches: ["escritura-asignacion", "variables"]
        },
        {
          title: "Errores al escribir",
          text: "Para asignar no uses =: va <-. Tampoco pongas el valor a la izquierda ni dejes el nombre con espacios.",
          visual: "variable-box",
          teaches: ["escritura-asignacion", "asignacion"]
        }
      ],
      soundscape: "memory",
      difficulty: 63,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-variables-3-e1",
          prompt: "Completá el nombre de la variable que guarda la ciudad:",
          codeTemplate: ["INICIO", "  ___ <- \"Rosario\"", "  ESCRIBIR ciudad", "FIN"],
          blanks: [{ options: ["ciudad", "Rosario", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "La variable se llama ciudad y guarda el texto Rosario; ESCRIBIR después muestra ese valor. El error típico es poner el valor a la izquierda en lugar del nombre.",
          concept: "escritura-asignacion",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-variables-3-e2",
          prompt: "¿Cuál asignación guarda 8 en la variable puntos?",
          options: [
            "ESCRIBIR puntos",
            "puntos = 8",
            "8 <- puntos",
            "puntos <- 8"
          ],
          correctIndex: 3,
          explanation:
            "La asignación usa <- con la variable a la izquierda y el valor a la derecha. El error típico es usar = o invertir los lados de la flecha.",
          concept: "escritura-asignacion",
          requires: ["variables", "asignacion", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-variables-3-e5",
          prompt: "¿Cuál nombre de variable es válido y claro?",
          options: [
            "edad, sin espacios y dice qué guarda",
            "1edad, que empieza con un número",
            "nombre completo, con un espacio",
            "x, que es corto pero no dice qué guarda"
          ],
          correctIndex: 0,
          explanation:
            "Un nombre de variable no lleva espacios ni empieza con número, y conviene que diga qué guarda. El error típico es elegir un nombre con espacio o empezar con número.",
          concept: "variables",
          requires: ["escritura-asignacion"]
        },
        {
          kind: "order_steps",
          id: "pseudo-variables-3-e6",
          prompt: "Ordená las líneas para guardar Egipto en pais y mostrarlo:",
          steps: ["INICIO", "pais <- \"Egipto\"", "ESCRIBIR pais", "FIN"],
          explanation:
            "Primero se guarda el texto con la asignación, después se muestra y al final se cierra con FIN. El error típico es mostrar la variable antes de asignarle un valor.",
          concept: "escritura-asignacion",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "s1-intercambio",
      title: "Intercambiar dos valores",
      summary:
        "Para intercambiar los valores de dos variables sin perder ninguno se usa una variable auxiliar, que es una variable de apoyo. Primero se guarda un valor, después se copia el otro y al final se recupera el guardado.",
      cards: [
        {
          title: "El problema del intercambio",
          text: "Querés cambiar los valores de a y b. Si hacés a <- b, perdés el valor viejo de a. Necesitás guardarlo antes en una variable auxiliar, que es una variable de apoyo.",
          visual: "swap-values",
          teaches: ["variables-auxiliares"]
        },
        {
          title: "Tres pasos con temp",
          text: "Usá temp como apoyo: primero guardá el valor de a, después copiá b en a y por último devolvé el valor guardado. Mirá el intercambio con a = 5 y b = 2.",
          code: [
            "INICIO",
            "  a <- 5",
            "  b <- 2",
            "  temp <- a",
            "  a <- b",
            "  b <- temp",
            "  ESCRIBIR \"a = \", a, \", b = \", b",
            "FIN"
          ],
          output: ["a = 2, b = 5"],
          visual: "swap-values",
          teaches: ["variables-auxiliares", "asignacion"]
        },
        {
          title: "Por qué funciona",
          text: "Al terminar, a tiene lo que tenía b y b lo que tenía a.",
          code: [
            "INICIO",
            "  a <- 7",
            "  b <- 4",
            "  temp <- a",
            "  a <- b",
            "  b <- temp",
            "  ESCRIBIR \"a = \", a, \", b = \", b",
            "FIN"
          ],
          output: ["a = 4, b = 7"],
          visual: "variable-box",
          teaches: ["variables-auxiliares", "asignacion"]
        }
      ],
      soundscape: "memory",
      difficulty: 64,
      exercises: [
        {
          kind: "order_steps",
          id: "s1-l2-e4",
          prompt: "Ordená el algoritmo que intercambia los valores de a y b usando una variable auxiliar:",
          steps: ["temp <- a", "a <- b", "b <- temp"],
          explanation:
            "Para intercambiar sin perder datos: guardá a en temp, copiá b en a y por último recuperá el valor guardado. El error típico es hacer a <- b primero y perder el valor original de a.",
          concept: "variables-auxiliares",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "mc",
          id: "s1-intercambio-e2",
          prompt: "¿Para qué sirve la variable temp al intercambiar a y b?",
          options: [
            "Para mostrar el resultado final en pantalla",
            "Para guardar el valor de a antes de pisarlo",
            "Para sumar los valores de a y b juntos",
            "Para borrar el valor viejo de la variable b"
          ],
          correctIndex: 1,
          explanation:
            "temp guarda el valor original de a para recuperarlo al final del intercambio. El error típico es pensar que temp suma o muestra los valores.",
          concept: "variables-auxiliares",
          requires: ["variables", "asignacion"]
        },
        {
          kind: "fill_blank",
          id: "s1-intercambio-e3",
          prompt: "Completá el intercambio de a y b:",
          codeTemplate: [
            "INICIO",
            "  a <- 3",
            "  b <- 8",
            "  temp <- a",
            "  a <- ___",
            "  b <- temp",
            "  ESCRIBIR \"a = \", a, \", b = \", b",
            "FIN"
          ],
          blanks: [{ options: ["temp", "a", "b"], correctIndex: 2 }],
          explanation:
            "Primero se guarda a en temp; después a recibe b y por último b recupera el valor guardado en temp. El error típico es escribir a <- a, que deja los valores sin intercambiar.",
          concept: "variables-auxiliares",
          requires: [
            "variables",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    },
    {
      id: "pseudo-variables-5",
      title: "Variables y salida",
      summary:
        "Esta fase mezcla guardar, copiar y mostrar: ESCRIBIR enseña el valor actual de la variable, no su nombre.",
      cards: [
        {
          title: "Guardar, copiar y mostrar",
          text: "Cada asignación deja listo el valor para la siguiente línea. Mirá cómo etiqueta copia el valor de precio y ESCRIBIR muestra ese valor.",
          code: [
            "INICIO",
            "  precio <- 50",
            "  etiqueta <- precio",
            "  ESCRIBIR etiqueta",
            "FIN"
          ],
          output: ["50"],
          visual: "variable-box",
          teaches: ["repaso-variables", "variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Lo que se muestra es el valor",
          text: "Si ESCRIBIR recibe una variable, muestra su valor actual, no su nombre. Si codigo guarda 7, ESCRIBIR codigo muestra 7.",
          visual: "screen-output",
          teaches: ["repaso-variables"]
        },
        {
          title: "Revisar antes de cerrar",
          text: "Antes de cerrar el algoritmo, comprobá que cada variable tenga valor antes de mostrarla y que el algoritmo abra con INICIO y cierre con FIN.",
          visual: "variable-box",
          teaches: ["repaso-variables"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 65,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-variables-5-e5",
          prompt: "¿Qué color muestra el algoritmo al final?",
          code: [
            "INICIO",
            "  final <- \"azul\"",
            "  color <- final",
            "  final <- \"rojo\"",
            "  ESCRIBIR color",
            "FIN"
          ],
          acceptedOutputs: ["azul"],
          explanation:
            "color guarda una copia de final cuando valía azul, y no cambia cuando final pasa a rojo. El error típico es creer que color sigue a final después de la copia.",
          concept: "repaso-variables",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "mc",
          id: "pseudo-variables-5-e6",
          prompt: "¿Cuál algoritmo guarda 5 en puntos y lo muestra?",
          options: [
            "INICIO, puntos = 5, ESCRIBIR puntos, FIN",
            "INICIO, ESCRIBIR puntos, puntos <- 5, FIN",
            "INICIO, puntos <- 5, ESCRIBIR puntos, FIN",
            "INICIO, 5 <- puntos, ESCRIBIR puntos, FIN"
          ],
          correctIndex: 2,
          explanation:
            "El algoritmo asigna 5 a puntos con <- y recién después lo muestra con ESCRIBIR. El error típico es mostrar antes de asignar o invertir los lados de la flecha.",
          concept: "repaso-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-variables-5-e7",
          prompt: "Completá la asignación que guarda una copia de clave:",
          codeTemplate: [
            "INICIO",
            "  clave <- 42",
            "  copia <- ___",
            "  ESCRIBIR copia",
            "FIN"
          ],
          blanks: [{ options: ["clave", "copia", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "Para copiar el valor de clave se escribe copia <- clave y ESCRIBIR muestra 42. El error típico es escribir copia <- copia, que usa una variable que todavía no tiene valor.",
          concept: "repaso-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-variables-5-e4",
          prompt: "¿Qué error hay en INICIO, ESCRIBIR total, total <- 5, FIN?",
          options: [
            "Sobra INICIO al principio del algoritmo",
            "Se asigna total después de mostrarlo y está bien",
            "Falta FIN al final del algoritmo escrito",
            "Se muestra total antes de darle un valor"
          ],
          correctIndex: 3,
          explanation:
            "total todavía no tiene valor cuando se ejecuta ESCRIBIR, así que el programa falla en esa línea. El error típico es mover la asignación después de la salida.",
          concept: "repaso-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "write_code",
          id: "pseudo-variables-5-e8",
          prompt: "Guardá 8 en la variable ancho y 3 en la variable alto. Después mostrá ancho y, en otra línea, alto.",
          tests: [
            { inputs: [], output: ["8", "3"] }
          ],
          solution: [
            "INICIO",
            "  ancho <- 8",
            "  alto <- 3",
            "  ESCRIBIR ancho",
            "  ESCRIBIR alto",
            "FIN"
          ],
          explanation: "La flecha guarda el valor en la variable, y ESCRIBIR muestra lo que hay adentro. El error típico es escribir \"ancho\" entre comillas, que muestra la palabra.",
          concept: "asignacion",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    }
  ]
};
