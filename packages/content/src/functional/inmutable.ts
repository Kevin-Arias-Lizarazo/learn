import type { Topic } from "@learn/shared";

/** Datos que no cambian */
export const inmutable: Topic = {
  id: "func-inmutable",
  title: "Datos que no cambian",
  description: "Crear valores nuevos en vez de pisar los viejos.",
  lessons: [
    {
      id: "func-inmutable-1",
      title: "Lo escrito, escrito está",
      summary: "Un dato inmutable no cambia después de crearse.",
      cards: [
        {
          title: "Como una factura",
          text: "Una factura emitida no se tacha: si hay un error, se hace otra. Un dato inmutable es así: no se toca, se crea uno nuevo.",
          visual: "immutable-copy",
          teaches: ["inmutable"]
        },
        {
          title: "Nombre nuevo, valor nuevo",
          text: "En vez de pisar precio, el resultado lleva otro nombre. Al final tenés los dos y sabés qué es cada uno.",
          code: [
            "INICIO",
            "  precio <- 100",
            "  conDescuento <- precio - 20",
            "  ESCRIBIR precio",
            "  ESCRIBIR conDescuento",
            "FIN"
          ],
          output: ["100", "80"],
          teaches: ["inmutable"]
        },
        {
          title: "Menos que recordar",
          text: "En el dibujo, saldo cambia y hay que recordar cuánto vale en cada línea. Un valor que no cambia vale siempre lo mismo: hay menos que seguir.",
          visual: "state-changes",
          teaches: ["inmutable"]
        }
      ],
      soundscape: "memory",
      difficulty: 306,
      exercises: [
        {
          kind: "mc",
          id: "func-inmutable-1-e1",
          prompt: "¿Qué significa que una lista sea inmutable?",
          options: [
            "Que no se puede leer",
            "Que después de crearla no se modifica",
            "Que siempre está ordenada",
            "Que solo tiene números"
          ],
          correctIndex: 1,
          explanation: "Se puede leer y usar, pero no cambiar. El error típico es confundirla con una lista que no se puede consultar.",
          concept: "inmutable",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-inmutable-1-e2",
          prompt: "Cada paso tiene su nombre. ¿Qué muestra?",
          code: [
            "INICIO",
            "  sueldo <- 1000",
            "  conAumento <- sueldo + 200",
            "  conBono <- conAumento + 100",
            "  ESCRIBIR conBono - sueldo",
            "FIN"
          ],
          acceptedOutputs: ["300"],
          explanation: "sueldo sigue en 1000 y conBono vale 1300. El error típico es creer que sueldo fue cambiando y responder 0.",
          concept: "inmutable",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-inmutable-1-e3",
          prompt: "Un registro médico tiene una fecha mal escrita. Siguiendo la idea de inmutable, ¿qué se hace?",
          options: [
            "Se borra la fecha y se deja vacía",
            "Se escribe encima de la fecha",
            "Se borra el registro completo",
            "Se crea un registro corregido"
          ],
          correctIndex: 3,
          explanation: "El original queda como prueba y el nuevo tiene el dato bien. El error típico es corregir encima y perder lo que decía antes.",
          concept: "inmutable",
          requires: []
        }
      ]
    },
    {
      id: "func-inmutable-2",
      title: "Copiar con un cambio",
      summary: "Para cambiar un valor de una lista se arma otra, igual en todo lo demás.",
      cards: [
        {
          title: "Igual, salvo uno",
          text: "Se recorre la lista vieja y se arma la nueva: donde va el cambio, el valor nuevo; en el resto, el mismo de antes.",
          visual: "immutable-copy",
          teaches: ["copia-cambio"]
        },
        {
          title: "Con TRANSFORMAR",
          text: "La función decide qué hacer con cada valor. Acá cambia los ceros por unos y deja los demás como están.",
          code: [
            "FUNCION minimoUno(n)",
            "  SI n == 0 ENTONCES",
            "    RETORNAR 1",
            "  FIN SI",
            "  RETORNAR n",
            "FIN FUNCION",
            "INICIO",
            "  notas <- [7, 0, 9]",
            "  ESCRIBIR TRANSFORMAR(notas, minimoUno)",
            "  ESCRIBIR notas",
            "FIN"
          ],
          output: ["[7, 1, 9]", "[7, 0, 9]"],
          teaches: ["copia-cambio"]
        },
        {
          title: "Sacar también es copiar",
          text: "Para \"borrar\" algo se usa FILTRAR: la lista nueva tiene todos menos ese. La vieja no pierde nada.",
          visual: "filter-gate",
          teaches: ["copia-cambio"]
        }
      ],
      soundscape: "machine",
      difficulty: 307,
      exercises: [
        {
          kind: "predict_output",
          id: "func-inmutable-2-e1",
          prompt: "Se limita la velocidad a 100. ¿Qué muestra?",
          code: [
            "FUNCION tope(n)",
            "  SI n > 100 ENTONCES",
            "    RETORNAR 100",
            "  FIN SI",
            "  RETORNAR n",
            "FIN FUNCION",
            "INICIO",
            "  v <- [80, 130]",
            "  w <- TRANSFORMAR(v, tope)",
            "  ESCRIBIR v[2], \" \", w[2]",
            "FIN"
          ],
          acceptedOutputs: ["130 100"],
          explanation: "La lista nueva tiene el 100 y la vieja conserva el 130. El error típico es creer que también cambió v.",
          concept: "copia-cambio",
          requires: [
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "posicion-lista",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-inmutable-2-e2",
          prompt: "Querés \"borrar\" los turnos cancelados sin tocar la lista. ¿Qué usás?",
          options: [
            "FILTRAR, y quedarte con los otros",
            "TRANSFORMAR, y poner un cero",
            "SUMAR, para saber cuántos son",
            "Cambiar cada cancelado a mano"
          ],
          correctIndex: 0,
          explanation: "La lista nueva tiene solo los que siguen en pie. El error típico es usar TRANSFORMAR, que nunca saca valores.",
          concept: "copia-cambio",
          requires: ["filtrar-lista", "transformar-lista", "sumar-lista"]
        },
        {
          kind: "fill_blank",
          id: "func-inmutable-2-e3",
          prompt: "Hay que cambiar los precios negativos por 0 y dejar los demás. Completá:",
          codeTemplate: [
            "FUNCION corregir(p)",
            "  SI p < 0 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([5, -3, 8], corregir)",
            "FIN"
          ],
          blanks: [
            {
              options: ["0", "p + 1", "p"],
              correctIndex: 2
            }
          ],
          explanation: "Los que están bien se devuelven tal cual. El error típico es olvidarse de ellos y devolver 0 para todos.",
          concept: "copia-cambio",
          requires: [
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "parentesis-precedencia",
            "listas",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "func-inmutable-3",
      title: "Dos nombres, una lista",
      summary: "Si nadie puede cambiarla, compartir una lista no tiene riesgo.",
      cards: [
        {
          title: "Una sola lista",
          text: "Con números, b <- a copia el valor. Con listas no: a y b quedan como dos nombres de la misma lista. Si alguien cambia un valor, se ve por los dos lados.",
          code: [
            "INICIO",
            "  a <- [1, 2]",
            "  b <- a",
            "  b[1] <- 99",
            "  ESCRIBIR a[1]",
            "FIN"
          ],
          output: ["99"],
          teaches: ["compartir-sin-miedo"]
        },
        {
          title: "Por qué sorprende",
          text: "Tocaste b y cambió a. En un programa grande, quien usaba a no entiende qué pasó. Es uno de los errores más difíciles de encontrar.",
          teaches: ["compartir-sin-miedo"]
        },
        {
          title: "Sin cambios, sin sorpresas",
          text: "Si para cambiar algo se arma una lista nueva, la compartida queda siempre igual. Podés pasársela a cualquiera con tranquilidad.",
          visual: "immutable-copy",
          teaches: ["compartir-sin-miedo"]
        }
      ],
      soundscape: "network",
      difficulty: 308,
      exercises: [
        {
          kind: "predict_output",
          id: "func-inmutable-3-e1",
          prompt: "Dos personas usan la misma lista de compras. ¿Qué muestra?",
          code: [
            "INICIO",
            "  mia <- [\"pan\", \"té\"]",
            "  tuya <- mia",
            "  tuya[2] <- \"café\"",
            "  ESCRIBIR mia[2]",
            "FIN"
          ],
          acceptedOutputs: ["café"],
          explanation: "Es la misma lista con dos nombres. El error típico es pensar que tuya es una copia y responder té.",
          concept: "compartir-sin-miedo",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "predict_output",
          id: "func-inmutable-3-e2",
          prompt: "TRANSFORMAR arma b a partir de a. ¿Qué muestra?",
          code: [
            "FUNCION masUno(n)",
            "  RETORNAR n + 1",
            "FIN FUNCION",
            "INICIO",
            "  a <- [5, 6]",
            "  b <- TRANSFORMAR(a, masUno)",
            "  ESCRIBIR a[1], \" \", b[1]",
            "FIN"
          ],
          acceptedOutputs: ["5 6"],
          explanation: "TRANSFORMAR crea otra lista: a conserva el 5 y b tiene un 6. El error típico es creer que a y b son la misma lista.",
          concept: "compartir-sin-miedo",
          requires: [
            "transformar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-inmutable-3-e3",
          prompt: "Le pasás una lista a una función de otra persona y la lista vuelve cambiada. ¿Qué lo habría evitado?",
          options: [
            "Ponerle a la lista un nombre más largo",
            "Pasarle la lista dos veces",
            "Que la función devolviera una lista nueva",
            "Mostrar la lista antes de llamarla"
          ],
          correctIndex: 2,
          explanation: "Así tu lista no se toca. El error típico es buscar la causa en tu propio código.",
          concept: "compartir-sin-miedo",
          requires: []
        }
      ]
    },
    {
      id: "func-inmutable-4",
      title: "Guardar cada versión",
      summary: "Si las versiones viejas no se pisan, volver atrás es inmediato.",
      cards: [
        {
          title: "Una línea de versiones",
          text: "Cada cambio crea una versión. Las anteriores siguen ahí. Deshacer no es reconstruir: es volver a mirar la de antes.",
          visual: "version-history",
          teaches: ["historial-versiones"]
        },
        {
          title: "En un programa",
          text: "Cada versión tiene su nombre y se pueden comparar. Con una sola variable que se pisa, la diferencia se pierde.",
          code: [
            "INICIO",
            "  v1 <- 40",
            "  v2 <- v1 + 25",
            "  v3 <- v2 - 5",
            "  ESCRIBIR v3 - v1",
            "  ESCRIBIR v2",
            "FIN"
          ],
          output: ["20", "65"],
          teaches: ["historial-versiones"]
        },
        {
          title: "Lo usás todos los días",
          text: "El historial de un documento compartido y las herramientas que guardan versiones del código se apoyan en esta idea.",
          teaches: ["historial-versiones"]
        }
      ],
      soundscape: "memory",
      difficulty: 309,
      exercises: [
        {
          kind: "mc",
          id: "func-inmutable-4-e1",
          prompt: "Un documento guarda cada versión sin pisar las otras. ¿Qué podés hacer?",
          options: [
            "Ocupar menos lugar que con una sola",
            "Impedir que alguien escriba",
            "Saber qué va a cambiar mañana",
            "Comparar la de hoy con la de ayer"
          ],
          correctIndex: 3,
          explanation: "Las dos existen a la vez. El error típico es creer que es gratis en espacio: guardar más versiones ocupa más.",
          concept: "historial-versiones",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-inmutable-4-e2",
          prompt: "Se guardan tres versiones del precio y se vuelve a la segunda. ¿Qué muestra?",
          code: [
            "INICIO",
            "  versiones <- [100, 120, 90]",
            "  actual <- 3",
            "  actual <- actual - 1",
            "  ESCRIBIR versiones[actual]",
            "FIN"
          ],
          acceptedOutputs: ["120"],
          explanation: "Volver atrás es mirar otra posición: no se borró nada. El error típico es responder 90, la última que se guardó.",
          concept: "historial-versiones",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-inmutable-4-e3",
          prompt: "¿Qué hay que hacer para deshacer si cada cambio pisa el valor anterior?",
          options: [
            "Volver a leer la misma variable",
            "No se puede: el valor se perdió",
            "Restar uno a la variable",
            "Esperar a que termine el programa"
          ],
          correctIndex: 1,
          explanation: "Nadie guardó cómo era antes. El error típico es confiar en que la variable recuerda sus valores viejos.",
          concept: "historial-versiones",
          requires: []
        }
      ]
    },
    {
      id: "func-inmutable-5",
      title: "¿Y no es caro copiar?",
      summary: "Copiar cuesta, pero las versiones pueden compartir lo que no cambió.",
      cards: [
        {
          title: "La cuenta honesta",
          text: "Copiar una lista de n valores para cambiar uno es O(n). Con listas chicas ni se nota; con millones y muchos cambios, sí.",
          visual: "growth-curves",
          teaches: ["costo-copia"]
        },
        {
          title: "Compartir partes",
          text: "Muchos lenguajes funcionales no copian todo: la versión nueva guarda lo que cambió y comparte el resto con la vieja. Es seguro porque nadie lo toca.",
          teaches: ["costo-copia"]
        },
        {
          title: "Decidir con números",
          text: "Copiar 1.000 valores una vez no es problema. Copiarlos en cada vuelta de un bucle de 1.000 da un millón de valores copiados.",
          code: [
            "INICIO",
            "  datos <- 1000",
            "  vueltas <- 1000",
            "  ESCRIBIR datos * vueltas",
            "FIN"
          ],
          output: ["1000000"],
          teaches: ["costo-copia"]
        }
      ],
      soundscape: "engine",
      difficulty: 310,
      exercises: [
        {
          kind: "predict_output",
          id: "func-inmutable-5-e1",
          prompt: "Una lista de 200 valores se copia entera en cada uno de 30 cambios. ¿Cuántos valores se copian?",
          code: [
            "INICIO",
            "  valores <- 200",
            "  cambios <- 30",
            "  ESCRIBIR valores * cambios",
            "FIN"
          ],
          acceptedOutputs: ["6000"],
          explanation: "Cada cambio copia los 200. El error típico es sumar 200 y 30, como si se copiara una sola vez.",
          concept: "costo-copia",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "func-inmutable-5-e2",
          prompt: "¿Por qué dos versiones de un dato inmutable pueden compartir partes sin peligro?",
          options: [
            "Porque son muy pequeñas",
            "Porque se guardan en orden",
            "Porque nadie puede cambiarlas",
            "Porque una de las dos se borra"
          ],
          correctIndex: 2,
          explanation: "Lo compartido no va a cambiar por sorpresa. El error típico es olvidar que con datos que cambian esto sería un problema.",
          concept: "costo-copia",
          requires: []
        },
        {
          kind: "mc",
          id: "func-inmutable-5-e3",
          prompt: "Un simulador cambia un valor de una lista enorme millones de veces por segundo. ¿Qué conviene?",
          options: [
            "Medir y, si hace falta, modificar la lista",
            "Copiar siempre, sin excepciones",
            "No usar ninguna lista",
            "Copiar la lista dos veces por cambio"
          ],
          correctIndex: 0,
          explanation: "La inmutabilidad es una herramienta, no una obligación. El error típico es seguir la regla aunque los números digan otra cosa.",
          concept: "costo-copia",
          requires: []
        },
        {
          kind: "write_code",
          id: "func-inmutable-5-e4",
          prompt: "Escribí la función subir(n), que devuelve n más 1. Usala para crear una lista nueva y mostrá la nueva y después la original.",
          starter: [
            "INICIO",
            "  LEER x",
            "  notas <- [7, x, 5]",
            "FIN"
          ],
          mustUse: ["TRANSFORMAR"],
          avoid: ["PARA", "MIENTRAS"],
          tests: [
            { inputs: ["8"], output: ["[8, 9, 6]", "[7, 8, 5]"] },
            { inputs: ["1"], output: ["[8, 2, 6]", "[7, 1, 5]"] }
          ],
          solution: [
            "FUNCION subir(n)",
            "  RETORNAR n + 1",
            "FIN FUNCION",
            "INICIO",
            "  LEER x",
            "  notas <- [7, x, 5]",
            "  nuevas <- TRANSFORMAR(notas, subir)",
            "  ESCRIBIR nuevas",
            "  ESCRIBIR notas",
            "FIN"
          ],
          explanation: "TRANSFORMAR arma otra lista y no toca la primera. El error típico es cambiar cada posición con una flecha y perder las notas viejas.",
          concept: "copia-cambio",
          requires: ["transformar-lista", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "funcion", "fin-funcion", "retornar", "listas", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
