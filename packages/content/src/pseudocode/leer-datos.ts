import type { Topic } from "@learn/shared";

/** Leer datos */
export const leerDatos: Topic = {
  id: "pseudo-leer-datos",
  title: "Leer datos",
  description: "Cómo pedir datos a la persona que usa el programa.",
  lessons: [
    {
      id: "s1-leer",
      title: "LEER: recibir datos",
      summary:
        "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Después el algoritmo puede usar ese valor, por ejemplo para mostrarlo con ESCRIBIR.",
      cards: [
        {
          title: "Pedir un dato",
          text: "LEER pide un dato a la persona que usa el programa y lo guarda en una variable. Por ejemplo, LEER nombre espera que la persona escriba un nombre y lo guarda en nombre.",
          visual: "keyboard-input",
          teaches: ["leer-entrada"]
        },
        {
          title: "De la persona a la variable",
          text: "Cuando el programa llega a LEER, se detiene, espera lo que la persona escribe y guarda ese valor en la variable indicada. Después puede usar ese valor.",
          visual: "keyboard-input",
          teaches: ["leer-entrada", "variables"]
        },
        {
          title: "Leer y mostrar",
          text: "Se puede combinar la entrada con la salida: el programa lee un nombre y lo muestra en un saludo. Si la persona escribe \"Beto\", mirá qué aparece.",
          code: [
            "INICIO",
            "  LEER usuario",
            "  ESCRIBIR \"Buen día, \", usuario",
            "FIN"
          ],
          output: ["Buen día, Beto"],
          visual: "screen-output",
          teaches: ["leer-entrada", "escribir-salida"]
        }
      ],
      soundscape: "terminal",
      difficulty: 66,
      exercises: [
        {
          kind: "fill_blank",
          id: "s1-l1-e3",
          prompt:
            "Si la persona escribe \"Ana\", completá el algoritmo que saluda al usuario por su nombre:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR \"¿Cómo te llamás?\"",
            "  ___ nombre",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN"
          ],
          blanks: [{ options: ["FIN", "ESCRIBIR", "LEER"], correctIndex: 2 }],
          explanation:
            "Para recibir el nombre del usuario usamos LEER: toma lo que la persona teclea y lo guarda en la variable nombre. El error típico es usar ESCRIBIR, que muestra en lugar de recibir.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "s1-l1-e4",
          prompt:
            "Si la persona escribe \"18\", ordená los pasos de un algoritmo que pregunta tu edad y la muestra:",
          steps: ["INICIO", "LEER edad", "ESCRIBIR \"Tu edad es: \", edad", "FIN"],
          explanation:
            "Todo algoritmo empieza con INICIO y termina con FIN; entre medio primero se lee el dato y después se usa. El error típico es mostrar la variable antes de leerla.",
          concept: "estructura-algoritmo",
          requires: ["leer-entrada", "escribir-salida", "variables"]
        },
        {
          kind: "mc",
          id: "s1-leer-e2",
          prompt: "¿Qué hace LEER edad en pseudocódigo?",
          options: [
            "Muestra el valor de edad en la pantalla",
            "Muestra dos veces el valor de edad",
            "Borra el contenido que tenía la variable edad",
            "Espera un dato de la persona y lo guarda en edad"
          ],
          correctIndex: 3,
          explanation:
            "LEER recibe un dato de la persona y lo guarda en la variable que le indicás, en este caso edad. El error típico es confundir LEER con ESCRIBIR, que hace lo contrario.",
          concept: "leer-entrada",
          requires: ["variables"]
        },
        {
          kind: "predict_output",
          id: "s1-leer-e3",
          prompt: "Si la persona escribe \"Ana\", ¿qué saludo aparece en pantalla?",
          code: ["INICIO", "  LEER nombre", "  ESCRIBIR \"Hola, \", nombre", "FIN"],
          acceptedOutputs: ["Hola, Ana"],
          explanation:
            "LEER guarda Ana en nombre y ESCRIBIR muestra el saludo completo con ese valor. El error típico es olvidar el espacio después de la coma o mostrar la palabra nombre.",
          concept: "leer-entrada",
          requires: ["variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-leer-datos-2",
      title: "Leer la entrada",
      summary:
        "Leer la entrada es seguir qué valor disponible llega en cada LEER y en qué variable queda guardado.",
      cards: [
        {
          title: "El dato llega en LEER",
          text: "Cuando el algoritmo llega a LEER, toma el dato que escribe la persona y lo guarda en la variable. Si la persona escribe \"Ana\", mirá qué muestra el programa.",
          code: [
            "INICIO",
            "  LEER nombre",
            "  ESCRIBIR nombre",
            "FIN"
          ],
          output: ["Ana"],
          visual: "keyboard-input",
          teaches: ["seguimiento-entrada", "leer-entrada", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Un LEER por cada valor",
          text: "Cada LEER consume el siguiente dato que escribe la persona. Si hay dos LEER, el primero toma el primer valor y el segundo el que sigue.",
          visual: "keyboard-input",
          teaches: ["seguimiento-entrada"]
        },
        {
          title: "El orden de los datos",
          text: "Si el programa pide dos datos, el orden de los LEER decide qué variable recibe cada uno. Cambiar los LEER cambia el resultado.",
          visual: "keyboard-input",
          teaches: ["seguimiento-entrada"]
        }
      ],
      soundscape: "memory",
      difficulty: 67,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-leer-datos-2-e1",
          prompt: "Si la persona escribe \"Luz\" y después \"Mora\", ¿qué frase muestra el algoritmo?",
          code: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  ESCRIBIR \"Gana \", a, \" y \", b",
            "FIN"
          ],
          acceptedOutputs: ["Gana Luz y Mora"],
          explanation:
            "El primer LEER toma Luz y el segundo toma Mora, en el orden en que llegan. El error típico es invertir los datos y mostrar Gana Mora y Luz.",
          concept: "seguimiento-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-leer-datos-2-e2",
          prompt: "Si se ingresan \"5\" y \"9\", con LEER a seguido de LEER b, ¿qué variable recibe 9?",
          options: [
            "La variable b recibe 9",
            "La variable a recibe 9",
            "Ninguna variable recibe 9",
            "Las dos variables reciben 9"
          ],
          correctIndex: 0,
          explanation:
            "El primer LEER toma el primer dato y el segundo LEER toma el siguiente, así que b recibe 9. El error típico es asignar el segundo dato a la primera variable del código.",
          concept: "seguimiento-entrada",
          requires: ["leer-entrada", "variables"]
        },
        {
          kind: "order_steps",
          id: "pseudo-leer-datos-2-e3",
          prompt:
            "Si la persona escribe \"Ana\" y \"Mora\", ordená el algoritmo que pide dos nombres y los muestra juntos:",
          steps: [
            "INICIO",
            "LEER primero",
            "LEER segundo",
            "ESCRIBIR \"Hola \", primero, \" y \", segundo",
            "FIN"
          ],
          explanation:
            "Primero se lee primero, después segundo y al final se muestran juntos con el orden pedido. El error típico es invertir los LEER y saludar con los nombres cruzados.",
          concept: "seguimiento-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-leer-datos-2-e4",
          prompt: "Si la persona escribe \"7\", ¿qué muestra INICIO, LEER n, ESCRIBIR n, FIN?",
          options: [
            "No muestra ningún valor",
            "Muestra el valor 7",
            "Muestra el texto \"7\"",
            "Muestra la letra n"
          ],
          correctIndex: 1,
          explanation:
            "LEER guarda 7 en n y ESCRIBIR muestra el valor que quedó en la variable. El error típico es creer que ESCRIBIR muestra el nombre de la variable.",
          concept: "seguimiento-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-leer-datos-3",
      title: "Escribir un LEER",
      summary:
        "Para escribir un LEER se pone la palabra LEER seguida del nombre de la variable, y conviene avisar antes con ESCRIBIR.",
      cards: [
        {
          title: "Pedir y guardar",
          text: "Para escribir un LEER, decidí el nombre de la variable y después poné LEER delante. Si la persona escribe \"18\", mirá qué muestra el programa.",
          code: [
            "INICIO",
            "  LEER edad",
            "  ESCRIBIR \"Tenés \", edad",
            "FIN"
          ],
          output: ["Tenés 18"],
          visual: "keyboard-input",
          teaches: ["escritura-leer", "leer-entrada", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Avisar qué se pide",
          text: "Antes de LEER conviene mostrar un mensaje que diga qué escribir, con ESCRIBIR. Después LEER guarda el dato en la variable indicada.",
          visual: "screen-output",
          teaches: ["escritura-leer"]
        },
        {
          title: "Errores al escribir LEER",
          text: "No uses comillas ni flechas al leer: se escribe LEER nombre, no LEER \"nombre\" ni nombre <- LEER. Cada LEER guarda en la variable que nombrás.",
          visual: "variable-box",
          teaches: ["escritura-leer", "leer-entrada"]
        }
      ],
      soundscape: "machine",
      difficulty: 68,
      exercises: [
        {
          kind: "fill_blank",
          id: "pseudo-leer-datos-3-e5",
          prompt:
            "Si la persona escribe \"Ana\" y después \"25\", completá las dos líneas que leen nombre y edad:",
          codeTemplate: [
            "INICIO",
            "  ESCRIBIR \"Nombre: \"",
            "  ___ nombre",
            "  ESCRIBIR \"Edad: \"",
            "  ___ edad",
            "  ESCRIBIR \"Hola, \", nombre",
            "FIN"
          ],
          blanks: [
            { options: ["LEER", "ESCRIBIR", "FIN"], correctIndex: 0 },
            { options: ["LEER", "ESCRIBIR", "FIN"], correctIndex: 0 }
          ],
          explanation:
            "Cada dato se recibe con LEER seguido de la variable que lo guarda, nombre y edad. El error típico es usar ESCRIBIR, que muestra en lugar de recibir el dato.",
          concept: "escritura-leer",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-leer-datos-3-e2",
          prompt: "¿Cuál línea pide un dato y lo guarda en edad?",
          options: [
            "edad <- LEER",
            "ESCRIBIR edad",
            "LEER edad",
            "LEER \"edad\""
          ],
          correctIndex: 2,
          explanation:
            "LEER se escribe seguido del nombre de la variable, sin comillas ni flechas. El error típico es poner comillas o usar <- en lugar de la palabra LEER.",
          concept: "escritura-leer",
          requires: ["variables", "asignacion", "leer-entrada", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-leer-datos-3-e6",
          prompt: "¿Cuál línea está mal escrita para pedir un dato?",
          options: [
            "LEER edad",
            "LEER nombre",
            "ESCRIBIR \"Nombre: \"",
            "LEER \"nombre\""
          ],
          correctIndex: 3,
          explanation:
            "Después de LEER va el nombre de una variable, sin comillas: LEER nombre. El error típico es poner comillas alrededor del nombre de la variable.",
          concept: "escritura-leer",
          requires: ["leer-entrada", "escribir-salida"]
        },
        {
          kind: "order_steps",
          id: "pseudo-leer-datos-3-e4",
          prompt:
            "Si la persona escribe \"20\", ordená el algoritmo que lee la edad y muestra dos mensajes:",
          steps: [
            "INICIO",
            "LEER edad",
            "ESCRIBIR \"Edad: \", edad",
            "ESCRIBIR \"Listo\"",
            "FIN"
          ],
          explanation:
            "Primero se lee la edad y después se muestran los dos mensajes en el orden pedido. El error típico es mostrar antes de leer o invertir las salidas.",
          concept: "escritura-leer",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-leer-datos-4",
      title: "Usar lo leído",
      summary:
        "Un dato leído se puede mostrar, copiar en otra variable o guardar para intercambiar después.",
      cards: [
        {
          title: "Leer para usar",
          text: "Un dato leído sirve para mostrarlo o guardarlo en otra variable. Si la persona escribe \"Salta\", mirá qué muestra el programa.",
          code: [
            "INICIO",
            "  LEER ciudad",
            "  ESCRIBIR ciudad",
            "FIN"
          ],
          output: ["Salta"],
          visual: "keyboard-input",
          teaches: ["uso-entrada", "leer-entrada", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Leer y copiar",
          text: "Después de LEER, podés copiar el dato en otra variable con una asignación, como copia <- nombre. El dato queda en las dos variables.",
          visual: "variable-box",
          teaches: ["uso-entrada", "asignacion"]
        },
        {
          title: "Leer para intercambiar",
          text: "Con dos LEER podés cargar dos variables y después intercambiarlas con una variable auxiliar. Si la persona escribe \"3\" y \"7\", mirá qué valor queda en b.",
          code: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  temp <- a",
            "  a <- b",
            "  b <- temp",
            "  ESCRIBIR b",
            "FIN"
          ],
          output: ["3"],
          visual: "swap-values",
          teaches: ["uso-entrada", "variables-auxiliares"]
        }
      ],
      soundscape: "engine",
      difficulty: 69,
      exercises: [
        {
          kind: "predict_output",
          id: "pseudo-leer-datos-4-e1",
          prompt: "Si la persona escribe \"Rosario\", ¿qué frase arma el algoritmo con el dato?",
          code: ["INICIO", "  LEER ciudad", "  ESCRIBIR \"Vivís en \", ciudad", "FIN"],
          acceptedOutputs: ["Vivís en Rosario"],
          explanation:
            "LEER guarda Rosario en ciudad y ESCRIBIR arma la frase con ese valor. El error típico es olvidar el espacio del texto y mostrar Vivís enRosario.",
          concept: "uso-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "mc",
          id: "pseudo-leer-datos-4-e2",
          prompt:
            "Si la persona escribe \"Ana\", después de LEER nombre y copia <- nombre, ¿qué muestra ESCRIBIR copia?",
          options: [
            "Muestra el valor Ana",
            "Muestra la palabra nombre",
            "Muestra la palabra copia",
            "Muestra el texto \"Ana\""
          ],
          correctIndex: 0,
          explanation:
            "copia recibe el mismo valor que tenía nombre, así que ESCRIBIR muestra Ana. El error típico es creer que muestra el nombre de la variable copia.",
          concept: "uso-entrada",
          requires: ["leer-entrada", "variables", "asignacion", "escribir-salida"]
        },
        {
          kind: "fill_blank",
          id: "pseudo-leer-datos-4-e3",
          prompt:
            "Si la persona escribe \"Ana\", completá la línea que copia el nombre leído:",
          codeTemplate: [
            "INICIO",
            "  LEER nombre",
            "  copia <- ___",
            "  ESCRIBIR \"Hola, \", copia",
            "FIN"
          ],
          blanks: [{ options: ["copia", "nombre", "LEER"], correctIndex: 1 }],
          explanation:
            "copia debe recibir la variable nombre que acaba de leerse para que el saludo use el dato. El error típico es escribir copia <- copia, que no tiene valor todavía.",
          concept: "uso-entrada",
          requires: [
            "leer-entrada",
            "variables",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "pseudo-leer-datos-4-e4",
          prompt:
            "Si la persona escribe \"3\" y \"7\", ordená el algoritmo que muestra el segundo dato:",
          steps: [
            "INICIO",
            "LEER a",
            "LEER b",
            "ESCRIBIR \"b = \", b",
            "FIN"
          ],
          explanation:
            "Primero se lee a, después b y al final se muestra el segundo valor recibido. El error típico es invertir los LEER y mostrar el primer dato como si fuera el segundo.",
          concept: "uso-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        }
      ]
    },
    {
      id: "pseudo-leer-datos-5",
      title: "Entrada y variables",
      summary:
        "Esta fase mezcla leer, guardar y mostrar: el LEER va antes de usar la variable y el pedido se avisa con ESCRIBIR.",
      cards: [
        {
          title: "Leer, guardar, mostrar",
          text: "Un programa con entrada suele pedir un dato, guardarlo en una variable y mostrarlo. Si la persona escribe \"20\", mirá qué aparece.",
          code: [
            "INICIO",
            "  LEER edad",
            "  ESCRIBIR \"Edad: \", edad",
            "FIN"
          ],
          output: ["Edad: 20"],
          visual: "screen-output",
          teaches: ["repaso-entrada", "leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          title: "Cada LEER en su lugar",
          text: "El LEER tiene que ir antes de usar la variable leída. Si ESCRIBIR aparece antes, la variable todavía no tiene valor y el programa falla.",
          visual: "keyboard-input",
          teaches: ["repaso-entrada"]
        },
        {
          title: "Dos datos y un cambio",
          text: "Con dos LEER podés cargar dos variables y después cambiarlas o intercambiarlas usando una variable auxiliar. Si la persona escribe \"4\" y \"9\", mirá cómo quedan.",
          code: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  temp <- a",
            "  a <- b",
            "  b <- temp",
            "  ESCRIBIR \"Quedó \", a, \" y \", b",
            "FIN"
          ],
          output: ["Quedó 9 y 4"],
          visual: "swap-values",
          teaches: ["repaso-entrada", "variables-auxiliares", "leer-entrada", "asignacion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 70,
      exercises: [
        {
          kind: "mc",
          id: "pseudo-leer-datos-5-e1",
          prompt: "¿Qué error tiene INICIO, ESCRIBIR nombre, LEER nombre, FIN?",
          options: [
            "Se lee nombre después de mostrarlo y funciona",
            "Se muestra nombre antes de leerlo",
            "Falta FIN al final del algoritmo",
            "Sobra el INICIO al principio del algoritmo"
          ],
          correctIndex: 1,
          explanation:
            "ESCRIBIR se ejecuta antes del LEER, así que nombre todavía no tiene ningún valor. El error típico es poner la salida antes de la entrada.",
          concept: "repaso-entrada",
          requires: ["leer-entrada", "variables", "estructura-algoritmo", "escribir-salida"]
        },
        {
          kind: "predict_output",
          id: "pseudo-leer-datos-5-e2",
          prompt: "Si la persona escribe \"Ana\" y después \"Mora\", ¿qué dos nombres se muestran?",
          code: [
            "INICIO",
            "  LEER nombre",
            "  copia <- nombre",
            "  LEER nombre",
            "  ESCRIBIR copia, \" y \", nombre",
            "FIN"
          ],
          acceptedOutputs: ["Ana y Mora"],
          explanation:
            "copia guarda Ana antes de que el segundo LEER reemplace nombre por Mora. El error típico es creer que copia también cambia cuando llega el segundo dato.",
          concept: "repaso-entrada",
          requires: [
            "leer-entrada",
            "variables",
            "asignacion",
            "asignacion-sobrescribe",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "fill_blank",
          id: "pseudo-leer-datos-5-e5",
          prompt:
            "Si la persona escribe \"3\" y \"7\", completá el intercambio de a y b:",
          codeTemplate: [
            "INICIO",
            "  LEER a",
            "  LEER b",
            "  temp <- a",
            "  a <- b",
            "  b <- ___",
            "  ESCRIBIR \"a = \", a, \", b = \", b",
            "FIN"
          ],
          blanks: [{ options: ["temp", "a", "b"], correctIndex: 0 }],
          explanation:
            "Después de guardar a en temp y copiar b en a, b recupera el valor original desde temp. El error típico es escribir b <- a o b <- b y perder el intercambio.",
          concept: "repaso-entrada",
          requires: [
            "leer-entrada",
            "variables",
            "asignacion",
            "variables-auxiliares",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "order_steps",
          id: "pseudo-leer-datos-5-e4",
          prompt:
            "Si la persona escribe \"Ana\", ordená el algoritmo que lee el nombre y lo muestra usando dos copias:",
          steps: [
            "INICIO",
            "LEER nombre",
            "primero <- nombre",
            "segundo <- primero",
            "ESCRIBIR \"Hola, \", segundo",
            "FIN"
          ],
          explanation:
            "Primero se lee el nombre, después se copia en primero y en segundo, y al final se muestra el saludo con ese valor. El error típico es usar una copia antes de asignarla.",
          concept: "repaso-entrada",
          requires: [
            "leer-entrada",
            "variables",
            "asignacion",
            "estructura-algoritmo",
            "escribir-salida"
          ]
        },
        {
          kind: "write_code",
          id: "pseudo-leer-datos-5-e6",
          prompt: "Leé un nombre y después una ciudad. Mostrá primero la ciudad y, en otra línea, el nombre.",
          mustUse: ["LEER"],
          tests: [
            { inputs: ["Ana", "Salta"], output: ["Salta", "Ana"] },
            { inputs: ["Leo", "Lima"], output: ["Lima", "Leo"] }
          ],
          solution: [
            "INICIO",
            "  LEER nombre",
            "  LEER ciudad",
            "  ESCRIBIR ciudad",
            "  ESCRIBIR nombre",
            "FIN"
          ],
          explanation: "Los datos se leen en el orden en que llegan, pero se pueden mostrar en otro. El error típico es leer primero la ciudad y terminar con los dos cambiados.",
          concept: "leer-entrada",
          requires: ["estructura-algoritmo", "escribir-salida"]
        }
      ]
    }
  ]
};
