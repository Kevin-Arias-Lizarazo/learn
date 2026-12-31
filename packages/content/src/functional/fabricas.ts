import type { Topic } from "@learn/shared";

/** Funciones que fabrican funciones */
export const fabricas: Topic = {
  id: "func-fabricas",
  title: "Funciones que fabrican funciones",
  description: "Crear funciones a medida y que recuerden datos.",
  lessons: [
    {
      id: "func-fabricas-1",
      title: "Devolver una función",
      summary: "El resultado de una función puede ser otra función.",
      cards: [
        {
          title: "Una fábrica",
          text: "Una fábrica de sellos recibe un texto y devuelve un sello listo para usar. sumador recibe un número y devuelve una función que lo recuerda.",
          visual: "function-factory",
          teaches: ["devolver-funcion", "clausura"]
        },
        {
          title: "En dos pasos",
          text: "Primero fabricás la función y la guardás. Después la usás cuantas veces quieras.",
          code: [
            "FUNCION sumador(cuanto)",
            "  RETORNAR (n) -> n + cuanto",
            "FIN FUNCION",
            "INICIO",
            "  masDiez <- sumador(10)",
            "  ESCRIBIR masDiez(5)",
            "  ESCRIBIR masDiez(40)",
            "FIN"
          ],
          output: ["15", "50"],
          teaches: ["devolver-funcion"]
        },
        {
          title: "Cada una, la suya",
          text: "sumador(10) y sumador(100) devuelven dos funciones distintas. Una no molesta a la otra.",
          teaches: ["devolver-funcion"]
        }
      ],
      soundscape: "machine",
      difficulty: 316,
      exercises: [
        {
          kind: "mc",
          id: "func-fabricas-1-e1",
          prompt: "sumador(cuanto) devuelve (n) -> n + cuanto. ¿Qué devuelve sumador(3)?",
          options: [
            "El número 3",
            "Una función que suma 3",
            "El número 6",
            "La función sumador"
          ],
          correctIndex: 1,
          explanation: "Todavía no llegó el valor al que hay que sumarle. El error típico es esperar un número: ese aparece en el segundo paso.",
          concept: "devolver-funcion",
          requires: ["expresiones-aritmeticas"]
        },
        {
          kind: "predict_output",
          id: "func-fabricas-1-e2",
          prompt: "Se fabrican dos funciones. ¿Qué muestra?",
          code: [
            "FUNCION multiplicador(m)",
            "  RETORNAR (n) -> n * m",
            "FIN FUNCION",
            "INICIO",
            "  doble <- multiplicador(2)",
            "  triple <- multiplicador(3)",
            "  ESCRIBIR doble(5) + triple(5)",
            "FIN"
          ],
          acceptedOutputs: ["25"],
          explanation: "doble da 10 y triple da 15. El error típico es creer que la segunda reemplaza a la primera y sumar 15 y 15.",
          concept: "devolver-funcion",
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
          kind: "fill_blank",
          id: "func-fabricas-1-e3",
          prompt: "restador(2) tiene que devolver una función que le reste 2 a lo que reciba. Completá:",
          codeTemplate: [
            "FUNCION restador(cuanto)",
            "  RETORNAR ___",
            "FIN FUNCION",
            "INICIO",
            "  menosDos <- restador(2)",
            "  ESCRIBIR menosDos(9)",
            "FIN"
          ],
          blanks: [
            {
              options: ["cuanto - 9", "(n) -> cuanto - n", "(n) -> n - cuanto"],
              correctIndex: 2
            }
          ],
          explanation: "La función nueva recibe n y le resta lo que se pidió al fabricarla. El error típico es dar vuelta la resta.",
          concept: "devolver-funcion",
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
      id: "func-fabricas-2",
      title: "Lo que recuerda",
      summary: "La función nueva se lleva los datos que había cuando nació.",
      cards: [
        {
          title: "Una mochila",
          text: "La función sale de la fábrica con una mochila: adentro va el dato que usó. Aunque la fábrica ya terminó, el dato sigue ahí.",
          visual: "function-factory",
          teaches: ["clausura"]
        },
        {
          title: "Se llama clausura",
          text: "Una función junto con los datos que recuerda es una clausura. saludo recuerda \"Hola\" aunque lo uses mucho después.",
          code: [
            "FUNCION saludador(palabra)",
            "  RETORNAR (veces) -> [palabra, veces]",
            "FIN FUNCION",
            "INICIO",
            "  saludo <- saludador(\"Hola\")",
            "  otro <- saludador(\"Chau\")",
            "  ESCRIBIR saludo(1)",
            "  ESCRIBIR otro(2)",
            "FIN"
          ],
          output: ["[Hola, 1]", "[Chau, 2]"],
          teaches: ["clausura"]
        },
        {
          title: "No es una variable de afuera",
          text: "Acá el dato llegó como parámetro de la fábrica y nadie más lo toca. Mientras ese dato no cambie, la función sigue siendo pura.",
          visual: "pure-function",
          teaches: ["clausura"]
        }
      ],
      soundscape: "memory",
      difficulty: 317,
      exercises: [
        {
          kind: "mc",
          id: "func-fabricas-2-e1",
          prompt: "sumador(5) devolvió masCinco, una función que suma 5, y ya terminó. ¿De dónde saca el 5 masCinco(1)?",
          options: [
            "Lo pide otra vez a la fábrica",
            "Lo busca en una variable de afuera",
            "Lo recuerda desde que se creó",
            "Lo pierde y usa 0"
          ],
          correctIndex: 2,
          explanation: "El dato viaja con la función. El error típico es pensar que al terminar sumador se borra su parámetro.",
          concept: "clausura",
          requires: ["asignacion"]
        },
        {
          kind: "predict_output",
          id: "func-fabricas-2-e2",
          prompt: "Cada función recuerda su límite. ¿Qué muestra?",
          code: [
            "FUNCION mayorQue(limite)",
            "  RETORNAR (n) -> n > limite",
            "FIN FUNCION",
            "INICIO",
            "  caro <- mayorQue(1000)",
            "  largo <- mayorQue(30)",
            "  ESCRIBIR caro(500), \" \", largo(45)",
            "FIN"
          ],
          acceptedOutputs: ["falso verdadero"],
          explanation: "500 se compara con 1000 y 45 con 30. El error típico es comparar los dos con el mismo límite.",
          concept: "clausura",
          requires: [
            "funcion-anonima",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "funcion",
            "fin-funcion",
            "retornar",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "func-fabricas-2-e3",
          prompt: "¿Qué es una clausura?",
          options: [
            "Una función con los datos que recuerda",
            "Una función que ya no se puede usar",
            "Una función sin parámetros",
            "La última línea de una función"
          ],
          correctIndex: 0,
          explanation: "Función y datos viajan juntos. El error típico es asociar la palabra con cerrar o terminar el programa.",
          concept: "clausura",
          requires: []
        }
      ]
    },
    {
      id: "func-fabricas-3",
      title: "Dar los datos de a poco",
      summary: "Fijar un dato ahora y dejar el otro para después.",
      cards: [
        {
          title: "Una máquina con una perilla fija",
          text: "En la cafetera dejás fijo el tamaño y solo elegís el sabor. Fijar algunos datos y dejar otros es aplicación parcial.",
          visual: "function-factory",
          teaches: ["aplicacion-parcial"]
        },
        {
          title: "De dos datos a uno",
          text: "envio necesita distancia y precio por kilómetro. En una ciudad el precio es fijo, así que lo dejás puesto.",
          code: [
            "FUNCION envioDe(porKm)",
            "  RETORNAR (km) -> km * porKm",
            "FIN FUNCION",
            "INICIO",
            "  enSalta <- envioDe(20)",
            "  ESCRIBIR enSalta(3)",
            "  ESCRIBIR enSalta(10)",
            "FIN"
          ],
          output: ["60", "200"],
          teaches: ["aplicacion-parcial"]
        },
        {
          title: "Encaja con TRANSFORMAR",
          text: "TRANSFORMAR quiere una función de un solo dato. Fijando los demás, cualquier función puede entrar.",
          visual: "map-each",
          teaches: ["aplicacion-parcial"]
        }
      ],
      soundscape: "engine",
      difficulty: 318,
      exercises: [
        {
          kind: "predict_output",
          id: "func-fabricas-3-e1",
          prompt: "Se fija el cambio del dólar y se convierten dos precios. ¿Qué muestra?",
          code: [
            "FUNCION convertir(cambio)",
            "  RETORNAR (monto) -> monto * cambio",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR TRANSFORMAR([2, 5], convertir(100))",
            "FIN"
          ],
          acceptedOutputs: ["[200, 500]"],
          explanation: "convertir(100) es una función, y se aplica a cada monto. El error típico es creer que TRANSFORMAR recibe el número 100.",
          concept: "aplicacion-parcial",
          requires: [
            "funcion-anonima",
            "transformar-lista",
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
          kind: "mc",
          id: "func-fabricas-3-e2",
          prompt: "¿Cuándo conviene fijar un dato?",
          options: [
            "Cuando cambia en cada llamada",
            "Cuando se repite igual en muchas llamadas",
            "Cuando la función no tiene datos",
            "Cuando querés cambiarlo más tarde"
          ],
          correctIndex: 1,
          explanation: "Lo escribís una vez y te olvidás. El error típico es fijar justo lo que cambia y tener que fabricar una función por llamada.",
          concept: "aplicacion-parcial",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "func-fabricas-3-e3",
          prompt: "El descuento del local es siempre 10. Completá para fijarlo:",
          codeTemplate: [
            "FUNCION descontar(d)",
            "  RETORNAR (p) -> p - d",
            "FIN FUNCION",
            "INICIO",
            "  enElLocal <- ___",
            "  ESCRIBIR enElLocal(75)",
            "FIN"
          ],
          blanks: [
            {
              options: ["descontar", "descontar(10)", "descontar(75)"],
              correctIndex: 1
            }
          ],
          explanation: "Se fija el descuento y queda pendiente el precio. El error típico es fijar el precio y después pasar el descuento.",
          concept: "aplicacion-parcial",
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
      id: "func-fabricas-4",
      title: "Filtros a medida",
      summary: "Una fábrica de preguntas evita escribir una función por cada caso.",
      cards: [
        {
          title: "La misma pregunta, otro número",
          text: "\"¿Cuesta menos de 100?\", \"¿cuesta menos de 500?\". Es una sola pregunta con un hueco: el tope.",
          visual: "filter-gate",
          teaches: ["filtros-configurables"]
        },
        {
          title: "Fabricar la pregunta",
          text: "menorQue(tope) devuelve la pregunta lista para FILTRAR. Con otro tope, otro filtro.",
          code: [
            "FUNCION menorQue(tope)",
            "  RETORNAR (p) -> p < tope",
            "FIN FUNCION",
            "INICIO",
            "  precios <- [80, 300, 450]",
            "  ESCRIBIR FILTRAR(precios, menorQue(100))",
            "  ESCRIBIR FILTRAR(precios, menorQue(400))",
            "FIN"
          ],
          output: ["[80]", "[80, 300]"],
          teaches: ["filtros-configurables"]
        },
        {
          title: "Lo elige la persona",
          text: "El tope puede venir de lo que alguien escribe en la pantalla. El filtro se fabrica en el momento.",
          teaches: ["filtros-configurables"]
        }
      ],
      soundscape: "network",
      difficulty: 319,
      exercises: [
        {
          kind: "predict_output",
          id: "func-fabricas-4-e1",
          prompt: "Se buscan los múltiplos de un número. ¿Qué muestra?",
          code: [
            "FUNCION multiploDe(k)",
            "  RETORNAR (n) -> n MOD k == 0",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR FILTRAR([6, 9, 10, 15], multiploDe(5))",
            "FIN"
          ],
          acceptedOutputs: ["[10, 15]"],
          explanation: "El resto de dividir por 5 es 0 en 10 y 15. El error típico es quedarse con los múltiplos de 3.",
          concept: "filtros-configurables",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
            "estructura-algoritmo",
            "escribir-salida",
            "operador-mod",
            "funcion",
            "fin-funcion",
            "retornar",
            "listas",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "func-fabricas-4-e2",
          prompt: "Queremos los puntajes de 60 para arriba. Completá:",
          codeTemplate: [
            "FUNCION desde(minimo)",
            "  RETORNAR (n) -> n >= minimo",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR FILTRAR([55, 60, 90], ___)",
            "FIN"
          ],
          blanks: [
            {
              options: ["desde(60)", "desde", "60"],
              correctIndex: 0
            }
          ],
          explanation: "desde(60) es la pregunta ya armada. El error típico es pasar desde sin su mínimo, que todavía no es una pregunta de sí o no.",
          concept: "filtros-configurables",
          requires: [
            "funcion-anonima",
            "filtrar-lista",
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
          kind: "mc",
          id: "func-fabricas-4-e3",
          prompt: "Hay cinco funciones: menorQue10, menorQue20, menorQue50... ¿Qué las reemplaza a todas?",
          options: [
            "Una función con cinco SI",
            "Una lista con los cinco nombres",
            "Una función sin parámetros",
            "Una fábrica que reciba el tope"
          ],
          correctIndex: 3,
          explanation: "El número es lo único que cambia. El error típico es agregar otra función cada vez que aparece un tope nuevo.",
          concept: "filtros-configurables",
          requires: ["condicion-si"]
        }
      ]
    },
    {
      id: "func-fabricas-5",
      title: "Cuándo usar una fábrica",
      summary: "Una fábrica ayuda si reutilizás la función que devuelve.",
      cards: [
        {
          title: "Buenas señales",
          text: "Un dato que se repite en muchas llamadas, o una función que otra pide con menos parámetros. Ahí la fábrica ahorra.",
          visual: "function-factory",
          teaches: ["cuando-clausura"]
        },
        {
          title: "Señales de exceso",
          text: "Si la fabricás y la usás una sola vez en la misma línea, era más claro pasar los dos datos juntos.",
          code: [
            "FUNCION sumar(a, b)",
            "  RETORNAR a + b",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sumar(2, 3)",
            "FIN"
          ],
          output: ["5"],
          teaches: ["cuando-clausura"]
        },
        {
          title: "Un buen nombre",
          text: "Llamala por lo que hace: conIva, enSalta, masBarato. Si el nombre no te sale, quizá la función no hacía falta.",
          teaches: ["cuando-clausura"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 320,
      exercises: [
        {
          kind: "mc",
          id: "func-fabricas-5-e1",
          prompt: "Sumás dos números una sola vez en todo el programa. ¿Qué conviene?",
          options: [
            "Una función común con dos parámetros",
            "Una fábrica de sumadores",
            "Una lista de funciones",
            "Una fábrica que devuelve otra fábrica"
          ],
          correctIndex: 0,
          explanation: "No hay ningún dato que se repita. El error típico es usar la herramienta nueva en todos lados.",
          concept: "cuando-clausura",
          requires: []
        },
        {
          kind: "mc",
          id: "func-fabricas-5-e2",
          prompt: "Una tienda calcula el precio final de miles de productos con el mismo impuesto. ¿Qué te da una fábrica?",
          options: [
            "Que cada producto tenga otro impuesto",
            "Que el programa no use parámetros",
            "Escribir el impuesto una sola vez",
            "Que los precios se guarden ordenados"
          ],
          correctIndex: 2,
          explanation: "El impuesto queda fijo en la función fabricada. El error típico es buscar una ventaja de velocidad: la ganancia es de claridad.",
          concept: "cuando-clausura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "func-fabricas-5-e3",
          prompt: "Una fábrica usada tres veces. ¿Qué muestra?",
          code: [
            "FUNCION conEnvio(costo)",
            "  RETORNAR (p) -> p + costo",
            "FIN FUNCION",
            "INICIO",
            "  final <- conEnvio(50)",
            "  ESCRIBIR final(100) + final(200) + final(300)",
            "FIN"
          ],
          acceptedOutputs: ["750"],
          explanation: "Cada precio suma 50: 150, 250 y 350. El error típico es sumar el envío una sola vez y responder 650.",
          concept: "cuando-clausura",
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
          kind: "write_code",
          id: "func-fabricas-5-e4",
          prompt: "Escribí la función multiplicador(k), que devuelve una función que multiplica por k.",
          starter: [
            "INICIO",
            "  LEER k",
            "  f <- multiplicador(k)",
            "  ESCRIBIR f(10)",
            "  ESCRIBIR f(3)",
            "FIN"
          ],
          mustUse: ["FUNCION"],
          tests: [
            { inputs: ["2"], output: ["20", "6"] },
            { inputs: ["5"], output: ["50", "15"] }
          ],
          solution: [
            "FUNCION multiplicador(k)",
            "  RETORNAR (n) -> n * k",
            "FIN FUNCION",
            "INICIO",
            "  LEER k",
            "  f <- multiplicador(k)",
            "  ESCRIBIR f(10)",
            "  ESCRIBIR f(3)",
            "FIN"
          ],
          explanation: "La función que sale recuerda el k con el que se fabricó. El error típico es devolver una cuenta ya hecha en vez de una función.",
          concept: "clausura",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "funcion", "fin-funcion", "retornar", "expresiones-aritmeticas"]
        }
      ]
    }
  ]
};
