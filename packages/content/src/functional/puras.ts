import type { Topic } from "@learn/shared";

/** Funciones puras a fondo */
export const puras: Topic = {
  id: "func-puras",
  title: "Funciones puras a fondo",
  description: "Funciones en las que se puede confiar a ciegas.",
  lessons: [
    {
      id: "func-puras-1",
      title: "Todo a la vista",
      summary: "Una función pura recibe todo lo que necesita y devuelve todo lo que produce.",
      cards: [
        {
          title: "Nada escondido",
          text: "Una función pura no toma datos de afuera a escondidas. Si necesita algo, lo recibe; si produce algo, lo devuelve.",
          visual: "pure-function",
          teaches: ["entrada-salida-explicita"]
        },
        {
          title: "El dato fijo",
          text: "Una función con el 21 escrito adentro es pura, pero solo sirve para ese impuesto. Si el porcentaje entra como parámetro, sirve para todos.",
          code: [
            "FUNCION conImpuesto(precio, porcentaje)",
            "  RETORNAR precio + precio * porcentaje / 100",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR conImpuesto(200, 21)",
            "  ESCRIBIR conImpuesto(200, 10)",
            "FIN"
          ],
          output: ["242", "220"],
          teaches: ["entrada-salida-explicita"]
        },
        {
          title: "La primera línea cuenta todo",
          text: "Si la función es pura, con leer los parámetros ya sabés de qué depende el resultado. No hay que revisar el resto del programa.",
          visual: "function-parameters",
          teaches: ["entrada-salida-explicita"]
        }
      ],
      soundscape: "machine",
      difficulty: 301,
      exercises: [
        {
          kind: "mc",
          id: "func-puras-1-e1",
          prompt: "Una función recibe la fecha de tu cumpleaños y dice cuántos días faltan. Hoy da 10 y mañana, con el mismo dato, da 9. ¿Qué dato está escondido?",
          options: [
            "La fecha del cumpleaños",
            "La fecha de hoy",
            "El resultado en días",
            "El nombre de la función"
          ],
          correctIndex: 1,
          explanation: "Mañana, con la misma entrada, dará otro resultado. El error típico es mirar solo los parámetros y no ver lo que toma por su cuenta.",
          concept: "entrada-salida-explicita",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-puras-1-e2",
          prompt: "El descuento cambia según el día. Completá para que entre como dato:",
          codeTemplate: [
            "FUNCION rebaja(precio, ___)",
            "  RETORNAR precio - descuento",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR rebaja(100, 15)",
            "FIN"
          ],
          blanks: [
            {
              options: ["precio", "descuento", "15"],
              correctIndex: 1
            }
          ],
          explanation: "El cuerpo usa descuento, así que tiene que llegar como parámetro. El error típico es dejar el número fijo adentro.",
          concept: "entrada-salida-explicita",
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
          kind: "predict_output",
          id: "func-puras-1-e3",
          prompt: "La propina recibe todo lo que usa. ¿Qué muestra?",
          code: [
            "FUNCION propina(cuenta, porcentaje)",
            "  RETORNAR cuenta * porcentaje / 100",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR propina(500, 10) + propina(500, 20)",
            "FIN"
          ],
          acceptedOutputs: ["150"],
          explanation: "Son 50 y 100. El error típico es creer que la segunda llamada recuerda el porcentaje de la primera.",
          concept: "entrada-salida-explicita",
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
      id: "func-puras-2",
      title: "Cambiar la llamada por su resultado",
      summary: "Si una función es pura, su llamada vale lo mismo que su resultado.",
      cards: [
        {
          title: "Una cuenta conocida",
          text: "En una cuenta podés cambiar 2 + 3 por 5 y nada se rompe. Con una función pura pasa lo mismo: doble(3) y 6 son intercambiables.",
          visual: "pure-substitute",
          teaches: ["transparencia"]
        },
        {
          title: "Tiene nombre",
          text: "Esa propiedad se llama transparencia referencial. Dicho simple: la llamada es transparente, a través de ella se ve el resultado.",
          teaches: ["transparencia"]
        },
        {
          title: "Con una impura no se puede",
          text: "Si la función además escribe en pantalla, cambiarla por su resultado borra ese mensaje. El programa ya no hace lo mismo.",
          code: [
            "FUNCION avisarDoble(n)",
            "  ESCRIBIR \"calculando\"",
            "  RETORNAR n * 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR avisarDoble(3)",
            "FIN"
          ],
          output: ["calculando", "6"],
          teaches: ["transparencia"]
        }
      ],
      soundscape: "orbit",
      difficulty: 302,
      exercises: [
        {
          kind: "mc",
          id: "func-puras-2-e1",
          prompt: "area(2, 5) es pura y da 10. ¿Cuál de estas cuentas puede reemplazar a area(2, 5) + 1?",
          options: ["area(10) + 1", "2 + 5 + 1", "area(3, 6)", "10 + 1"],
          correctIndex: 3,
          explanation: "La llamada se cambia por su resultado, y lo demás queda igual. El error típico es tocar también los datos de entrada.",
          concept: "transparencia",
          requires: ["expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "func-puras-2-e2",
          prompt: "¿A cuál de estas llamadas NO la podés cambiar por su resultado sin que se note?",
          options: [
            "Una que manda un correo y devuelve 1",
            "Una que suma dos números",
            "Una que cuenta las letras de una palabra",
            "Una que elige el mayor de una lista"
          ],
          correctIndex: 0,
          explanation: "Si la reemplazás por 1, el correo no sale. El error típico es fijarse solo en lo que devuelve.",
          concept: "transparencia",
          requires: ["operadores-logicos"]
        },
        {
          kind: "predict_output",
          id: "func-puras-2-e3",
          prompt: "Reemplazá las llamadas por su resultado y calculá. ¿Qué muestra?",
          code: [
            "FUNCION mitad(n)",
            "  RETORNAR n / 2",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR mitad(20) - mitad(mitad(20))",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation: "mitad(20) vale 10 y mitad(10) vale 5: queda 10 - 5. El error típico es calcular mitad(20) una sola vez y responder 0.",
          concept: "transparencia",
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
      id: "func-puras-3",
      title: "El efecto, en el borde",
      summary: "Un programa útil lee y muestra: eso va en los bordes, y el cálculo, en el centro.",
      cards: [
        {
          title: "Cocina y mostrador",
          text: "En una panadería se cocina atrás y se atiende adelante. En un programa: el centro calcula, los bordes leen y muestran.",
          visual: "pure-core",
          teaches: ["efectos-borde"]
        },
        {
          title: "Se llama efecto",
          text: "Leer, mostrar, guardar o mandar algo se llama efecto: toca el mundo de afuera. No es malo, pero conviene tenerlo junto y a la vista.",
          teaches: ["efectos-borde"]
        },
        {
          title: "Separados",
          text: "total solo calcula. El programa principal es el que muestra. Si mañana hay que mandarlo por correo, total no cambia.",
          code: [
            "FUNCION total(precio, cantidad)",
            "  RETORNAR precio * cantidad",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR \"Total: \", total(30, 4)",
            "FIN"
          ],
          output: ["Total: 120"],
          teaches: ["efectos-borde"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 303,
      exercises: [
        {
          kind: "mc",
          id: "func-puras-3-e1",
          prompt: "¿Cuál de estas tareas es un efecto?",
          options: [
            "Calcular un promedio",
            "Ordenar una lista en otra nueva",
            "Guardar una foto en el disco",
            "Comparar dos fechas"
          ],
          correctIndex: 2,
          explanation: "Cambia algo fuera del programa. El error típico es llamar efecto a cualquier cálculo largo.",
          concept: "efectos-borde",
          requires: []
        },
        {
          kind: "mc",
          id: "func-puras-3-e2",
          prompt: "Una función calcula el sueldo, lo muestra y lo guarda. ¿Cómo la separás?",
          options: [
            "Tres copias de la misma función",
            "Una que muestra y otra que también calcula",
            "Dejarla junta, pero con otro nombre",
            "Una que calcula y, aparte, mostrar y guardar"
          ],
          correctIndex: 3,
          explanation: "El cálculo queda puro y los efectos quedan en el borde. El error típico es repartir líneas sin separar cálculo de efectos.",
          concept: "efectos-borde",
          requires: []
        },
        {
          kind: "order_steps",
          id: "func-puras-3-e3",
          prompt: "Ordená: primero la función que calcula y después el programa que la usa y muestra el resultado:",
          steps: [
            "FUNCION enMinutos(horas)",
            "RETORNAR horas * 60",
            "FIN FUNCION",
            "INICIO",
            "minutos <- enMinutos(3)",
            "ESCRIBIR minutos",
            "FIN"
          ],
          explanation: "La función queda sola arriba y mostrar es lo último. El error típico es mostrar el resultado antes de calcularlo.",
          concept: "efectos-borde",
          requires: [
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
      id: "func-puras-4",
      title: "Fácil de probar",
      summary: "Para probar una función pura alcanza con darle datos y mirar qué devuelve.",
      cards: [
        {
          title: "Sin preparar nada",
          text: "No hace falta pantalla, ni archivos, ni un orden especial. Le das una entrada, comparás la salida con lo esperado y listo.",
          visual: "test-cases",
          teaches: ["probar-pura"]
        },
        {
          title: "Una prueba",
          text: "Cada comparación dice verdadero si la función respondió lo que esperabas. Podés correrlas mil veces y en cualquier orden.",
          code: [
            "FUNCION esMayor(edad)",
            "  RETORNAR edad >= 18",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR esMayor(17) == falso",
            "  ESCRIBIR esMayor(18) == verdadero",
            "FIN"
          ],
          output: ["verdadero", "verdadero"],
          teaches: ["probar-pura"]
        },
        {
          title: "Los bordes primero",
          text: "Elegí los casos de borde que ya conocés: el 18 justo, el cero, la lista vacía. Ahí se esconden muchos errores.",
          visual: "test-cases",
          teaches: ["probar-pura"]
        }
      ],
      soundscape: "terminal",
      difficulty: 304,
      exercises: [
        {
          kind: "mc",
          id: "func-puras-4-e1",
          prompt: "¿Por qué una función que lee la hora actual es difícil de probar?",
          options: [
            "Porque las horas tienen dos números",
            "Porque da distinto según cuándo la corras",
            "Porque tarda mucho en responder",
            "Porque no recibe ningún texto"
          ],
          correctIndex: 1,
          explanation: "No podés anotar un resultado esperado fijo. El error típico es culpar a la cuenta y no al dato que cambia solo.",
          concept: "probar-pura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-puras-4-e2",
          prompt: "El envío es gratis desde 100. ¿Qué muestran las dos pruebas juntas?",
          code: [
            "FUNCION envio(total)",
            "  SI total > 100 ENTONCES",
            "    RETORNAR 0",
            "  FIN SI",
            "  RETORNAR 15",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR envio(150) == 0, \" \", envio(100) == 0",
            "FIN"
          ],
          acceptedOutputs: ["verdadero falso"],
          explanation: "Con 100 justo cobra 15: la función usa > y debía usar >=. El error típico es probar solo casos cómodos, como 150, y no ver el error.",
          concept: "probar-pura",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "condicion-si",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-puras-4-e3",
          prompt: "Para probar que descuento(200) da 180, ¿qué hace falta?",
          options: [
            "Abrir la pantalla de compras",
            "Cargar todos los clientes",
            "Llamarla y comparar el resultado",
            "Correr antes las otras pruebas"
          ],
          correctIndex: 2,
          explanation: "Todo lo que usa entra por el parámetro. El error típico es suponer que siempre hay que arrancar la aplicación entera.",
          concept: "probar-pura",
          requires: []
        }
      ]
    },
    {
      id: "func-puras-5",
      title: "Volverla pura",
      summary: "Lo que la función cambiaba afuera, ahora lo recibe y lo devuelve.",
      cards: [
        {
          title: "Primero, encontrar la fuga",
          text: "Buscá qué lee o cambia sin que figure en los parámetros: un contador de afuera, la hora, la pantalla.",
          visual: "state-changes",
          teaches: ["hacer-pura"]
        },
        {
          title: "Recibir y devolver",
          text: "En vez de cambiar puntos desde adentro, la función recibe los puntos y devuelve los nuevos. Quien la llama decide qué guardar.",
          code: [
            "FUNCION conBono(puntos)",
            "  RETORNAR puntos + 50",
            "FIN FUNCION",
            "INICIO",
            "  puntos <- 100",
            "  nuevos <- conBono(puntos)",
            "  ESCRIBIR puntos",
            "  ESCRIBIR nuevos",
            "FIN"
          ],
          output: ["100", "150"],
          teaches: ["hacer-pura"]
        },
        {
          title: "Lo que ganaste",
          text: "Ahora podés preguntar \"¿cuánto daría?\" sin que pase nada. Con la versión que cambiaba todo, preguntar ya sumaba.",
          teaches: ["hacer-pura"]
        }
      ],
      soundscape: "engine",
      difficulty: 305,
      exercises: [
        {
          kind: "fill_blank",
          id: "func-puras-5-e1",
          prompt: "La función no debe mostrar: tiene que devolver. Completá:",
          codeTemplate: [
            "FUNCION saldoFinal(saldo, gasto)",
            "  ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR saldoFinal(90, 40) + 1",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "RETORNAR saldo - gasto",
                "ESCRIBIR saldo - gasto",
                "saldo <- saldo - gasto"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Con RETORNAR, quien la llama puede seguir usando el resultado. El error típico es mostrarlo adentro y no devolver nada.",
          concept: "hacer-pura",
          requires: [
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
          kind: "predict_output",
          id: "func-puras-5-e2",
          prompt: "Se pregunta dos veces y no se guarda nada. ¿Qué muestra al final?",
          code: [
            "FUNCION conMulta(deuda)",
            "  RETORNAR deuda + 20",
            "FIN FUNCION",
            "INICIO",
            "  deuda <- 80",
            "  a <- conMulta(deuda)",
            "  b <- conMulta(deuda)",
            "  ESCRIBIR deuda, \" \", b",
            "FIN"
          ],
          acceptedOutputs: ["80 100"],
          explanation: "La deuda no cambia, así que las dos veces da 100. El error típico es sumar la multa dos veces y responder 120.",
          concept: "hacer-pura",
          requires: [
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
          id: "func-puras-5-e3",
          prompt: "agregarPunto suma 1 a una variable de afuera. ¿Cómo la hacés pura?",
          options: [
            "Que reciba los puntos y devuelva uno más",
            "Que muestre los puntos antes de sumar",
            "Que sume 1 a dos variables de afuera",
            "Que no devuelva nada"
          ],
          correctIndex: 0,
          explanation: "La entrada y la salida quedan a la vista. El error típico es dejar el cambio de afuera y agregarle un RETORNAR.",
          concept: "hacer-pura",
          requires: []
        },
        {
          kind: "write_code",
          id: "func-puras-5-e4",
          prompt: "Escribí la función pura conPropina(cuenta, porcentaje), que devuelve la cuenta más ese porcentaje.",
          starter: [
            "INICIO",
            "  LEER cuenta",
            "  LEER porcentaje",
            "  ESCRIBIR conPropina(cuenta, porcentaje)",
            "FIN"
          ],
          mustUse: ["FUNCION", "RETORNAR"],
          tests: [
            { inputs: ["200", "10"], output: ["220"] },
            { inputs: ["100", "0"], output: ["100"] },
            { inputs: ["50", "20"], output: ["60"] }
          ],
          solution: [
            "FUNCION conPropina(cuenta, porcentaje)",
            "  RETORNAR cuenta + cuenta * porcentaje / 100",
            "FIN FUNCION",
            "INICIO",
            "  LEER cuenta",
            "  LEER porcentaje",
            "  ESCRIBIR conPropina(cuenta, porcentaje)",
            "FIN"
          ],
          explanation: "Todo lo que usa le llega por parámetro, y solo devuelve. El error típico es leer el porcentaje adentro: ya no sería pura.",
          concept: "hacer-pura",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "funcion", "fin-funcion", "retornar", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
