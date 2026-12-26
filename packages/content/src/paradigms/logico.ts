import type { Topic } from "@learn/shared";

/** Lógico */
export const logico: Topic = {
  id: "para-logico",
  title: "Lógico",
  description: "Escribir lo que se sabe y preguntar lo que se deduce.",
  lessons: [
    {
      id: "para-logico-1",
      title: "Hechos",
      summary: "Un hecho es algo que el programa da por cierto.",
      cards: [
        {
          title: "Contar lo que se sabe",
          text: "En el paradigma lógico no das órdenes: escribís lo que se sabe. Cada cosa cierta es un hecho, y las reglas permiten deducir otras a partir de los hechos.",
          teaches: ["hecho-logico", "regla-logica"]
        },
        {
          title: "Cómo se escribe",
          text: "madre(Ana, Luz) dice que Ana es madre de Luz: el orden importa. En el dibujo, el recuadro de la derecha es una regla; la vas a ver en el próximo nivel.",
          code: ["madre(Ana, Luz)", "madre(Luz, Leo)"],
          visual: "facts-rules",
          teaches: ["hecho-logico"]
        },
        {
          title: "Espera una pregunta",
          text: "Un hecho no se ejecuta ni muestra nada: queda guardado, como una ficha. Si preguntás por él, entre signos, la respuesta es verdadero.",
          code: ["capital(Lima, Peru)", "¿capital(Lima, Peru)?"],
          output: ["verdadero"],
          teaches: ["hecho-logico", "pregunta-logica"]
        }
      ],
      soundscape: "memory",
      difficulty: 181,
      exercises: [
        {
          kind: "mc",
          id: "para-logico-1-e1",
          prompt: "El hecho capital(Quito, Ecuador) da por cierto que…",
          options: [
            "Ecuador es la capital de Quito",
            "Quito y Ecuador son dos capitales",
            "hay que buscar la capital de Ecuador",
            "Quito es la capital de Ecuador"
          ],
          correctIndex: 3,
          explanation: "Quien escribe el hecho fija qué va primero: acá, la capital. El error típico es leer un hecho como si fuera una orden de buscar.",
          concept: "hecho-logico",
          requires: []
        },
        {
          kind: "mc",
          id: "para-logico-1-e2",
          prompt: "¿Qué diferencia hay entre madre(Ana, Luz) y madre(Luz, Ana)?",
          options: [
            "Ninguna, porque nombran a las mismas",
            "Cambia quién es madre de quién",
            "La segunda está mal escrita",
            "La primera muestra algo y la segunda no"
          ],
          correctIndex: 1,
          explanation: "El primer lugar es de la madre. El error típico es pensar que el orden no importa porque los nombres son los mismos.",
          concept: "hecho-logico",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-logico-1-e3",
          prompt: "Sabemos que Nico es hermano de Eva. Completá el hecho para que la respuesta sea verdadero:",
          codeTemplate: ["hermano(Nico, ___)", "¿hermano(Nico, Eva)?"],
          blanks: [
            {
              options: ["Eva", "Nico", "Ana"],
              correctIndex: 0
            }
          ],
          explanation: "El hecho y la pregunta tienen que decir lo mismo. El error típico es repetir a Nico, que diría que es hermano de sí mismo.",
          concept: "hecho-logico",
          requires: ["pregunta-logica"]
        }
      ]
    },
    {
      id: "para-logico-2",
      title: "Reglas",
      summary: "Una regla dice cuándo algo es cierto a partir de otras cosas.",
      cards: [
        {
          title: "Saber cosas nuevas",
          text: "Una regla permite sacar un hecho de otros. Se lee: esto es cierto SI se cumple lo que sigue.",
          visual: "facts-rules",
          teaches: ["regla-logica"]
        },
        {
          title: "Letras que valen por cualquiera",
          text: "Una letra mayúscula sola, como X, puede ser cualquier persona. Si la misma letra aparece dos veces, es la misma persona.",
          visual: "facts-rules",
          teaches: ["regla-logica"]
        },
        {
          title: "La regla de la abuela",
          text: "X es abuela de Z si X es madre de alguien, Y, y ese alguien es madre de Z.",
          code: ["abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)"],
          visual: "facts-rules",
          teaches: ["regla-logica"]
        }
      ],
      soundscape: "network",
      difficulty: 182,
      exercises: [
        {
          kind: "mc",
          id: "para-logico-2-e1",
          prompt: "La regla dice: tia(X, Z) SI hermana(X, Y) Y madre(Y, Z). ¿Quién es X?",
          options: [
            "La madre de la hermana de Z",
            "La hermana de Z",
            "La hermana de la madre de Z",
            "La hija de la madre de Z"
          ],
          correctIndex: 2,
          explanation: "X es hermana de Y, y esa Y es la madre de Z. El error típico es no notar que Y es la misma persona las dos veces.",
          concept: "regla-logica",
          requires: ["condicion-si", "operadores-logicos"]
        },
        {
          kind: "mc",
          id: "para-logico-2-e2",
          prompt: "¿Para qué sirve una regla si ya hay hechos?",
          options: [
            "Para deducir cosas que nadie escribió",
            "Para borrar los hechos repetidos",
            "Para mostrar los hechos en orden",
            "Para que los hechos cambien de valor"
          ],
          correctIndex: 0,
          explanation: "De pocos hechos y una regla salen conclusiones nuevas. El error típico es pensar que una regla modifica los hechos.",
          concept: "regla-logica",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-logico-2-e3",
          prompt: "Completá la regla: dos personas son vecinas si viven en la misma calle.",
          codeTemplate: [
            "vive(Teo, Mitre)",
            "vive(Sol, Mitre)",
            "vecinos(X, Y) SI vive(X, C) Y vive(Y, ___)",
            "¿vecinos(Teo, Sol)?"
          ],
          blanks: [
            {
              options: ["X", "Y", "C"],
              correctIndex: 2
            }
          ],
          explanation: "La misma letra C obliga a que la calle sea la misma. El error típico es poner otra letra y perder esa condición.",
          concept: "regla-logica",
          requires: [
            "hecho-logico",
            "pregunta-logica",
            "condicion-si",
            "operadores-logicos"
          ]
        }
      ]
    },
    {
      id: "para-logico-3",
      title: "Preguntar",
      summary: "Con hechos y reglas, el programa responde preguntas.",
      cards: [
        {
          title: "Sí o no",
          text: "Una pregunta va entre signos. Si se puede deducir, la respuesta es verdadero.",
          code: ["madre(Ana, Luz)", "madre(Luz, Leo)", "¿madre(Luz, Leo)?"],
          output: ["verdadero"],
          visual: "facts-rules",
          teaches: ["pregunta-logica"]
        },
        {
          title: "¿Quién?",
          text: "Si en la pregunta ponés X, estás preguntando quién cumple. El programa busca y te dice qué valor sirve.",
          code: [
            "madre(Ana, Luz)",
            "madre(Luz, Leo)",
            "abuela(X, Z) SI madre(X, Y) Y madre(Y, Z)",
            "¿abuela(Ana, X)?"
          ],
          output: ["X = Leo"],
          visual: "facts-rules",
          teaches: ["pregunta-logica"]
        },
        {
          title: "Nadie escribió la respuesta",
          text: "Ningún hecho dice que Ana es abuela. El programa lo dedujo uniendo dos hechos con la regla.",
          visual: "facts-rules",
          teaches: ["pregunta-logica"]
        }
      ],
      soundscape: "network",
      difficulty: 183,
      exercises: [
        {
          kind: "predict_output",
          id: "para-logico-3-e1",
          prompt: "¿Qué responde el programa sobre Bruno?",
          code: ["juega(Mia, Tenis)", "juega(Bruno, Ajedrez)", "¿juega(Bruno, X)?"],
          acceptedOutputs: ["X = Ajedrez"],
          explanation: "Se pregunta a qué juega Bruno, y el hecho dice ajedrez. El error típico es responder verdadero: con X se pide un nombre.",
          concept: "pregunta-logica",
          requires: ["hecho-logico"]
        },
        {
          kind: "mc",
          id: "para-logico-3-e2",
          prompt: "Querés saber quién es la madre de Leo. ¿Qué preguntás?",
          options: [
            "¿madre(Leo, X)?",
            "¿madre(X, Leo)?",
            "¿madre(Ana, Leo)?",
            "¿abuela(X, Leo)?"
          ],
          correctIndex: 1,
          explanation: "La X va en el lugar de lo que no sabés, que es la madre. El error típico es ponerla en el segundo lugar y preguntar por sus hijos.",
          concept: "pregunta-logica",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-logico-3-e3",
          prompt: "Queremos preguntar qué come el gato. Completá:",
          codeTemplate: ["come(Gato, Pescado)", "come(Vaca, Pasto)", "¿come(Gato, ___)?"],
          blanks: [
            {
              options: ["Gato", "X", "Pasto"],
              correctIndex: 1
            }
          ],
          explanation: "X pregunta por lo que no se sabe, y la respuesta es Pescado. El error típico es escribir una respuesta posible en vez de preguntar.",
          concept: "pregunta-logica",
          requires: ["hecho-logico"]
        }
      ]
    },
    {
      id: "para-logico-4",
      title: "Seguir una deducción",
      summary: "Una deducción une hechos y reglas paso a paso.",
      cards: [
        {
          title: "Buscar qué encaja",
          text: "Para responder, el programa prueba qué valores de X, Y y Z hacen cierta la regla. Podés seguirlo con un papel.",
          visual: "facts-rules",
          teaches: ["deduccion"]
        },
        {
          title: "Paso por paso",
          text: "¿Ana es abuela de Leo? Hace falta un Y. Ana es madre de Luz, y Luz es madre de Leo: con Y como Luz, todo encaja.",
          visual: "facts-rules",
          teaches: ["deduccion"]
        },
        {
          title: "Con otra familia",
          text: "Acá la regla usa un solo dato intermedio. Tomás es jefe de Caro y Caro es jefa de Iván.",
          code: [
            "jefe(Tomas, Caro)",
            "jefe(Caro, Ivan)",
            "manda(X, Z) SI jefe(X, Y) Y jefe(Y, Z)",
            "¿manda(Tomas, X)?"
          ],
          output: ["X = Ivan"],
          teaches: ["deduccion"]
        }
      ],
      soundscape: "memory",
      difficulty: 184,
      exercises: [
        {
          kind: "mc",
          id: "para-logico-4-e1",
          prompt: "La regla es abuelo(X, Z) SI padre(X, Y) Y padre(Y, Z). Con padre(Raul, Juan) y padre(Juan, Omar), ¿quién es Y para deducir abuelo(Raul, Omar)?",
          options: ["Raul", "Omar", "Ninguno", "Juan"],
          correctIndex: 3,
          explanation: "Juan une los dos hechos: es hijo de Raul y padre de Omar. El error típico es buscar un hecho que nombre a Raul y Omar juntos.",
          concept: "deduccion",
          requires: ["regla-logica", "operadores-logicos", "condicion-si"]
        },
        {
          kind: "predict_output",
          id: "para-logico-4-e2",
          prompt: "Seguí la deducción. ¿Qué responde?",
          code: [
            "vuela(Cordoba, Rosario)",
            "vuela(Rosario, Posadas)",
            "escala(X, Z) SI vuela(X, Y) Y vuela(Y, Z)",
            "¿escala(Cordoba, Posadas)?"
          ],
          acceptedOutputs: ["verdadero"],
          explanation: "Con Y como Rosario se cumplen las dos partes de la regla. El error típico es decir falso porque no hay un vuelo directo.",
          concept: "deduccion",
          requires: [
            "hecho-logico",
            "regla-logica",
            "pregunta-logica",
            "condicion-si",
            "operadores-logicos"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-logico-4-e3",
          prompt: "Completá la regla para que se pueda deducir que Dani le enseña a Pau:",
          codeTemplate: ["alumno(Pau, Dani)", "ensena(X, Y) SI ___", "¿ensena(Dani, Pau)?"],
          blanks: [
            {
              options: ["alumno(Y, X)", "alumno(X, Y)", "alumno(X, X)"],
              correctIndex: 0
            }
          ],
          explanation: "Si Y es alumno de X, entonces X le enseña a Y: hay que dar vuelta los lugares. El error típico es copiar las letras en el mismo orden.",
          concept: "deduccion",
          requires: [
            "hecho-logico",
            "regla-logica",
            "pregunta-logica",
            "condicion-si",
            "operadores-logicos"
          ]
        }
      ]
    },
    {
      id: "para-logico-5",
      title: "Lo que no se sabe es falso",
      summary: "El programa solo da por cierto lo que puede deducir.",
      cards: [
        {
          title: "Solo lo que está escrito",
          text: "Si algo no está en los hechos ni sale de las reglas, el programa responde falso. No adivina ni busca afuera.",
          visual: "facts-rules",
          teaches: ["mundo-cerrado"]
        },
        {
          title: "Falta un dato",
          text: "En la vida real quizás Leo tenga hermanos. Pero nadie lo escribió, así que para el programa no es cierto.",
          code: ["madre(Ana, Luz)", "¿madre(Ana, Leo)?"],
          output: ["falso"],
          visual: "facts-rules",
          teaches: ["mundo-cerrado"]
        },
        {
          title: "Cuidado al leer un falso",
          text: "Falso acá quiere decir \"no lo puedo deducir\". Si la respuesta te sorprende, revisá si falta un hecho.",
          visual: "facts-rules",
          teaches: ["mundo-cerrado"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 185,
      exercises: [
        {
          kind: "mc",
          id: "para-logico-5-e1",
          prompt: "Preguntás si Marte es un planeta y responde falso. ¿Qué es lo más probable?",
          options: [
            "Que nadie escribió ese hecho",
            "Que hay un hecho que dice lo contrario",
            "Que a la pregunta le falta una X",
            "Que el programa eligió al azar"
          ],
          correctIndex: 0,
          explanation: "El programa solo conoce lo que le contaron. El error típico es tomar ese falso como una verdad sobre el mundo.",
          concept: "mundo-cerrado",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-logico-5-e2",
          prompt: "¿Qué responde el programa sobre la panadería?",
          code: [
            "abierto(Panaderia, Lunes)",
            "abierto(Libreria, Martes)",
            "¿abierto(Panaderia, Martes)?"
          ],
          acceptedOutputs: ["falso"],
          explanation: "Solo se sabe que la panadería abre el lunes. El error típico es mezclar los dos hechos y responder verdadero.",
          concept: "mundo-cerrado",
          requires: ["hecho-logico", "pregunta-logica"]
        },
        {
          kind: "fill_blank",
          id: "para-logico-5-e3",
          prompt: "Completá el hecho que falta para que la respuesta sea verdadero:",
          codeTemplate: ["nada(Pez)", "nada(___)", "¿nada(Pato)?"],
          blanks: [
            {
              options: ["Pez", "Gato", "Pato"],
              correctIndex: 2
            }
          ],
          explanation: "Mientras nadie escriba que el pato nada, el programa responde falso. El error típico es confiar en que ya lo sabe.",
          concept: "mundo-cerrado",
          requires: ["hecho-logico", "pregunta-logica"]
        }
      ]
    }
  ]
};
