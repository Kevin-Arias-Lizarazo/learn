import type { Topic } from "@learn/shared";

/** Funcional */
export const funcional: Topic = {
  id: "para-funcional",
  title: "Funcional",
  description: "Resolver con funciones que no cambian nada de afuera.",
  lessons: [
    {
      id: "para-funcional-1",
      title: "Funciones puras",
      summary: "Una función pura da siempre lo mismo para la misma entrada y no cambia nada de afuera.",
      cards: [
        {
          title: "Siempre lo mismo",
          text: "Una función pura cumple dos cosas: con la misma entrada da la misma salida, y no cambia nada de afuera.",
          visual: "pure-function",
          teaches: ["funcion-pura"]
        },
        {
          title: "doble es pura",
          text: "La llamás dos veces con 4 y las dos veces da 8. No importa qué pasó antes ni cuántas veces la usaste.",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR doble(4)",
            "  ESCRIBIR doble(4)",
            "FIN"
          ],
          output: ["8", "8"],
          visual: "pure-function",
          teaches: ["funcion-pura"]
        },
        {
          title: "Por qué sirve",
          text: "Como no depende de nada escondido, la podés probar sola y confiar en ella. Es la pieza básica del paradigma funcional.",
          visual: "pure-function",
          teaches: ["funcion-pura"]
        }
      ],
      soundscape: "machine",
      difficulty: 226,
      exercises: [
        {
          kind: "mc",
          id: "para-funcional-1-e1",
          prompt: "¿Cuál se comporta como una función pura?",
          options: [
            "Un reloj: preguntás la hora y cambia",
            "Una tabla del 7: pedís 7 por 3 y siempre da 21",
            "Un dado: lo tirás y sale cualquier número",
            "Una alcancía: cada vez que ponés hay más"
          ],
          correctIndex: 1,
          explanation: "Es la única que da siempre lo mismo para la misma pregunta. El error típico es fijarse solo en que devuelva un número.",
          concept: "funcion-pura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-funcional-1-e2",
          prompt: "Se compara la función consigo misma. ¿Qué muestra?",
          code: [
            "FUNCION conPropina(cuenta)",
            "  RETORNAR cuenta + cuenta / 10",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR conPropina(200) == conPropina(200)",
            "FIN"
          ],
          acceptedOutputs: ["verdadero"],
          explanation: "Las dos llamadas reciben 200 y dan 220, así que son iguales. El error típico es creer que la segunda llamada parte de otro valor.",
          concept: "funcion-pura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-funcional-1-e3",
          prompt: "Completá para que la función dependa solo de lo que recibe:",
          codeTemplate: [
            "FUNCION area(ancho, alto)",
            "  RETORNAR ancho * ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR area(4, 3)",
            "FIN"
          ],
          blanks: [
            {
              options: ["alto", "ancho", "4"],
              correctIndex: 0
            }
          ],
          explanation: "Usa sus dos parámetros y da 12. El error típico es escribir un número fijo, que solo sirve para este caso.",
          concept: "funcion-pura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-funcional-2",
      title: "Reconocer una impura",
      summary: "Leer, mostrar o cambiar algo de afuera vuelve impura a una función.",
      cards: [
        {
          title: "Tres señales",
          text: "Una función es impura si lee un dato de la persona, muestra algo en pantalla o cambia una variable de afuera.",
          visual: "pure-function",
          teaches: ["funcion-impura"]
        },
        {
          title: "Esta muestra algo",
          text: "Además de calcular, escribe en la pantalla. Cada vez que la usás, pasa algo más que devolver un valor.",
          code: [
            "FUNCION triple(n)",
            "  ESCRIBIR \"Calculando...\"",
            "  RETORNAR n * 3",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR triple(5)",
            "FIN"
          ],
          output: ["Calculando...", "15"],
          visual: "screen-output",
          teaches: ["funcion-impura"]
        },
        {
          title: "Impura no es mala",
          text: "Un programa que nunca muestra ni lee nada no sirve. La idea es dejar lo impuro en pocos lugares y lo demás, puro.",
          visual: "function-machine",
          teaches: ["funcion-impura"]
        }
      ],
      soundscape: "terminal",
      difficulty: 227,
      exercises: [
        {
          kind: "mc",
          id: "para-funcional-2-e1",
          prompt: "¿Cuál de estas funciones es impura?",
          options: [
            "La que recibe dos números y los suma",
            "La que recibe un texto y devuelve su largo",
            "La que lee la edad que escribe la persona",
            "La que recibe una edad y dice si es mayor"
          ],
          correctIndex: 2,
          explanation: "Su resultado depende de lo que se escriba, no solo de lo que recibe. El error típico es creer que toda función con texto es impura.",
          concept: "funcion-impura",
          requires: []
        },
        {
          kind: "mc",
          id: "para-funcional-2-e2",
          prompt: "¿Por qué cuesta más probar una función impura?",
          options: [
            "Porque también depende de lo que pasa afuera",
            "Porque nunca devuelve un resultado",
            "Porque siempre tarda más en ejecutarse",
            "Porque da un resultado sin usar cuentas"
          ],
          correctIndex: 0,
          explanation: "Para probarla hay que preparar lo de afuera también. El error típico es pensar que el problema es la velocidad.",
          concept: "funcion-impura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-funcional-2-e3",
          prompt: "La función muestra algo y nadie usa su valor. ¿Qué aparece en pantalla?",
          code: [
            "FUNCION avisar(n)",
            "  ESCRIBIR \"Llegaron \", n",
            "  RETORNAR n",
            "FIN FUNCION",
            "INICIO",
            "  guardado <- avisar(6)",
            "FIN"
          ],
          acceptedOutputs: ["Llegaron 6"],
          explanation: "El texto lo escribe la función; su valor quedó guardado y no se muestra. El error típico es creer que guardar un valor lo escribe.",
          concept: "funcion-impura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "para-funcional-3",
      title: "Filtrar y transformar",
      summary: "FILTRAR elige valores de una lista y TRANSFORMAR los cambia uno por uno.",
      cards: [
        {
          title: "FILTRAR elige",
          text: "FILTRAR recibe una lista y una función que responde sí o no. Da una lista nueva con los valores que dieron verdadero.",
          code: [
            "FUNCION esPar(n)",
            "  RETORNAR n MOD 2 == 0",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR FILTRAR([1, 2, 3, 4], esPar)",
            "FIN"
          ],
          output: ["[2, 4]"],
          teaches: ["filtrar-lista"]
        },
        {
          title: "TRANSFORMAR cambia",
          text: "TRANSFORMAR aplica una función a cada valor y arma otra lista con los resultados. Entran tres, salen tres.",
          code: [
            "FUNCION conIva(precio)",
            "  RETORNAR precio + precio * 21 / 100",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([100, 200, 300], conIva)",
            "FIN"
          ],
          output: ["[121, 242, 363]"],
          visual: "function-machine",
          teaches: ["transformar-lista"]
        },
        {
          title: "La función viaja sin paréntesis",
          text: "Se escribe esPar, no esPar(2). Le estás dando la función entera para que FILTRAR la use con cada valor.",
          visual: "function-parameters",
          teaches: ["filtrar-lista", "transformar-lista"]
        }
      ],
      soundscape: "network",
      difficulty: 228,
      exercises: [
        {
          kind: "mc",
          id: "para-funcional-3-e1",
          prompt: "De una lista de 10 precios querés solo los menores a 50. ¿Qué usás?",
          options: [
            "TRANSFORMAR, porque hay que cambiarlos",
            "FILTRAR, porque hay que elegir algunos",
            "SUMAR, porque los precios son números",
            "TRANSFORMAR, porque la lista es larga"
          ],
          correctIndex: 1,
          explanation: "Se eligen valores sin modificarlos. El error típico es usar TRANSFORMAR, que devuelve los diez, cambiados.",
          concept: "filtrar-lista",
          requires: ["transformar-lista", "sumar-lista"]
        },
        {
          kind: "predict_output",
          id: "para-funcional-3-e2",
          prompt: "¿Qué lista muestra el programa?",
          code: [
            "FUNCION cuadrado(n)",
            "  RETORNAR n * n",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([1, 3, 5], cuadrado)",
            "FIN"
          ],
          acceptedOutputs: ["[1, 9, 25]"],
          explanation: "Cada valor se multiplica por sí mismo y la lista conserva su largo. El error típico es duplicarlos en vez de elevarlos.",
          concept: "transformar-lista",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-funcional-3-e3",
          prompt: "Completá la condición para quedarte con quienes tienen 18 o más:",
          codeTemplate: [
            "FUNCION puedeVotar(edad)",
            "  RETORNAR edad ___ 18",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR FILTRAR([15, 18, 40], puedeVotar)",
            "FIN"
          ],
          blanks: [
            {
              options: [">", "<", ">="],
              correctIndex: 2
            }
          ],
          explanation: "18 también vale, así que quedan 18 y 40. El error típico es usar > y dejar afuera justo el límite.",
          concept: "filtrar-lista",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-funcional-4",
      title: "Encadenar funciones",
      summary: "La salida de una función puede ser la entrada de la siguiente.",
      cards: [
        {
          title: "Una detrás de otra",
          text: "Lo que sale de una función entra en la próxima. En el dibujo: elegir pares, duplicar y sumar.",
          visual: "function-pipeline",
          teaches: ["funciones-encadenadas"]
        },
        {
          title: "En tres líneas",
          text: "Cada paso guarda su lista con un nombre. Es la forma más fácil de leer cuando estás empezando.",
          code: [
            "FUNCION esPar(n)",
            "  RETORNAR n MOD 2 == 0",
            "FIN FUNCION",
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  pares <- FILTRAR([1, 2, 3, 4], esPar)",
            "  dobles <- TRANSFORMAR(pares, doble)",
            "  ESCRIBIR SUMAR(dobles)",
            "FIN"
          ],
          output: ["12"],
          visual: "function-pipeline",
          teaches: ["funciones-encadenadas"]
        },
        {
          title: "En una sola línea",
          text: "También se puede escribir todo junto. Se lee de adentro hacia afuera: primero se filtra, después se transforma y al final se suma.",
          code: [
            "FUNCION esPar(n)",
            "  RETORNAR n MOD 2 == 0",
            "FIN FUNCION",
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR SUMAR(TRANSFORMAR(FILTRAR([1, 2, 3, 4], esPar), doble))",
            "FIN"
          ],
          output: ["12"],
          visual: "function-pipeline",
          teaches: ["funciones-encadenadas"]
        }
      ],
      soundscape: "network",
      difficulty: 229,
      exercises: [
        {
          kind: "mc",
          id: "para-funcional-4-e1",
          prompt: "En SUMAR(FILTRAR(notas, aprobada)), ¿qué se hace primero?",
          options: [
            "SUMAR, porque está escrita primero",
            "Las dos a la vez, porque van juntas",
            "Ninguna, hasta que se guarde en una variable",
            "FILTRAR, porque está adentro"
          ],
          correctIndex: 3,
          explanation: "SUMAR necesita la lista que da FILTRAR. El error típico es leer de izquierda a derecha como si fueran órdenes sueltas.",
          concept: "funciones-encadenadas",
          requires: ["filtrar-lista", "sumar-lista"]
        },
        {
          kind: "predict_output",
          id: "para-funcional-4-e2",
          prompt: "Primero se eligen los gastos grandes y después se suman. ¿Qué muestra?",
          code: [
            "FUNCION grande(gasto)",
            "  RETORNAR gasto > 50",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR SUMAR(FILTRAR([20, 60, 90], grande))",
            "FIN"
          ],
          acceptedOutputs: ["150"],
          explanation: "Quedan 60 y 90, que suman 150. El error típico es sumar la lista completa y responder 170.",
          concept: "funciones-encadenadas",
          requires: [
            "filtrar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-funcional-4-e3",
          prompt: "Queremos sumar 1 a cada número y después el total. Completá:",
          codeTemplate: [
            "FUNCION unoMas(n)",
            "  RETORNAR n + 1",
            "FIN FUNCION",
            "INICIO",
            "  subidos <- TRANSFORMAR([4, 5], unoMas)",
            "  ESCRIBIR SUMAR(___)",
            "FIN"
          ],
          blanks: [
            {
              options: ["[4, 5]", "subidos", "unoMas"],
              correctIndex: 1
            }
          ],
          explanation: "La segunda función recibe lo que dio la primera: 5 más 6 es 11. El error típico es volver a usar la lista original.",
          concept: "funciones-encadenadas",
          requires: [
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-funcional-5",
      title: "No cambiar la lista original",
      summary: "En la mirada funcional se crean listas nuevas en vez de modificar las viejas.",
      cards: [
        {
          title: "Lista nueva, vieja intacta",
          text: "FILTRAR y TRANSFORMAR no tocan la lista que reciben. Arman otra, y la original sigue disponible.",
          visual: "function-pipeline",
          teaches: ["lista-intacta"]
        },
        {
          title: "Se ve en el programa",
          text: "Después de aumentar 10 a cada precio, la lista original sigue igual. Son dos listas distintas.",
          code: [
            "FUNCION aumentar(precio)",
            "  RETORNAR precio + 10",
            "FIN FUNCION",
            "INICIO",
            "  precios <- [30, 45]",
            "  nuevos <- TRANSFORMAR(precios, aumentar)",
            "  ESCRIBIR precios",
            "  ESCRIBIR nuevos",
            "FIN"
          ],
          output: ["[30, 45]", "[40, 55]"],
          teaches: ["lista-intacta"]
        },
        {
          title: "Qué ganás",
          text: "Si nada cambia por sorpresa, hay menos estados que seguir. A cambio, se guardan más listas, y eso ocupa más memoria.",
          visual: "state-changes",
          teaches: ["lista-intacta"]
        }
      ],
      soundscape: "memory",
      difficulty: 230,
      exercises: [
        {
          kind: "predict_output",
          id: "para-funcional-5-e1",
          prompt: "Se filtró la lista, pero se muestra la original. ¿Qué aparece?",
          code: [
            "FUNCION chico(n)",
            "  RETORNAR n < 10",
            "FIN FUNCION",
            "INICIO",
            "  todos <- [3, 12, 8]",
            "  chicos <- FILTRAR(todos, chico)",
            "  ESCRIBIR LONGITUD(todos)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "FILTRAR arma otra lista y todos conserva sus tres valores. El error típico es responder 2, que es el largo de chicos.",
          concept: "lista-intacta",
          requires: [
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "para-funcional-5-e2",
          prompt: "¿Qué ventaja tiene no modificar la lista original?",
          options: [
            "Quien la use después encuentra los mismos datos",
            "La lista original se ordena sola",
            "El programa no necesita más variables",
            "Las cuentas dan números más exactos"
          ],
          correctIndex: 0,
          explanation: "Nadie se lleva una sorpresa por un cambio hecho en otra parte. El error típico es creer que afecta a la exactitud.",
          concept: "lista-intacta",
          requires: []
        },
        {
          kind: "mc",
          id: "para-funcional-5-e3",
          prompt: "¿Y qué costo puede tener crear listas nuevas?",
          options: [
            "Que las funciones dejan de ser puras",
            "Que la lista original se pierde",
            "Que se guardan más datos al mismo tiempo",
            "Que ya no se puede filtrar dos veces"
          ],
          correctIndex: 2,
          explanation: "Cada lista nueva ocupa lugar. El error típico es pensar que una ventaja viene siempre sin costo.",
          concept: "lista-intacta",
          requires: ["operadores-logicos"]
        },
        {
          kind: "write_code",
          id: "para-funcional-5-e4",
          prompt: "Escribí la función esCaro(precio), que dice si es mayor que 50. Después usala con FILTRAR y mostrá cuántos precios caros hay.",
          starter: [
            "INICIO",
            "  LEER x",
            "  precios <- [20, 70, x, 55]",
            "FIN"
          ],
          mustUse: ["FUNCION", "FILTRAR"],
          tests: [
            { inputs: ["90"], output: ["3"] },
            { inputs: ["50"], output: ["2"] },
            { inputs: ["1"], output: ["2"] }
          ],
          solution: [
            "FUNCION esCaro(precio)",
            "  RETORNAR precio > 50",
            "FIN FUNCION",
            "INICIO",
            "  LEER x",
            "  precios <- [20, 70, x, 55]",
            "  caros <- FILTRAR(precios, esCaro)",
            "  ESCRIBIR LONGITUD(caros)",
            "FIN"
          ],
          explanation: "FILTRAR deja los elementos para los que la función da verdadero. El error típico es escribir esCaro() con paréntesis: ahí la función se pasa, no se llama.",
          concept: "filtrar-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "funcion", "fin-funcion", "retornar", "listas", "longitud-lista", "comparaciones"]
        }
      ]
    }
  ]
};
