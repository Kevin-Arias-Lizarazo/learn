import type { Topic } from "@learn/shared";

/** Componer */
export const componerFunc: Topic = {
  id: "func-componer",
  title: "Componer",
  description: "Armar funciones grandes uniendo chicas.",
  lessons: [
    {
      id: "func-componer-1",
      title: "Una detrás de la otra",
      summary: "Componer es unir dos funciones: la salida de una entra en la otra.",
      cards: [
        {
          title: "Una línea de montaje",
          text: "Una máquina lava la botella y la siguiente la llena. Unidas, son una máquina que recibe botellas sucias y entrega llenas.",
          visual: "compose-pipe",
          teaches: ["componer-funciones"]
        },
        {
          title: "Hacerlo a mano",
          text: "Se escribe una función que llama a las dos. Se lee de adentro hacia afuera: primero descuento, después envio.",
          code: [
            "FUNCION descuento(p)",
            "  RETORNAR p - 20",
            "FIN FUNCION",
            "FUNCION envio(p)",
            "  RETORNAR p + 15",
            "FIN FUNCION",
            "FUNCION precioFinal(p)",
            "  RETORNAR envio(descuento(p))",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR precioFinal(100)",
            "FIN"
          ],
          output: ["95"],
          teaches: ["componer-funciones"]
        },
        {
          title: "Una función nueva",
          text: "Quien usa precioFinal no necesita saber que adentro hay dos. Para afuera es una sola.",
          teaches: ["componer-funciones"]
        }
      ],
      soundscape: "machine",
      difficulty: 331,
      exercises: [
        {
          kind: "mc",
          id: "func-componer-1-e1",
          prompt: "En guardar(achicar(foto)), ¿qué pasa primero?",
          options: [
            "Se guarda la foto",
            "Se achica la foto",
            "Las dos cosas a la vez",
            "Depende del tamaño"
          ],
          correctIndex: 1,
          explanation: "La de adentro se resuelve antes. El error típico es leer de izquierda a derecha y creer que primero se guarda.",
          concept: "componer-funciones",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-componer-1-e2",
          prompt: "Se duplica y después se suma 1. ¿Qué muestra?",
          code: [
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "FUNCION masUno(n)",
            "  RETORNAR n + 1",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR masUno(doble(6)), \" \", doble(masUno(6))",
            "FIN"
          ],
          acceptedOutputs: ["13 14"],
          explanation: "12 más 1 es 13, y 7 por 2 es 14. El error típico es creer que cambiar el orden no cambia el resultado.",
          concept: "componer-funciones",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-componer-1-e3",
          prompt: "Primero se le saca el peso de la caja (2) y después se pasa a gramos. Completá:",
          codeTemplate: [
            "FUNCION sinCaja(k)",
            "  RETORNAR k - 2",
            "FIN FUNCION",
            "FUNCION gramos(k)",
            "  RETORNAR k * 1000",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["sinCaja(gramos(5))", "gramos(5)", "gramos(sinCaja(5))"],
              correctIndex: 2
            }
          ],
          explanation: "Lo primero va adentro. El error típico es escribirlo en el orden en que se dice y restar 2 gramos.",
          concept: "componer-funciones",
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
      id: "func-componer-2",
      title: "Una fábrica que compone",
      summary: "Una función puede recibir dos y devolver su unión.",
      cards: [
        {
          title: "El conector",
          text: "Si unir funciones es tan común, conviene tener quien lo haga. componer recibe f y g y devuelve una función nueva.",
          visual: "compose-pipe",
          teaches: ["tuberia"]
        },
        {
          title: "Así se escribe",
          text: "Devuelve una función que primero usa f y después g. Con ella armás cadenas sin escribir el cuerpo cada vez.",
          code: [
            "FUNCION componer(f, g)",
            "  RETORNAR (x) -> g(f(x))",
            "FIN FUNCION",
            "INICIO",
            "  h <- componer((n) -> n * 2, (n) -> n + 1)",
            "  ESCRIBIR h(5)",
            "FIN"
          ],
          output: ["11"],
          teaches: ["tuberia"]
        },
        {
          title: "Cadenas largas",
          text: "La salida puede volver a componerse con otra. A una cadena así se le dice tubería: el dato entra por una punta y sale por la otra.",
          visual: "function-pipeline",
          teaches: ["tuberia"]
        }
      ],
      soundscape: "network",
      difficulty: 332,
      exercises: [
        {
          kind: "predict_output",
          id: "func-componer-2-e1",
          prompt: "La fábrica usa primero f y después g. ¿Qué muestra?",
          code: [
            "FUNCION componer(f, g)",
            "  RETORNAR (x) -> g(f(x))",
            "FIN FUNCION",
            "INICIO",
            "  h <- componer((n) -> n + 3, (n) -> n * 10)",
            "  ESCRIBIR h(2)",
            "FIN"
          ],
          acceptedOutputs: ["50"],
          explanation: "2 más 3 es 5, y por 10 da 50. El error típico es multiplicar primero y responder 23.",
          concept: "tuberia",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-componer-2-e2",
          prompt: "componer(f, g) devuelve (x) -> g(f(x)). ¿Qué devuelve componer(limpiar, contar)?",
          options: [
            "La cantidad de palabras limpias",
            "Una lista con las dos funciones",
            "La función contar sin cambios",
            "Una función que limpia y después cuenta"
          ],
          correctIndex: 3,
          explanation: "Todavía no llegó ningún texto: hay una función lista para usar. El error típico es esperar ya el resultado.",
          concept: "tuberia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-componer-2-e3",
          prompt: "Tiene que usar primero f y después g. Completá:",
          codeTemplate: [
            "FUNCION unir(f, g)",
            "  RETORNAR (x) -> ___",
            "FIN FUNCION",
            "INICIO",
            "  h <- unir((n) -> n - 1, (n) -> n * n)",
            "  ESCRIBIR h(4)",
            "FIN"
          ],
          blanks: [
            {
              options: ["f(g(x))", "g(f(x))", "f(x) + g(x)"],
              correctIndex: 1
            }
          ],
          explanation: "La primera en trabajar va adentro. El error típico es escribir f afuera porque se nombra primero.",
          concept: "tuberia",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-componer-3",
      title: "Funciones chicas",
      summary: "Una función que hace una sola cosa se combina con muchas.",
      cards: [
        {
          title: "Como piezas de encastre",
          text: "Una pieza enorme sirve para un solo juguete. Diez piezas chicas arman cientos. Con las funciones pasa igual.",
          visual: "problem-breakdown",
          teaches: ["funciones-chicas"]
        },
        {
          title: "Una tarea, un nombre",
          text: "Si para describirla decís \"y además...\", son dos funciones. calcularYMostrar se parte en calcular y mostrar.",
          teaches: ["funciones-chicas"]
        },
        {
          title: "Se reúsan",
          text: "sinIva sirve para el ticket y también para el informe. Si estuviera metida adentro del ticket, habría que copiarla.",
          code: [
            "FUNCION sinIva(p)",
            "  RETORNAR p * 100 / 121",
            "FIN FUNCION",
            "FUNCION ticket(p)",
            "  RETORNAR sinIva(p) + 10",
            "FIN FUNCION",
            "FUNCION informe(a, b)",
            "  RETORNAR sinIva(a) + sinIva(b)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR ticket(121)",
            "  ESCRIBIR informe(121, 242)",
            "FIN"
          ],
          output: ["110", "300"],
          teaches: ["funciones-chicas"]
        }
      ],
      soundscape: "orbit",
      difficulty: 333,
      exercises: [
        {
          kind: "mc",
          id: "func-componer-3-e1",
          prompt: "validarYGuardarYAvisar hace tres cosas. ¿Qué conviene?",
          options: [
            "Partirla en tres y unirlas en otra",
            "Ponerle un nombre más corto",
            "Copiarla en cada lugar que la use",
            "Agregarle un parámetro para elegir"
          ],
          correctIndex: 0,
          explanation: "Cada parte se prueba y se reúsa sola. El error típico es arreglar el nombre y dejar el problema adentro.",
          concept: "funciones-chicas",
          requires: []
        },
        {
          kind: "mc",
          id: "func-componer-3-e2",
          prompt: "¿Cuál de estas funciones se va a poder reusar más?",
          options: [
            "La que arma el informe de marzo",
            "La que imprime el ticket del local 4",
            "La que pasa kilómetros a millas",
            "La que saluda a los socios nuevos"
          ],
          correctIndex: 2,
          explanation: "No está atada a ningún caso particular. El error típico es creer que la más larga sirve para más cosas.",
          concept: "funciones-chicas",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-componer-3-e3",
          prompt: "Dos funciones chicas combinadas de otra forma. ¿Qué muestra?",
          code: [
            "FUNCION mitad(n)",
            "  RETORNAR n / 2",
            "FIN FUNCION",
            "FUNCION masDiez(n)",
            "  RETORNAR n + 10",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR mitad(masDiez(masDiez(20)))",
            "FIN"
          ],
          acceptedOutputs: ["20"],
          explanation: "20 pasa a 30, a 40 y su mitad es 20. El error típico es aplicar masDiez una sola vez y responder 15.",
          concept: "funciones-chicas",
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
      id: "func-componer-4",
      title: "Que encajen",
      summary: "Lo que devuelve una tiene que ser lo que la otra espera.",
      cards: [
        {
          title: "Enchufes",
          text: "Una función que devuelve una lista no se puede conectar con una que espera un número. Antes de unir, mirá la salida y la entrada.",
          visual: "pure-function",
          teaches: ["encastre"]
        },
        {
          title: "Anotarlo ayuda",
          text: "largos: de lista de textos a lista de números. SUMAR: de lista de números a número. Encajan en ese orden y no al revés.",
          teaches: ["encastre"]
        },
        {
          title: "Una pieza en el medio",
          text: "Si no encajan, una función chica hace de adaptador. Acá, primero convierte la lista en un número.",
          code: [
            "FUNCION cuantos(l)",
            "  RETORNAR LONGITUD(l)",
            "FIN FUNCION",
            "FUNCION precioPorPersona(n)",
            "  RETORNAR 900 / n",
            "FIN FUNCION",
            "INICIO",
            "  gente <- [\"Ana\", \"Leo\", \"Sol\"]",
            "  ESCRIBIR precioPorPersona(cuantos(gente))",
            "FIN"
          ],
          output: ["300"],
          teaches: ["encastre"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 334,
      exercises: [
        {
          kind: "mc",
          id: "func-componer-4-e1",
          prompt: "f recibe un texto y devuelve un número. g recibe un número y devuelve verdadero o falso. ¿Cuál es válida?",
          options: ["f(g(\"hola\"))", "f(g(5))", "g(f(5))", "g(f(\"hola\"))"],
          correctIndex: 3,
          explanation: "El texto entra en f y su número entra en g. El error típico es fijarse solo en la función de afuera y no en el dato que llega.",
          concept: "encastre",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-componer-4-e2",
          prompt: "FILTRAR da una lista y LONGITUD la recibe. ¿Qué muestra?",
          code: [
            "INICIO",
            "  notas <- [3, 7, 9, 5]",
            "  ESCRIBIR LONGITUD(FILTRAR(notas, (n) -> n < 6)) * 10",
            "FIN"
          ],
          acceptedOutputs: ["20"],
          explanation: "Hay dos notas menores a 6, y 2 por 10 es 20. El error típico es multiplicar las notas en lugar de la cantidad.",
          concept: "encastre",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-componer-4-e3",
          prompt: "Una función devuelve una lista de precios y la siguiente espera un solo precio. ¿Qué hacés?",
          options: [
            "Unirlas igual, sin cambios",
            "Usar TRANSFORMAR con la segunda",
            "Cambiar la lista por un texto",
            "Llamar dos veces a la primera"
          ],
          correctIndex: 1,
          explanation: "TRANSFORMAR le da los precios de a uno. El error típico es conectarlas directo y pasarle una lista a quien espera un número.",
          concept: "encastre",
          requires: ["transformar-lista"]
        }
      ]
    },
    {
      id: "func-componer-5",
      title: "Del bucle a la tubería",
      summary: "Un bucle con varias tareas se puede separar en pasos con nombre.",
      cards: [
        {
          title: "Buscar las tareas",
          text: "Un bucle suele elegir, cambiar y acumular, todo mezclado. Subrayá cada tarea con un color: cada color será un paso.",
          visual: "function-pipeline",
          teaches: ["bucle-a-tuberia"]
        },
        {
          title: "Antes y después",
          text: "El SI del bucle es un FILTRAR, la cuenta es un TRANSFORMAR y el acumulador es un SUMAR. Los dos dan lo mismo.",
          code: [
            "INICIO",
            "  v <- [5, 40, 60]",
            "  t <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI v[i] > 10 ENTONCES",
            "      t <- t + v[i] * 2",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR t",
            "  altos <- FILTRAR(v, (x) -> x > 10)",
            "  ESCRIBIR SUMAR(TRANSFORMAR(altos, (x) -> x * 2))",
            "FIN"
          ],
          output: ["200", "200"],
          teaches: ["bucle-a-tuberia"]
        },
        {
          title: "No siempre gana",
          text: "Si hay que cortar apenas se encuentra algo, el bucle puede trabajar menos. Usá la forma que deje más claro qué querés.",
          teaches: ["bucle-a-tuberia"]
        }
      ],
      soundscape: "engine",
      difficulty: 335,
      exercises: [
        {
          kind: "mc",
          id: "func-componer-5-e1",
          prompt: "Un bucle suma solo los gastos de comida. ¿Qué pasos son?",
          options: [
            "TRANSFORMAR y después FILTRAR",
            "SUMAR y después FILTRAR",
            "FILTRAR y después SUMAR",
            "Solo TRANSFORMAR"
          ],
          correctIndex: 2,
          explanation: "Primero se eligen los de comida y después se juntan. El error típico es agregar un TRANSFORMAR cuando no hay nada que cambiar.",
          concept: "bucle-a-tuberia",
          requires: ["filtrar-lista", "transformar-lista", "sumar-lista"]
        },
        {
          kind: "fill_blank",
          id: "func-componer-5-e2",
          prompt: "El bucle hacía: si es mayor a 0, sumar. Completá la versión sin bucle:",
          codeTemplate: ["INICIO", "  l <- [-4, 10, 6]", "  ESCRIBIR SUMAR(___)", "FIN"],
          blanks: [
            {
              options: ["FILTRAR(l, (n) -> n > 0)", "TRANSFORMAR(l, (n) -> n > 0)", "l"],
              correctIndex: 0
            }
          ],
          explanation: "La condición del bucle pasa a ser la pregunta de FILTRAR. El error típico es usar TRANSFORMAR y sumar respuestas en vez de números.",
          concept: "bucle-a-tuberia",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "comparaciones"
          ]
        },
        {
          kind: "order_steps",
          id: "func-componer-5-e3",
          prompt: "Ordená: quedarse con los pares, elevarlos al cuadrado y sumarlos:",
          steps: [
            "INICIO",
            "n <- [1, 2, 4]",
            "pares <- FILTRAR(n, (x) -> x MOD 2 == 0)",
            "cuadrados <- TRANSFORMAR(pares, (x) -> x * x)",
            "ESCRIBIR SUMAR(cuadrados)",
            "FIN"
          ],
          explanation: "Cada paso necesita la lista que preparó el anterior. El error típico es escribir los pasos sin mirar qué nombre usa cada uno.",
          concept: "bucle-a-tuberia",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "transformar-lista",
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "operador-mod",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "func-componer-5-e4",
          prompt: "Escribí limpiar(n), que devuelve 0 si n es negativo y si no, n. Y escribí doble(n). Mostrá el doble del número limpio.",
          starter: [
            "INICIO",
            "  LEER n",
            "  ESCRIBIR doble(limpiar(n))",
            "FIN"
          ],
          mustUse: ["FUNCION"],
          tests: [
            { inputs: ["6"], output: ["12"] },
            { inputs: ["-4"], output: ["0"] },
            { inputs: ["0"], output: ["0"] }
          ],
          solution: [
            "FUNCION limpiar(n)",
            "  SI n < 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR n",
            "FIN FUNCION",
            "FUNCION doble(n)",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  LEER n",
            "  ESCRIBIR doble(limpiar(n))",
            "FIN"
          ],
          explanation: "Cada función hace una sola cosa, y lo que sale de una entra en la otra. El error típico es olvidar el RETORNAR n del final.",
          concept: "componer-funciones",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "condicion-si", "operadores-logicos", "funcion", "fin-funcion", "retornar", "comparaciones", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
