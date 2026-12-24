import type { Topic } from "@learn/shared";

/** Algoritmos */
export const algoritmos: Topic = {
  id: "pseudo-algoritmos",
  title: "Algoritmos",
  description: "Qué es un algoritmo y cómo se escribe, se lee y se revisa entre INICIO y FIN.",
  lessons: [
    {
      id: "s1-l1",
      title: "Tu primer algoritmo",
      summary:
        "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. En pseudocódigo se escribe entre INICIO y FIN; ESCRIBIR muestra un resultado en pantalla.",
      cards: [
        {
          title: "Pasos ordenados",
          text: "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema. Preparar un mate es un algoritmo: pasos claros, en orden, con un final.",
          visual: "algorithm-steps",
          teaches: ["definicion-algoritmo"]
        },
        {
          title: "INICIO y FIN",
          text: "En pseudocódigo, un algoritmo empieza con INICIO y termina con FIN. Entre esas dos palabras van los pasos, uno debajo del otro, en el orden en que se ejecutan.",
          visual: "algorithm-steps",
          teaches: ["estructura-algoritmo"]
        },
        {
          title: "ESCRIBIR muestra",
          text: "ESCRIBIR muestra en la pantalla lo que le pedís. Ejemplo completo: INICIO, ESCRIBIR \"Hola\", FIN. Las comillas marcan que es un texto y no se muestran.",
          visual: "screen-output",
          teaches: ["escribir-salida"]
        }
      ],
      soundscape: "orbit",
      difficulty: 51,
      exercises: [
        {
          kind: "mc",
          id: "s1-l1-e1",
          prompt: "¿Cuál de estas describe mejor un algoritmo?",
          options: [
            "Una secuencia finita y ordenada de pasos",
            "Un lenguaje de programación con reglas",
            "Una lista de tareas sueltas y sin orden",
            "Un dibujo del hardware de la computadora"
          ],
          correctIndex: 0,
          explanation:
            "Un algoritmo es la secuencia ordenada de pasos que resuelve un problema, no un lenguaje ni un dibujo. El error típico es confundirlo con el programa escrito en un lenguaje concreto.",
          concept: "definicion-algoritmo",
          requires: []
        },
        {
          kind: "mc",
          id: "s1-l1-e2",
          prompt: "¿Qué hace ESCRIBIR \"Hola\" en pseudocódigo?",
          options: [
            "Borra el texto Hola de la pantalla",
            "Muestra el texto Hola en la pantalla",
            "Pide al usuario que escriba Hola",
            "Compara el texto Hola con otro texto"
          ],
          correctIndex: 1,
          explanation:
            "ESCRIBIR es la salida: muestra el texto sin las comillas en la pantalla. El error típico es creer que las comillas se imprimen o que ESCRIBIR pide datos.",
          concept: "escribir-salida",
          requires: ["estructura-algoritmo"]
        },
        {
          kind: "order_steps",
          id: "s1-l1-e5",
          prompt: "Ordená un algoritmo que muestra el texto Listo:",
          steps: ["INICIO", "ESCRIBIR \"Listo\"", "FIN"],
          explanation:
            "Primero INICIO, después ESCRIBIR el texto y al final FIN; el orden define la ejecución línea por línea. El error típico es poner FIN antes de la salida.",
          concept: "estructura-algoritmo",
          requires: ["escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "s1-l1-e6",
          prompt: "¿Qué texto aparece en pantalla al ejecutar este algoritmo?",
          code: ["INICIO", "  ESCRIBIR \"Hola\"", "FIN"],
          acceptedOutputs: ["Hola"],
          explanation:
            "ESCRIBIR muestra el texto sin las comillas: Hola. El error típico es responder con las comillas incluidas en la respuesta.",
          concept: "escribir-salida",
          requires: ["estructura-algoritmo"]
        }
      ]
    },
    {
      id: "pseudo-algoritmos-2",
      title: "Leer un algoritmo",
      summary:
        "Para leer un algoritmo se recorren las líneas en orden, desde INICIO hasta FIN, anotando qué produce cada paso.",
      cards: [
        {
          title: "De arriba hacia abajo",
          text: "Un algoritmo se lee línea por línea, desde INICIO hasta FIN. Cada paso ocurre cuando le toca y deja listo lo necesario para el siguiente.",
          visual: "algorithm-steps",
          teaches: ["lectura-algoritmo", "estructura-algoritmo"]
        },
        {
          title: "Seguir cada paso",
          text: "Para saber qué hace un algoritmo, recorré las líneas en orden y anotá qué mensaje sale en cada ESCRIBIR. Ejemplo: INICIO, ESCRIBIR \"A\", ESCRIBIR \"B\", FIN muestra dos líneas.",
          visual: "screen-output",
          teaches: ["lectura-algoritmo"]
        },
        {
          title: "El orden manda",
          text: "Si cambiás el orden de dos pasos, el resultado puede ser otro. Leer bien es respetar el orden escrito, no el que te imaginarías.",
          visual: "algorithm-steps",
          teaches: ["lectura-algoritmo", "estructura-algoritmo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 52,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-algoritmos-2-e1",
          prompt: "Con INICIO, ESCRIBIR \"Uno\", ESCRIBIR \"Dos\", FIN, ¿qué se muestra primero?",
          options: [
            "Muestra INICIO primero",
            "Muestra Dos primero",
            "Muestra Uno primero",
            "No muestra ningún texto"
          ],
          correctIndex: 2,
          explanation:
            "Las líneas se ejecutan de arriba hacia abajo, así que ESCRIBIR \"Uno\" corre antes que \"Dos\". El error típico es leer la salida como si el orden no importara.",
          concept: "lectura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-algoritmos-2-e2",
          prompt: "Ordená el algoritmo que muestra primero Primero y después Segundo:",
          steps: ["INICIO", "ESCRIBIR \"Primero\"", "ESCRIBIR \"Segundo\"", "FIN"],
          explanation:
            "Primero va la salida Primero y después la salida Segundo, porque el orden de las líneas es el orden en que se muestran. El error típico es invertir las dos salidas.",
          concept: "lectura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-algoritmos-2-e3",
          prompt: "Completá la segunda salida del algoritmo que muestra Hola y después Listo:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR \"Hola\"",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [{ options: ["\"Listo\"", "\"INICIO\"", "\"FIN\""], correctIndex: 0 }],
          explanation:
            "La segunda salida debe ser el texto Listo entre comillas para que ESCRIBIR lo muestre. El error típico es elegir una palabra clave como INICIO o FIN en lugar de un texto.",
          concept: "lectura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-algoritmos-2-e4",
          prompt: "¿Qué tenés que hacer para saber qué muestra un algoritmo?",
          options: [
            "Contar cuántas palabras tiene el texto",
            "Mirar solo la última línea del final",
            "Cambiar el orden de los pasos",
            "Seguir las líneas en orden desde INICIO"
          ],
          correctIndex: 3,
          explanation:
            "Se lee de arriba hacia abajo respetando el orden del algoritmo. El error típico es mirar solo el final sin recorrer los pasos anteriores.",
          concept: "lectura-algoritmo",
          requires: ["estructura-algoritmo"]
        }
      ]
    },
    {
      id: "pseudo-algoritmos-3",
      title: "Escribir un algoritmo",
      summary:
        "Escribir un algoritmo es ordenar pasos concretos entre INICIO y FIN, uno por línea y en el orden en que deben ocurrir.",
      cards: [
        {
          title: "Empezar y cerrar",
          text: "Todo algoritmo se escribe entre INICIO y FIN. Ejemplo completo: INICIO, ESCRIBIR \"Hola\", FIN. Las dos palabras marcan dónde arranca y dónde termina.",
          visual: "algorithm-steps",
          teaches: ["escritura-algoritmo", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Un paso por línea",
          text: "Cada paso va en su propia línea y en el orden en que querés que ocurra. No juntes dos ideas distintas en la misma línea.",
          visual: "algorithm-steps",
          teaches: ["escritura-algoritmo"]
        },
        {
          title: "Pasos concretos",
          text: "Cada paso tiene que decir una acción clara, como ESCRIBIR \"Listo\". Evitá frases vagas que no se puedan ejecutar tal cual.",
          visual: "screen-output",
          teaches: ["escritura-algoritmo", "escribir-salida"]
        }
      ],
      soundscape: "machine",
      difficulty: 53,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-algoritmos-3-e1",
          prompt: "¿Cómo empieza todo algoritmo en este pseudocódigo?",
          options: [
            "Empieza con INICIO",
            "Empieza con FIN",
            "Empieza con ESCRIBIR",
            "Empieza con una pregunta"
          ],
          correctIndex: 0,
          explanation:
            "INICIO marca el arranque y FIN el cierre de todo algoritmo. El error típico es confundir el orden e intentar terminar con INICIO.",
          concept: "escritura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-algoritmos-3-e2",
          prompt: "Completá el algoritmo que muestra el texto Listo:",
          codeTemplate: ["INICIO", "  ___ \"Listo\"", "FIN"],
          blanks: [{ options: ["INICIO", "ESCRIBIR", "FIN"], correctIndex: 1 }],
          explanation:
            "Para mostrar un texto en pantalla se usa ESCRIBIR antes del valor. El error típico es poner una palabra de cierre o de inicio en lugar de la salida.",
          concept: "escritura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-algoritmos-3-e3",
          prompt: "Ordená el algoritmo que muestra el texto Bienvenido:",
          steps: ["INICIO", "ESCRIBIR \"Bienvenido\"", "FIN"],
          explanation:
            "El algoritmo abre con INICIO, muestra el mensaje y cierra con FIN. El error típico es dejar FIN en el medio de los pasos.",
          concept: "escritura-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-algoritmos-3-e4",
          prompt: "¿Cuál de estos pasos está escrito de forma concreta para un algoritmo?",
          options: [
            "Pensar en que el resultado sea lindo",
            "ESCRIBIR \"Listo\" en pantalla",
            "Hacer algo para que quede bien",
            "Preparar todo lo necesario primero"
          ],
          correctIndex: 1,
          explanation:
            "Un paso concreto dice una acción que se puede ejecutar tal cual, como mostrar un texto. El error típico es escribir deseos o ideas vagas que no indican qué hacer.",
          concept: "escritura-algoritmo",
          requires: ["escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-algoritmos-4",
      title: "Pasos en tu día",
      summary:
        "Muchas tareas cotidianas son algoritmos: tienen pasos finitos, ordenados y un final claro. Contar un problema en pasos ayuda a ordenar la cabeza.",
      cards: [
        {
          title: "Un algoritmo cotidiano",
          text: "Preparar café es un algoritmo: pasos ordenados, finitos y con un final claro. Ejemplo: INICIO, ESCRIBIR \"Calentar agua\", ESCRIBIR \"Servir\", FIN.",
          visual: "algorithm-steps",
          teaches: ["uso-algoritmo", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Finito y claro",
          text: "Un algoritmo siempre termina: si los pasos no tienen fin, no sirve. Verificá que después del último paso llegue FIN.",
          visual: "algorithm-steps",
          teaches: ["uso-algoritmo", "estructura-algoritmo"]
        },
        {
          title: "Mismo problema, otros pasos",
          text: "Dos algoritmos distintos pueden resolver el mismo problema. Lo importante es que cada uno tenga pasos ordenados y termine con el resultado pedido.",
          visual: "algorithm-steps",
          teaches: ["uso-algoritmo"]
        }
      ],
      soundscape: "memory",
      difficulty: 54,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-algoritmos-4-e1",
          prompt: "¿Cuál de estas tareas es un algoritmo finito?",
          options: [
            "Seguir contando números sin parar",
            "Mirar una pared fija todo el día",
            "Preparar un té en tres pasos",
            "Repetir un saludo para siempre"
          ],
          correctIndex: 2,
          explanation:
            "Preparar un té en tres pasos tiene inicio, orden y final, así que termina. El error típico es aceptar tareas sin fin como si fueran algoritmos.",
          concept: "uso-algoritmo",
          requires: []
        },
        {
          kind: "order_steps",
          id: "pseudo-algoritmos-4-e2",
          prompt: "Ordená los pasos para mostrar el aviso de envío:",
          steps: [
            "INICIO",
            "ESCRIBIR \"Escribir mensaje\"",
            "ESCRIBIR \"Enviar mensaje\"",
            "FIN"
          ],
          explanation:
            "Primero se muestra el aviso de escribir y después el de enviar, en el orden en que ocurren. El error típico es mostrar los avisos al revés.",
          concept: "uso-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-algoritmos-4-e3",
          prompt: "Completá el cierre del algoritmo que saluda:",
          codeTemplate: ["INICIO", "  ESCRIBIR \"Hola\"", "  ___"],
          blanks: [{ options: ["ESCRIBIR", "INICIO", "FIN"], correctIndex: 2 }],
          explanation:
            "El algoritmo ya abrió con INICIO y mostró el saludo, así que falta cerrarlo con FIN. El error típico es olvidar FIN y dejar el algoritmo abierto.",
          concept: "uso-algoritmo",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-algoritmos-5",
      title: "Algoritmos y pasos",
      summary:
        "Esta fase junta lo anterior: leer un algoritmo, escribir sus pasos y revisar que tenga inicio, orden y final.",
      cards: [
        {
          title: "Leer, escribir y revisar",
          text: "Armar un algoritmo es leer el problema, escribir los pasos en orden y revisar que empiecen y terminen bien. Ejemplo: INICIO, ESCRIBIR \"Inicio\", ESCRIBIR \"Fin\", FIN.",
          visual: "algorithm-steps",
          teaches: ["repaso-algoritmos", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Tres preguntas antes de cerrar",
          text: "Antes de dar por listo un algoritmo preguntate: ¿tiene INICIO y FIN?, ¿los pasos están en orden?, ¿termina en algún momento?",
          visual: "algorithm-steps",
          teaches: ["repaso-algoritmos", "estructura-algoritmo"]
        },
        {
          title: "Errores que se repiten",
          text: "Olvidar FIN, cambiar el orden de dos pasos o usar frases que no se pueden ejecutar son errores típicos. Revisar el orden evita la mayoría.",
          visual: "screen-output",
          teaches: ["repaso-algoritmos"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 55,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-algoritmos-5-e1",
          prompt: "¿Qué le falta a este algoritmo: ESCRIBIR \"Hola\"?",
          options: [
            "Otra línea de ESCRIBIR",
            "Nada, ya está completo",
            "Solo un FIN al final",
            "INICIO y FIN alrededor"
          ],
          correctIndex: 3,
          explanation:
            "Todo algoritmo necesita apertura y cierre: INICIO antes y FIN después. El error típico es agregar solo FIN y olvidar el INICIO.",
          concept: "repaso-algoritmos",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-algoritmos-5-e2",
          prompt: "Ordená los pasos de un algoritmo para preparar un mate:",
          steps: [
            "Calentar el agua para el mate",
            "Servir el agua en el termo",
            "Cebar el mate y tomarlo"
          ],
          explanation:
            "Primero se calienta el agua, después se guarda en el termo y al final se ceba el mate. El error típico es cebar antes de tener el agua lista.",
          concept: "repaso-algoritmos",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pseudo-algoritmos-5-e3",
          prompt: "Completá la primera salida del algoritmo:",
          codeTemplate: [
            "INICIO",
            "  ___ \"Listo\"",
            "  ESCRIBIR \"Chau\"",
            "FIN"
          ],
          blanks: [{ options: ["ESCRIBIR", "INICIO", "FIN"], correctIndex: 0 }],
          explanation:
            "Cada línea que muestra un texto empieza con ESCRIBIR, incluso la primera. El error típico es creer que alcanza con escribir la palabra clave INICIO.",
          concept: "repaso-algoritmos",
          requires: ["estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-algoritmos-5-e4",
          prompt: "En INICIO, ESCRIBIR \"Hola\", ESCRIBIR \"Chau\", ¿cuál es el error?",
          options: [
            "Falta FIN al final del algoritmo",
            "Sobra la primera salida Hola",
            "Los pasos van de abajo hacia arriba",
            "ESCRIBIR no puede mostrar textos"
          ],
          correctIndex: 0,
          explanation:
            "El algoritmo abre con INICIO y muestra dos mensajes, pero nunca cierra con FIN. El error típico es olvidar la línea final al terminar de escribir.",
          concept: "repaso-algoritmos",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    }
  ]
};
