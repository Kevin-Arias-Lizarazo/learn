import type { Topic } from "@learn/shared";

/** Elegir y combinar */
export const elegir: Topic = {
  id: "para-elegir",
  title: "Elegir y combinar",
  description: "Usar cada mirada donde conviene, dentro del mismo programa.",
  lessons: [
    {
      id: "para-elegir-1",
      title: "Pistas para elegir",
      summary: "El tipo de problema sugiere una mirada.",
      cards: [
        {
          title: "Escuchá el problema",
          text: "Si hay datos para consultar, pensá en declarativo. Si hay cosas que recuerdan y actúan, en objetos. Si hay cálculos, en funciones.",
          visual: "paradigm-lenses",
          teaches: ["elegir-paradigma"]
        },
        {
          title: "Más pistas",
          text: "Si el programa espera toques o mensajes, pensá en eventos. Si hay relaciones y reglas, en lógico. Si importan los pasos, en imperativo.",
          visual: "event-flow",
          teaches: ["elegir-paradigma"]
        },
        {
          title: "Las palabras te guían",
          text: "\"Los que…\" suena a consulta. \"Cuando…\" suena a evento. \"Cada cuenta puede…\" suena a objeto. \"Primero, después…\" suena a órdenes.",
          visual: "problem-breakdown",
          teaches: ["elegir-paradigma"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 196,
      exercises: [
        {
          kind: "mc",
          id: "para-elegir-1-e1",
          prompt: "\"Cuando el sensor detecte humo, sonar la alarma.\" ¿Qué mirada sugiere?",
          options: [
            "Consulta, porque se buscan datos de humo",
            "Lógica, porque el humo es un hecho",
            "Objetos, porque la alarma es una cosa",
            "Eventos, porque algo dispara una reacción"
          ],
          correctIndex: 3,
          explanation: "\"Cuando\" marca algo que pasa y una reacción. El error típico es fijarse en los sustantivos y no en qué dispara la acción.",
          concept: "elegir-paradigma",
          requires: []
        },
        {
          kind: "mc",
          id: "para-elegir-1-e2",
          prompt: "\"Mostrar los alumnos que deben un libro.\" ¿Qué mirada sugiere?",
          options: [
            "Declarativa, porque describe qué filas querés",
            "Eventos, porque deber un libro es algo que pasó",
            "Imperativa, porque hay más de un alumno",
            "Lógica, porque hay alumnos y libros"
          ],
          correctIndex: 0,
          explanation: "Solo se eligen datos con una condición. El error típico es complicarlo con pasos que nadie pidió.",
          concept: "elegir-paradigma",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-elegir-1-e3",
          prompt: "Este problema es un cálculo, así que elegimos una función. Completá:",
          codeTemplate: [
            "FUNCION precioFinal(precio)",
            "  RETORNAR precio - precio * ___ / 100",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR \"Con 25% menos: \", precioFinal(80)",
            "FIN"
          ],
          blanks: [
            {
              options: ["75", "25", "80"],
              correctIndex: 1
            }
          ],
          explanation: "Se descuenta el 25% de 80, que es 20, y queda 60. El error típico es usar 75, que es la parte que se paga.",
          concept: "elegir-paradigma",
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
      id: "para-elegir-2",
      title: "Combinar en un programa",
      summary: "Un programa puede usar varias miradas a la vez.",
      cards: [
        {
          title: "Una tienda, cuatro miradas",
          text: "La pantalla reacciona a eventos, el carrito es un objeto, el total sale de una función y los productos, de una consulta. Eso es un programa multiparadigma.",
          visual: "paradigm-mix",
          teaches: ["multiparadigma"]
        },
        {
          title: "Un ejemplo chico",
          text: "Un objeto guarda los precios agregados y una función calcula el descuento. Cada parte hace lo que mejor le sale.",
          code: [
            "FUNCION conDescuento(monto)",
            "  RETORNAR monto * 90 / 100",
            "FIN FUNCION",
            "OBJETO carrito",
            "  monto <- 0",
            "  ACCION agregar(precio)",
            "    monto <- monto + precio",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  carrito.agregar(100)",
            "  carrito.agregar(50)",
            "  ESCRIBIR conDescuento(carrito.monto)",
            "FIN"
          ],
          output: ["135"],
          visual: "paradigm-mix",
          teaches: ["multiparadigma"]
        },
        {
          title: "Es lo más común",
          text: "Casi todos los lenguajes que se usan hoy permiten combinar. Saber varias miradas te deja elegir en cada parte.",
          visual: "paradigm-mix",
          teaches: ["multiparadigma"]
        }
      ],
      soundscape: "network",
      difficulty: 197,
      exercises: [
        {
          kind: "mc",
          id: "para-elegir-2-e1",
          prompt: "¿Qué quiere decir que un programa sea multiparadigma?",
          options: [
            "Que está escrito en varios lenguajes",
            "Que resuelve varios problemas a la vez",
            "Que usa distintas miradas en distintas partes",
            "Que lo escribieron varias personas"
          ],
          correctIndex: 2,
          explanation: "Cada parte usa la forma que le conviene. El error típico es confundir miradas con lenguajes.",
          concept: "multiparadigma",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-elegir-2-e2",
          prompt: "Un objeto recuerda y una función calcula. ¿Qué muestra?",
          code: [
            "FUNCION enMinutos(horas)",
            "  RETORNAR horas * 60",
            "FIN FUNCION",
            "OBJETO reloj",
            "  horas <- 1",
            "  ACCION sumarHora()",
            "    horas <- horas + 1",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  reloj.sumarHora()",
            "  ESCRIBIR enMinutos(reloj.horas)",
            "FIN"
          ],
          acceptedOutputs: ["120"],
          explanation: "El reloj pasa a 2 horas y la función las convierte en 120 minutos. El error típico es convertir la hora inicial y responder 60.",
          concept: "multiparadigma",
          requires: [
            "objeto",
            "mensaje",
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
          id: "para-elegir-2-e3",
          prompt: "En la tienda del dibujo, ¿por qué el total usa una función y no un objeto?",
          options: [
            "Porque los objetos no pueden hacer sumas",
            "Porque el total cambia de color",
            "Porque la pantalla ya es un objeto",
            "Porque es un cálculo que no recuerda nada"
          ],
          correctIndex: 3,
          explanation: "Recibe los precios y devuelve un número. El error típico es ponerle objeto a todo solo porque el resto ya usa uno.",
          concept: "multiparadigma",
          requires: []
        }
      ]
    },
    {
      id: "para-elegir-3",
      title: "Diseñar una tienda",
      summary: "Diseñar es repartir el problema y elegir una mirada para cada parte.",
      cards: [
        {
          title: "Primero, partir",
          text: "Antes de elegir miradas, partí el problema: qué se ve, qué se recuerda, qué se calcula y qué se busca.",
          visual: "problem-breakdown",
          teaches: ["disenar-con-paradigmas"]
        },
        {
          title: "Después, elegir",
          text: "Para cada parte, preguntate qué necesita. Lo que se busca, consulta. Lo que recuerda, objeto. Lo que se calcula, función.",
          visual: "paradigm-mix",
          teaches: ["disenar-con-paradigmas"]
        },
        {
          title: "La parte de las ofertas",
          text: "\"Los productos con descuento\" es una búsqueda. Alcanza con una consulta y no hace falta ningún paso.",
          code: [
            "TABLA tienda: producto, descuento",
            "  \"Mochila\", 20",
            "  \"Gorra\", 0",
            "  \"Campera\", 35",
            "FIN TABLA",
            "MOSTRAR producto DE tienda DONDE descuento > 0"
          ],
          output: ["Mochila", "Campera"],
          visual: "query-filter",
          teaches: ["disenar-con-paradigmas"]
        }
      ],
      soundscape: "memory",
      difficulty: 198,
      exercises: [
        {
          kind: "mc",
          id: "para-elegir-3-e1",
          prompt: "La tienda tiene que recordar qué eligió cada persona. ¿Qué parte sería un objeto?",
          options: [
            "El cálculo del impuesto de un precio",
            "El carrito, que guarda y cambia lo elegido",
            "La búsqueda de productos por color",
            "El texto de bienvenida de la página"
          ],
          correctIndex: 1,
          explanation: "El carrito tiene estado propio y acciones como agregar o quitar. El error típico es hacer un objeto para un cálculo.",
          concept: "disenar-con-paradigmas",
          requires: []
        },
        {
          kind: "mc",
          id: "para-elegir-3-e2",
          prompt: "¿Qué conviene hacer antes de elegir paradigmas para un programa grande?",
          options: [
            "Elegir uno solo y obligar a todo a usarlo",
            "Escribir el programa y pensar después",
            "Partir el problema y ver qué necesita cada parte",
            "Contar cuántas líneas va a tener"
          ],
          correctIndex: 2,
          explanation: "La elección sale de lo que necesita cada parte. El error típico es decidir la herramienta antes de entender el problema.",
          concept: "disenar-con-paradigmas",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-elegir-3-e3",
          prompt: "El carrito revisa si hay lugar. ¿Qué muestra al final?",
          code: [
            "OBJETO bolsa",
            "  libres <- 2",
            "  ACCION guardar()",
            "    SI libres > 0 ENTONCES",
            "      libres <- libres - 1",
            "    SI NO",
            "      ESCRIBIR \"Bolsa llena\"",
            "    FIN SI",
            "  FIN ACCION",
            "FIN OBJETO",
            "INICIO",
            "  PARA n <- 1 HASTA 3 HACER",
            "    bolsa.guardar()",
            "  FIN PARA",
            "FIN"
          ],
          acceptedOutputs: ["Bolsa llena"],
          explanation: "Las dos primeras entran y la tercera ya no tiene lugar. El error típico es esperar un mensaje por cada producto guardado.",
          concept: "disenar-con-paradigmas",
          requires: [
            "objeto",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "para-elegir-4",
      title: "Errores al elegir",
      summary: "Forzar una sola mirada en todo complica el programa.",
      cards: [
        {
          title: "El martillo de siempre",
          text: "Si solo tenés un martillo, todo parece un clavo. Con los paradigmas pasa igual: se tiende a usar el que uno ya conoce.",
          visual: "paradigm-lenses",
          teaches: ["errores-al-elegir"]
        },
        {
          title: "Demasiado para tan poco",
          text: "Para calcular un promedio alcanza una función. Con objetos y eventos harían falta varias piezas más para lo mismo.",
          code: [
            "FUNCION promedio(lista)",
            "  RETORNAR SUMAR(lista) / LONGITUD(lista)",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR promedio([4, 8, 9])",
            "FIN"
          ],
          output: ["7"],
          visual: "function-machine",
          teaches: ["errores-al-elegir"]
        },
        {
          title: "Mezclar sin motivo",
          text: "Combinar está bien si cada parte gana algo. Usar cinco miradas para mostrar que las sabés solo hace el programa más difícil.",
          visual: "paradigm-mix",
          teaches: ["errores-al-elegir"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 199,
      exercises: [
        {
          kind: "mc",
          id: "para-elegir-4-e1",
          prompt: "Alguien arma cuatro objetos para sumar dos números. ¿Qué error comete?",
          options: [
            "Usar una mirada que el problema no pide",
            "Usar pocos objetos para una suma",
            "Sumar sin guardar los datos en una tabla",
            "Olvidar que los objetos no usan números"
          ],
          correctIndex: 0,
          explanation: "No hay nada que recordar ni cosas con acciones propias. El error típico es elegir lo que uno sabe y no lo que hace falta.",
          concept: "errores-al-elegir",
          requires: []
        },
        {
          kind: "mc",
          id: "para-elegir-4-e2",
          prompt: "¿Cuándo está bien combinar varias miradas?",
          options: [
            "Cuando el programa tiene pocas líneas",
            "Cuando cada parte queda más clara así",
            "Cuando querés mostrar todo lo que sabés",
            "Siempre: cuantas más, mejor queda"
          ],
          correctIndex: 1,
          explanation: "Se combina para ganar claridad. El error típico es sumar miradas por gusto y complicar la lectura.",
          concept: "errores-al-elegir",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-elegir-4-e3",
          prompt: "Para el promedio alcanza una función. Completá la división:",
          codeTemplate: [
            "FUNCION promedioDe(valores)",
            "  RETORNAR SUMAR(valores) / ___",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR \"Promedio: \", promedioDe([10, 20])",
            "FIN"
          ],
          blanks: [
            {
              options: ["LONGITUD(valores)", "SUMAR(valores)", "valores[1]"],
              correctIndex: 0
            }
          ],
          explanation: "Se divide por la cantidad de valores: 30 dividido 2 es 15. El error típico es dividir por otro dato de la lista.",
          concept: "errores-al-elegir",
          requires: [
            "sumar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "para-elegir-5",
      title: "Repaso del mapa",
      summary: "Todas las miradas en una sola página y lo que sigue en el camino.",
      cards: [
        {
          title: "El lado del cómo",
          text: "Imperativo: órdenes que cambian el estado. Estructurado: esas órdenes en tres piezas y funciones. Objetos: datos y acciones juntos.",
          visual: "state-changes",
          teaches: ["mapa-completo"]
        },
        {
          title: "El lado del qué",
          text: "Declarativo: describís el resultado. Funcional: funciones que no cambian nada de afuera. Lógico: hechos, reglas y preguntas.",
          visual: "function-pipeline",
          teaches: ["mapa-completo"]
        },
        {
          title: "Los que reaccionan",
          text: "Con eventos, el programa espera y responde. Con valores reactivos, los resultados se actualizan solos.",
          visual: "reactive-cells",
          teaches: ["mapa-completo"]
        },
        {
          title: "Lo que sigue",
          text: "Más adelante, los objetos y el funcional tienen su propia sección. Ahora ya sabés dónde va cada uno en el mapa.",
          visual: "paradigm-mix",
          teaches: ["mapa-completo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 200,
      exercises: [
        {
          kind: "mc",
          id: "para-elegir-5-e1",
          prompt: "\"Este programa solo tiene hechos, reglas y una pregunta.\" ¿De qué mirada hablan?",
          options: [
            "De la funcional",
            "De la imperativa",
            "De los eventos",
            "De la lógica"
          ],
          correctIndex: 3,
          explanation: "Hechos, reglas y preguntas son las piezas del paradigma lógico. El error típico es confundirla con la funcional, que también está del lado del qué.",
          concept: "mapa-completo",
          requires: []
        },
        {
          kind: "mc",
          id: "para-elegir-5-e2",
          prompt: "¿Qué tienen en común el imperativo, el estructurado y los objetos?",
          options: [
            "Suelen dar órdenes que cambian un estado",
            "Ninguno puede usar funciones",
            "Todos esperan que ocurra un evento",
            "Los tres describen solo el resultado"
          ],
          correctIndex: 0,
          explanation: "Los tres suelen estar del lado del cómo. El error típico es creer que los objetos no tienen estado que cambie.",
          concept: "mapa-completo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-elegir-5-e3",
          prompt: "Una función pura encadenada con otra. ¿Qué muestra?",
          code: [
            "FUNCION sinCeros(n)",
            "  RETORNAR n != 0",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR LONGITUD(FILTRAR([5, 0, 2, 0], sinCeros))",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Quedan 5 y 2, así que la lista nueva tiene 2 valores. El error típico es contar también los ceros.",
          concept: "mapa-completo",
          requires: [
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "para-elegir-5-e4",
          prompt: "Última del mapa: un valor que sigue a otro. Completá:",
          codeTemplate: [
            "INICIO",
            "  inscriptos <- 12",
            "  ___ grupos = inscriptos / 4",
            "  inscriptos <- 20",
            "  ESCRIBIR \"Grupos: \", grupos",
            "FIN"
          ],
          blanks: [
            {
              options: ["ESCRIBIR", "LEER", "SIEMPRE"],
              correctIndex: 2
            }
          ],
          explanation: "SIEMPRE mantiene la relación y con 20 inscriptos hay 5 grupos. El error típico es olvidar que la flecha guarda una sola vez.",
          concept: "mapa-completo",
          requires: [
            "valor-reactivo",
            "estructura-algoritmo",
            "escribir-salida",
            "leer-entrada",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
