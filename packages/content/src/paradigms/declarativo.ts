import type { Topic } from "@learn/shared";

/** Declarativo: decir qué */
export const declarativo: Topic = {
  id: "para-declarativo",
  title: "Declarativo: decir qué",
  description: "Describir el resultado y dejar los pasos a la máquina.",
  lessons: [
    {
      id: "para-declarativo-1",
      title: "Cómo y qué",
      summary: "Lo declarativo describe el resultado; lo imperativo describe el camino.",
      cards: [
        {
          title: "Dos pedidos, un resultado",
          text: "Para tener los nombres con nota 6 o más podés explicar cómo recorrerlos o decir qué nombres querés. El dibujo muestra las dos formas.",
          visual: "how-vs-what",
          teaches: ["como-y-que"]
        },
        {
          title: "El cómo, completo",
          text: "Decir cómo lleva varias líneas: mirar cada nota, comparar y mostrar el nombre.",
          code: [
            "INICIO",
            "  nombres <- [\"Ana\", \"Luz\", \"Leo\"]",
            "  notas <- [8, 4, 6]",
            "  PARA i <- 1 HASTA LONGITUD(notas) HACER",
            "    SI notas[i] >= 6 ENTONCES",
            "      ESCRIBIR nombres[i]",
            "    FIN SI",
            "  FIN PARA",
            "FIN"
          ],
          output: ["Ana", "Leo"],
          visual: "how-vs-what",
          teaches: ["como-y-que"]
        },
        {
          title: "El qué, en una frase",
          text: "\"Los nombres de quienes tienen 6 o más.\" Esa frase no dice por dónde empezar ni qué guardar: solo cómo es el resultado.",
          visual: "how-vs-what",
          teaches: ["como-y-que"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 166,
      exercises: [
        {
          kind: "mc",
          id: "para-declarativo-1-e1",
          prompt: "Pedís en el cine \"dos entradas para la función de las nueve\". ¿Qué parte NO dijiste?",
          options: [
            "Cuántas entradas querés comprar",
            "Qué función querés ver esa noche",
            "Cómo tiene que buscar los asientos",
            "Qué resultado esperás del pedido"
          ],
          correctIndex: 2,
          explanation: "Dijiste qué querés y no cómo conseguirlo. El error típico es creer que falta información: los pasos quedan en manos de otro.",
          concept: "como-y-que",
          requires: ["operadores-logicos"]
        },
        {
          kind: "mc",
          id: "para-declarativo-1-e2",
          prompt: "¿Cuál es la versión declarativa de \"recorré los productos y mostrá cada uno que esté agotado\"?",
          options: [
            "Los productos agotados",
            "Mirá los productos de a uno",
            "Empezá por el primer producto",
            "Contá los productos en una variable"
          ],
          correctIndex: 0,
          explanation: "Describe el resultado sin decir cómo encontrarlo. El error típico es elegir un paso del recorrido, que sigue siendo decir cómo.",
          concept: "como-y-que",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-declarativo-1-e3",
          prompt: "Este programa dice cómo. ¿Qué nombre muestra?",
          code: [
            "INICIO",
            "  perros <- [\"Rocco\", \"Nina\", \"Toto\"]",
            "  kilos <- [30, 7, 12]",
            "  PARA i <- 1 HASTA LONGITUD(kilos) HACER",
            "    SI kilos[i] < 10 ENTONCES",
            "      ESCRIBIR perros[i]",
            "    FIN SI",
            "  FIN PARA",
            "FIN"
          ],
          acceptedOutputs: ["Nina"],
          explanation: "Solo el segundo peso es menor que 10, y en esa posición está Nina. El error típico es mostrar el peso en vez del nombre.",
          concept: "como-y-que",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-declarativo-2",
      title: "Una consulta",
      summary: "Una consulta pide filas de una tabla según una condición.",
      cards: [
        {
          title: "Una tabla",
          text: "Una tabla guarda datos en filas, y cada columna tiene un nombre. Esta tiene dos columnas, nombre y nota, y tres filas.",
          code: [
            "TABLA alumnos: nombre, nota",
            "  \"Ana\", 8",
            "  \"Luz\", 4",
            "  \"Leo\", 6",
            "FIN TABLA"
          ],
          visual: "trace-table",
          teaches: ["tabla-datos"]
        },
        {
          title: "Pedir filas",
          text: "Una consulta dice qué columna mostrar, de qué tabla y con qué condición. No hay bucle ni variables que cambien.",
          code: [
            "TABLA alumnos: nombre, nota",
            "  \"Ana\", 8",
            "  \"Luz\", 4",
            "  \"Leo\", 6",
            "FIN TABLA",
            "MOSTRAR nombre DE alumnos DONDE nota >= 6"
          ],
          output: ["Ana", "Leo"],
          visual: "query-filter",
          teaches: ["consulta-declarativa", "tabla-datos"]
        },
        {
          title: "Cómo se lee",
          text: "Se lee casi como una frase: mostrar el nombre, de alumnos, donde la nota es 6 o más. Luz no cumple y queda afuera.",
          visual: "query-filter",
          teaches: ["consulta-declarativa"]
        },
        {
          title: "Es una notación para aprender",
          text: "Esta forma de escribir es de este curso. En la vida real hay lenguajes de consulta muy parecidos, con otras palabras.",
          visual: "query-filter",
          teaches: ["consulta-declarativa"]
        }
      ],
      soundscape: "network",
      difficulty: 167,
      exercises: [
        {
          kind: "mc",
          id: "para-declarativo-2-e1",
          prompt: "En la consulta, ¿qué hace la parte que empieza con DONDE?",
          options: [
            "Dice en qué lugar de la pantalla mostrar",
            "Dice qué condición tienen que cumplir las filas",
            "Dice desde qué fila hay que empezar",
            "Dice cuántas filas tiene que haber"
          ],
          correctIndex: 1,
          explanation: "DONDE pone la condición que decide qué filas entran. El error típico es leerlo como un lugar.",
          concept: "consulta-declarativa",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-declarativo-2-e2",
          prompt: "¿Qué muestra esta consulta?",
          code: [
            "TABLA plantas: planta, riegos",
            "  \"Cactus\", 1",
            "  \"Helecho\", 5",
            "  \"Potus\", 2",
            "FIN TABLA",
            "MOSTRAR planta DE plantas DONDE riegos > 3"
          ],
          acceptedOutputs: ["Helecho"],
          explanation: "Solo el helecho tiene más de 3 riegos. El error típico es mostrar el número de riegos: la consulta pide la planta.",
          concept: "consulta-declarativa",
          requires: ["tabla-datos", "estructura-algoritmo", "comparaciones"]
        },
        {
          kind: "fill_blank",
          id: "para-declarativo-2-e3",
          prompt: "Completá para mostrar el precio de lo que cuesta menos de 100:",
          codeTemplate: [
            "TABLA kiosco: producto, precio",
            "  \"Alfajor\", 90",
            "  \"Agua\", 120",
            "FIN TABLA",
            "MOSTRAR ___ DE kiosco DONDE precio < 100"
          ],
          blanks: [
            {
              options: ["producto", "kiosco", "precio"],
              correctIndex: 2
            }
          ],
          explanation: "Se pide la columna precio, y muestra 90. El error típico es escribir el nombre de la tabla donde va una columna.",
          concept: "consulta-declarativa",
          requires: ["tabla-datos", "estructura-algoritmo", "comparaciones"]
        }
      ]
    },
    {
      id: "para-declarativo-3",
      title: "Escribir consultas",
      summary: "Cambiar la columna o la condición cambia lo que se pide.",
      cards: [
        {
          title: "Primero, la pregunta",
          text: "Antes de escribir, decí la pregunta en castellano: ¿qué quiero ver?, ¿de quiénes?, ¿con qué condición?",
          visual: "query-filter",
          teaches: ["escribir-consultas"]
        },
        {
          title: "Otra columna, otra condición",
          text: "Acá se piden las horas de las películas largas. Cambian la columna y la condición; la forma es la misma.",
          code: [
            "TABLA cine: pelicula, minutos, hora",
            "  \"Luna\", 95, 18",
            "  \"Río\", 140, 20",
            "  \"Eco\", 150, 22",
            "FIN TABLA",
            "MOSTRAR hora DE cine DONDE minutos > 120"
          ],
          output: ["20", "22"],
          visual: "trace-table",
          teaches: ["escribir-consultas"]
        },
        {
          title: "Dos condiciones",
          text: "Con Y se piden las filas que cumplen las dos cosas a la vez. Las palabras Y, O y NO funcionan como siempre.",
          code: [
            "TABLA autos: modelo, puertas, precio",
            "  \"Uno\", 3, 50",
            "  \"Dos\", 5, 80",
            "  \"Tres\", 5, 200",
            "FIN TABLA",
            "MOSTRAR modelo DE autos DONDE puertas == 5 Y precio < 100"
          ],
          output: ["Dos"],
          visual: "logic-gates",
          teaches: ["escribir-consultas"]
        }
      ],
      soundscape: "network",
      difficulty: 168,
      exercises: [
        {
          kind: "fill_blank",
          id: "para-declarativo-3-e1",
          prompt: "Queremos los libros de más de 300 páginas. Completá la condición:",
          codeTemplate: [
            "TABLA libros: titulo, paginas",
            "  \"Faro\", 300",
            "  \"Niebla\", 410",
            "FIN TABLA",
            "MOSTRAR titulo DE libros DONDE paginas ___ 300"
          ],
          blanks: [
            {
              options: [">=", ">", "<"],
              correctIndex: 1
            }
          ],
          explanation: "\"Más de 300\" no incluye el 300, así que solo entra Niebla. El error típico es usar >= y sumar a Faro.",
          concept: "escribir-consultas",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "comparaciones"
          ]
        },
        {
          kind: "predict_output",
          id: "para-declarativo-3-e2",
          prompt: "Se piden dos condiciones a la vez. ¿Qué muestra?",
          code: [
            "TABLA vuelos: destino, precio, escalas",
            "  \"Salta\", 90, 0",
            "  \"Ushuaia\", 200, 0",
            "  \"Mendoza\", 70, 1",
            "FIN TABLA",
            "MOSTRAR destino DE vuelos DONDE precio < 100 Y escalas == 0"
          ],
          acceptedOutputs: ["Salta"],
          explanation: "Mendoza es barato pero tiene una escala, y Ushuaia es caro. El error típico es aceptar filas que cumplen una sola condición.",
          concept: "escribir-consultas",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "operadores-logicos",
            "comparaciones"
          ]
        },
        {
          kind: "order_steps",
          id: "para-declarativo-3-e3",
          prompt: "Ordená la tabla de canciones y la consulta que pide las que duran más de 4 minutos:",
          steps: [
            "TABLA canciones: tema, minutos",
            "\"Zamba\", 5",
            "FIN TABLA",
            "MOSTRAR tema DE canciones DONDE minutos > 4"
          ],
          explanation: "La tabla se abre, se llena y se cierra, y recién entonces se consulta. El error típico es consultar antes de cerrar la tabla.",
          concept: "escribir-consultas",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-declarativo-4",
      title: "Quién decide los pasos",
      summary: "Aunque el programa no escriba los pasos, alguien los ejecuta.",
      cards: [
        {
          title: "Los pasos existen",
          text: "Que no escribas los pasos no significa que no haya. La máquina recorre las filas y compara; vos no se lo tuviste que explicar.",
          visual: "how-vs-what",
          teaches: ["pasos-ocultos"]
        },
        {
          title: "Puede elegir el mejor camino",
          text: "Como solo dijiste qué querés, la máquina puede elegir cómo buscarlo. Si los datos están ordenados, quizás use una búsqueda más rápida.",
          visual: "binary-search",
          teaches: ["pasos-ocultos"]
        },
        {
          title: "Lo que ganás y lo que cedés",
          text: "Ganás claridad: se lee qué se pide. Cedés control: no decidís en qué orden se mira cada fila.",
          code: [
            "TABLA mascotas: nombre, edad",
            "  \"Mora\", 2",
            "  \"Simón\", 11",
            "  \"Uma\", 9",
            "FIN TABLA",
            "MOSTRAR nombre DE mascotas DONDE edad > 8"
          ],
          output: ["Simón", "Uma"],
          visual: "how-vs-what",
          teaches: ["pasos-ocultos"]
        }
      ],
      soundscape: "machine",
      difficulty: 169,
      exercises: [
        {
          kind: "mc",
          id: "para-declarativo-4-e1",
          prompt: "Una consulta no tiene bucles escritos. ¿Quién recorre la tabla?",
          options: [
            "Nadie, porque el resultado ya estaba hecho",
            "La persona que lee la pantalla",
            "La tabla, que se recorre a sí misma",
            "La máquina que ejecuta la consulta"
          ],
          correctIndex: 3,
          explanation: "Los pasos existen, pero los decide y ejecuta la máquina. El error típico es creer que lo declarativo funciona sin pasos.",
          concept: "pasos-ocultos",
          requires: []
        },
        {
          kind: "mc",
          id: "para-declarativo-4-e2",
          prompt: "¿Qué cedés cuando pedís algo de forma declarativa?",
          options: [
            "El control sobre cómo se hace cada paso",
            "La posibilidad de poner condiciones",
            "La posibilidad de leer el resultado",
            "El derecho a cambiar los datos de la tabla"
          ],
          correctIndex: 0,
          explanation: "Decís qué querés y el camino lo elige otro. El error típico es pensar que también perdés control sobre las condiciones.",
          concept: "pasos-ocultos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "para-declarativo-4-e3",
          prompt: "No sabemos cómo recorre la tabla, pero sí qué pide. ¿Qué muestra?",
          code: [
            "TABLA canchas: cancha, libre",
            "  \"Norte\", 0",
            "  \"Sur\", 1",
            "FIN TABLA",
            "MOSTRAR cancha DE canchas DONDE libre == 1"
          ],
          acceptedOutputs: ["Sur"],
          explanation: "Solo la fila de Sur cumple la condición. El error típico es mostrar 1, que es el valor de la otra columna.",
          concept: "pasos-ocultos",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "para-declarativo-5",
      title: "Consulta o bucle",
      summary: "El mismo pedido se puede resolver de las dos maneras.",
      cards: [
        {
          title: "Con un bucle",
          text: "Este bucle muestra los pasajes de menos de 50. Tiene un contador, una comparación y una orden para mostrar.",
          code: [
            "INICIO",
            "  destinos <- [\"Tigre\", \"Luján\", \"Pilar\"]",
            "  tarifas <- [30, 65, 45]",
            "  PARA i <- 1 HASTA LONGITUD(tarifas) HACER",
            "    SI tarifas[i] < 50 ENTONCES",
            "      ESCRIBIR destinos[i]",
            "    FIN SI",
            "  FIN PARA",
            "FIN"
          ],
          output: ["Tigre", "Pilar"],
          visual: "loop-count",
          teaches: ["consulta-o-bucle"]
        },
        {
          title: "Con una consulta",
          text: "La misma pregunta, dicha como consulta. El resultado es idéntico y no hay que seguir ningún contador.",
          code: [
            "TABLA pasajes: destino, tarifa",
            "  \"Tigre\", 30",
            "  \"Luján\", 65",
            "  \"Pilar\", 45",
            "FIN TABLA",
            "MOSTRAR destino DE pasajes DONDE tarifa < 50"
          ],
          output: ["Tigre", "Pilar"],
          visual: "query-filter",
          teaches: ["consulta-o-bucle"]
        },
        {
          title: "Cuál usar",
          text: "Si solo querés elegir datos que cumplan algo, la consulta es más clara. Si en cada vuelta tenés que hacer algo distinto, el bucle te da ese control.",
          visual: "how-vs-what",
          teaches: ["consulta-o-bucle"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 170,
      exercises: [
        {
          kind: "mc",
          id: "para-declarativo-5-e1",
          prompt: "Tenés que mostrar los clientes que deben plata. ¿Qué forma es más directa?",
          options: [
            "Un bucle, porque hay más de un cliente",
            "Una consulta, porque no puede equivocarse",
            "Una consulta, porque solo elegís filas",
            "Un bucle, porque las consultas no comparan"
          ],
          correctIndex: 2,
          explanation: "Es una selección con una condición, justo lo que dice una consulta. El error típico es creer que no puede equivocarse: la condición puede estar mal.",
          concept: "consulta-o-bucle",
          requires: []
        },
        {
          kind: "mc",
          id: "para-declarativo-5-e2",
          prompt: "Un robot revisa cajas: abre, espera, pesa y si pesa mucho avisa. ¿Qué forma encaja mejor?",
          options: [
            "Una consulta, porque hay muchas cajas",
            "Una consulta, porque hay una condición",
            "Un bucle, porque las cajas están en una tabla",
            "Un bucle, porque importan los pasos y su orden"
          ],
          correctIndex: 3,
          explanation: "Acá hay que controlar qué se hace y cuándo. El error típico es ver una condición y pensar enseguida en una consulta.",
          concept: "consulta-o-bucle",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "para-declarativo-5-e3",
          prompt: "El bucle mostraba los juegos con más de 2 jugadores. Completá la consulta equivalente:",
          codeTemplate: [
            "TABLA juegos: juego, jugadores",
            "  \"Ajedrez\", 2",
            "  \"Truco\", 4",
            "FIN TABLA",
            "MOSTRAR juego DE juegos DONDE ___"
          ],
          blanks: [
            {
              options: ["jugadores > 2", "jugadores >= 2", "juego > 2"],
              correctIndex: 0
            }
          ],
          explanation: "La condición del SI pasa tal cual a la consulta, y muestra Truco. El error típico es incluir el 2 y que aparezca Ajedrez.",
          concept: "consulta-o-bucle",
          requires: [
            "tabla-datos",
            "consulta-declarativa",
            "estructura-algoritmo",
            "comparaciones"
          ]
        }
      ]
    }
  ]
};
