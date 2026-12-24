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
          text: "La asignación se escribe con <-: a la izquierda va el nombre de la variable y a la derecha el valor que se guarda. edad <- 15 guarda 15 dentro de edad.",
          visual: "variable-box",
          teaches: ["asignacion", "asignacion-sobrescribe"]
        },
        {
          title: "Se sobrescribe",
          text: "Cada asignación reemplaza el valor anterior. Ejemplo completo: INICIO, edad <- 15, edad <- 20, ESCRIBIR edad, FIN muestra 20.",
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
          text: "Para leer asignaciones, anotá el valor de cada variable línea por línea. Ejemplo completo: INICIO, a <- 4, b <- a, ESCRIBIR b, FIN muestra 4.",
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
          visual: "assignment-update",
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
            "y queda sin ningún valor",
            "y conserva el valor 5"
          ],
          correctIndex: 3,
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
            "  a <- 6",
            "  b <- ___",
            "  ESCRIBIR b",
            "FIN"
          ],
          blanks: [{ options: ["a", "6", "b"], correctIndex: 0 }],
          explanation:
            "Para copiar el valor de a se escribe b <- a, con la variable a a la derecha. El error típico es escribir b <- b o un número que no se pidió.",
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
          text: "En una asignación, el nombre de la variable va a la izquierda de <- y el valor a la derecha. Ejemplo completo: INICIO, total <- 10, ESCRIBIR total, FIN.",
          visual: "assignment-update",
          teaches: ["escritura-asignacion", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Nombres claros",
          text: "Usá nombres sin espacios que digan qué guardan: edad, nombre o precio. Un nombre como x1 sirve, pero edad se entiende mejor.",
          visual: "variable-box",
          teaches: ["escritura-asignacion", "variables"]
        },
        {
          title: "Guardar otra vez",
          text: "Podés asignar la misma variable varias veces; cada asignación reemplaza el valor anterior. Ejemplo: color <- \"rojo\" y después color <- \"azul\" deja azul.",
          visual: "variable-box",
          teaches: ["escritura-asignacion", "asignacion-sobrescribe"]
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
          blanks: [{ options: ["Rosario", "ciudad", "ESCRIBIR"], correctIndex: 1 }],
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
            "puntos <- 8",
            "puntos = 8",
            "8 <- puntos",
            "ESCRIBIR puntos"
          ],
          correctIndex: 0,
          explanation:
            "La asignación usa <- con la variable a la izquierda y el valor a la derecha. El error típico es usar = o invertir los lados de la flecha.",
          concept: "escritura-asignacion",
          requires: ["variables", "asignacion", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-variables-3-e3",
          prompt: "¿Qué pasa si después de x <- 1 hacés x <- 2?",
          options: [
            "x guarda 1 y también el 2",
            "x guarda 2 y reemplaza el 1",
            "x guarda 12 al juntar valores",
            "El programa se detiene sin valores"
          ],
          correctIndex: 1,
          explanation:
            "Cada asignación nueva reemplaza el valor anterior en la misma caja. El error típico es creer que los dos valores se acumulan dentro de x.",
          concept: "escritura-asignacion",
          requires: ["variables", "asignacion", "asignacion-sobrescribe"]
        },
        {
          kind: "order_steps",
          id: "pseudo-variables-3-e4",
          prompt: "Ordená las asignaciones para guardar primero rojo y después azul en color:",
          steps: [
            "INICIO",
            "color <- \"rojo\"",
            "color <- \"azul\"",
            "ESCRIBIR color",
            "FIN"
          ],
          explanation:
            "Primero color guarda rojo y después azul reemplaza el valor, así que se muestra azul. El error típico es invertir las asignaciones y mostrar rojo.",
          concept: "escritura-asignacion",
          requires: [
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "estructura-algoritmo",
            "escribir-salida"
          ]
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
          text: "Usá temp como apoyo: primero temp <- a guarda el valor de a, después a <- b copia b en a y por último b <- temp devuelve el valor guardado.",
          visual: "swap-values",
          teaches: ["variables-auxiliares", "asignacion"]
        },
        {
          title: "Por qué funciona",
          text: "Al terminar, a tiene lo que tenía b y b lo que tenía a. Ejemplo: INICIO, a <- 3, b <- 8, temp <- a, a <- b, b <- temp, FIN.",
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
            "Para sumar los valores de a y b juntos",
            "Para guardar el valor de a antes de pisarlo",
            "Para borrar el valor viejo de la variable b"
          ],
          correctIndex: 2,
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
          text: "Ejemplo completo: INICIO, saludo <- \"Hola\", copia <- saludo, ESCRIBIR copia, FIN muestra Hola. Cada asignación deja listo el valor para la siguiente línea.",
          visual: "variable-box",
          teaches: ["repaso-variables", "variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Lo que se muestra es el valor",
          text: "Si ESCRIBIR recibe una variable, muestra su valor actual, no su nombre. Si la variable guarda \"Ana\", ESCRIBIR nombre muestra Ana.",
          visual: "screen-output",
          teaches: ["repaso-variables"]
        },
        {
          title: "Orden de las asignaciones",
          text: "Antes de mostrar una variable, asegurate de que ya tenga valor. Usar una variable antes de asignarla es un error típico.",
          visual: "variable-box",
          teaches: ["repaso-variables"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 65,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-variables-5-e1",
          prompt: "¿Qué ciudad muestra el algoritmo a partir de la copia?",
          code: [
            "INICIO",
            "  ciudad <- \"Rosario\"",
            "  lugar <- ciudad",
            "  ESCRIBIR lugar",
            "FIN"
          ],
          acceptedOutputs: ["Rosario"],
          explanation:
            "lugar copia el valor de ciudad y ESCRIBIR muestra ese valor, no el nombre de la variable. El error típico es responder ciudad o lugar en lugar de Rosario.",
          concept: "repaso-variables",
          requires: ["variables", "asignacion", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-variables-5-e2",
          prompt: "Si nombre guarda \"Ana\", ¿qué muestra ESCRIBIR nombre?",
          options: [
            "Muestra la palabra ESCRIBIR",
            "Muestra la palabra nombre",
            "Muestra \"nombre\" con comillas",
            "Muestra el valor Ana"
          ],
          correctIndex: 3,
          explanation:
            "ESCRIBIR recibe la variable y muestra el valor que guarda, en este caso Ana. El error típico es creer que muestra el nombre de la variable.",
          concept: "repaso-variables",
          requires: ["variables", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-variables-5-e3",
          prompt: "Completá la asignación que cambia la nota a mal:",
          codeTemplate: [
            "INICIO",
            "  nota <- \"bien\"",
            "  nota <- ___",
            "  ESCRIBIR nota",
            "FIN"
          ],
          blanks: [{ options: ["\"mal\"", "nota", "ESCRIBIR"], correctIndex: 0 }],
          explanation:
            "La segunda asignación reemplaza el valor anterior por el texto mal. El error típico es escribir nota <- nota, que deja la nota en bien.",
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
          id: "pseudo-variables-5-e4",
          prompt: "¿Qué error hay en INICIO, ESCRIBIR total, total <- 5, FIN?",
          options: [
            "Se muestra total antes de darle un valor",
            "Se asigna total después de mostrarlo y eso funciona",
            "Falta FIN al final del algoritmo escrito",
            "Sobra INICIO al principio del algoritmo"
          ],
          correctIndex: 0,
          explanation:
            "total todavía no tiene valor cuando se ejecuta ESCRIBIR, así que el programa falla en esa línea. El error típico es mover la asignación después de la salida.",
          concept: "repaso-variables",
          requires: [
            "variables",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        }
      ]
    }
  ]
};
