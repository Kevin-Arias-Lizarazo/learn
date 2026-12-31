import type { Topic } from "@learn/shared";

/** Conjuntos */
export const conjuntos: Topic = {
  id: "estr-conjuntos",
  title: "Conjuntos",
  description: "Cada valor una sola vez.",
  lessons: [
    {
      id: "estr-conjuntos-1",
      title: "Sin repetidos",
      summary: "Un conjunto guarda valores distintos: si uno ya está, no se agrega.",
      cards: [
        {
          title: "Un álbum de figuritas",
          text: "En el álbum hay un lugar por figurita. La repetida no entra dos veces. Un conjunto es igual.",
          visual: "set-unique",
          teaches: ["conjunto", "agregar-dato"]
        },
        {
          title: "Cómo se usa",
          text: "CONJUNTO() crea uno vacío. AGREGAR también sirve acá, pero si el valor ya estaba, no pasa nada.",
          code: [
            "INICIO",
            "  figus <- CONJUNTO()",
            "  AGREGAR(figus, 12)",
            "  AGREGAR(figus, 40)",
            "  AGREGAR(figus, 12)",
            "  ESCRIBIR LONGITUD(figus)",
            "FIN"
          ],
          output: ["2"],
          teaches: ["conjunto", "agregar-dato"]
        },
        {
          title: "No tiene posiciones",
          text: "No hay primero ni tercero: solo está o no está. Si te importa el orden o los repetidos, usá una lista.",
          teaches: ["conjunto"]
        }
      ],
      soundscape: "memory",
      difficulty: 186,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-conjuntos-1-e1",
          prompt: "Se anotan las ciudades visitadas. ¿Qué muestra?",
          code: [
            "INICIO",
            "  c <- CONJUNTO()",
            "  AGREGAR(c, \"Salta\")",
            "  AGREGAR(c, \"Lima\")",
            "  AGREGAR(c, \"Salta\")",
            "  AGREGAR(c, \"Quito\")",
            "  ESCRIBIR LONGITUD(c)",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Salta cuenta una sola vez. El error típico es contar las veces que se agregó algo y responder 4.",
          concept: "conjunto",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-conjuntos-1-e2",
          prompt: "¿Para qué dato conviene un conjunto?",
          options: [
            "Los idiomas que habla una persona",
            "Las notas de un alumno en el año",
            "Los pasos de una receta",
            "Las temperaturas de cada hora"
          ],
          correctIndex: 0,
          explanation: "Un idioma se habla o no se habla. El error típico es usarlo con notas o temperaturas, donde los repetidos importan.",
          concept: "conjunto",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-conjuntos-1-e3",
          prompt: "¿Qué pasa si agregás a un conjunto un valor que ya está?",
          options: [
            "Aparece dos veces",
            "Se borra el que estaba",
            "Queda igual que antes",
            "El programa da error"
          ],
          correctIndex: 2,
          explanation: "No es un error: simplemente ya estaba. El error típico es esperar que crezca, como en una lista.",
          concept: "conjunto",
          requires: []
        }
      ]
    },
    {
      id: "estr-conjuntos-2",
      title: "¿Está o no está?",
      summary: "Preguntar si un valor está es lo que mejor hace un conjunto.",
      cards: [
        {
          title: "La lista de invitados",
          text: "En la puerta solo importa una cosa: ¿tu nombre está? No importa si te anotaron primero o último.",
          visual: "set-unique",
          teaches: ["pertenencia"]
        },
        {
          title: "TIENE, otra vez",
          text: "TIENE(conjunto, valor) da verdadero o falso. Por dentro usa la misma cuenta que un mapa: en promedio es O(1).",
          code: [
            "INICIO",
            "  socios <- CONJUNTO()",
            "  AGREGAR(socios, 101)",
            "  AGREGAR(socios, 205)",
            "  SI TIENE(socios, 205) ENTONCES",
            "    ESCRIBIR \"pasa\"",
            "  SI NO",
            "    ESCRIBIR \"no es socio\"",
            "  FIN SI",
            "FIN"
          ],
          output: ["pasa"],
          teaches: ["pertenencia"]
        },
        {
          title: "Sacar uno",
          text: "BORRAR(conjunto, valor) lo saca. Después de eso, TIENE responde falso para ese valor.",
          teaches: ["pertenencia"]
        }
      ],
      soundscape: "engine",
      difficulty: 187,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-conjuntos-2-e1",
          prompt: "Se da de baja una patente. ¿Qué muestra?",
          code: [
            "INICIO",
            "  permiso <- CONJUNTO()",
            "  AGREGAR(permiso, \"AB12\")",
            "  AGREGAR(permiso, \"CD34\")",
            "  BORRAR(permiso, \"AB12\")",
            "  ESCRIBIR TIENE(permiso, \"AB12\"), \" \", TIENE(permiso, \"CD34\")",
            "FIN"
          ],
          acceptedOutputs: ["falso verdadero"],
          explanation: "AB12 se borró y CD34 sigue. El error típico es creer que BORRAR vacía el conjunto entero.",
          concept: "pertenencia",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion"
          ]
        },
        {
          kind: "mc",
          id: "estr-conjuntos-2-e2",
          prompt: "Hay que saber, millones de veces, si una palabra está en el diccionario. ¿Qué conviene?",
          options: ["Una lista sin ordenar", "Una pila", "Una cola", "Un conjunto"],
          correctIndex: 3,
          explanation: "Responde sin recorrer las palabras. El error típico es usar una lista y mirar miles de palabras en cada pregunta.",
          concept: "pertenencia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "estr-conjuntos-2-e3",
          prompt: "Completá para avisar solo si el correo ya está registrado:",
          codeTemplate: [
            "INICIO",
            "  correos <- CONJUNTO()",
            "  AGREGAR(correos, \"ana@correo\")",
            "  SI ___ ENTONCES",
            "    ESCRIBIR \"ya existe\"",
            "  SI NO",
            "    ESCRIBIR \"libre\"",
            "  FIN SI",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "TIENE(correos, \"ana@correo\")",
                "NO TIENE(correos, \"ana@correo\")",
                "LONGITUD(correos) > 1"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Se pregunta por ese correo en particular. El error típico es poner un NO de más y responder al revés.",
          concept: "pertenencia",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "operadores-logicos",
            "longitud-lista",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "estr-conjuntos-3",
      title: "Juntar y comparar",
      summary: "UNION reúne dos conjuntos y COMUNES deja lo que comparten.",
      cards: [
        {
          title: "Dos grupos de amigos",
          text: "Juntar a todos, sin repetir a nadie, es la unión. Los que están en los dos grupos son la intersección.",
          visual: "logic-gates",
          teaches: ["union-interseccion"]
        },
        {
          title: "Con código",
          text: "UNION(a, b) deja los que están en a O en b. COMUNES(a, b), los que están en a Y en b. Los originales no cambian.",
          code: [
            "INICIO",
            "  a <- CONJUNTO()",
            "  AGREGAR(a, \"Ana\")",
            "  AGREGAR(a, \"Leo\")",
            "  b <- CONJUNTO()",
            "  AGREGAR(b, \"Leo\")",
            "  AGREGAR(b, \"Sol\")",
            "  ESCRIBIR LONGITUD(UNION(a, b))",
            "  ESCRIBIR LONGITUD(COMUNES(a, b))",
            "FIN"
          ],
          output: ["3", "1"],
          teaches: ["union-interseccion"]
        },
        {
          title: "Dónde aparece",
          text: "\"Amigos en común\", \"películas que les gustan a los dos\", \"ingredientes que tengo de esta receta\": todas son intersecciones.",
          teaches: ["union-interseccion"]
        }
      ],
      soundscape: "network",
      difficulty: 188,
      exercises: [
        {
          kind: "mc",
          id: "estr-conjuntos-3-e1",
          prompt: "Tenés harina, huevos y sal. La receta pide harina, leche y sal. ¿Qué da la intersección?",
          options: ["Los cuatro", "Harina y sal", "Solo leche", "Solo huevos"],
          correctIndex: 1,
          explanation: "Son los que están en los dos lados. El error típico es juntar todo, que es la unión.",
          concept: "union-interseccion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-conjuntos-3-e2",
          prompt: "Dos equipos comparten jugadores. ¿Cuántas personas distintas hay?",
          code: [
            "INICIO",
            "  a <- CONJUNTO()",
            "  AGREGAR(a, 1)",
            "  AGREGAR(a, 2)",
            "  AGREGAR(a, 3)",
            "  b <- CONJUNTO()",
            "  AGREGAR(b, 3)",
            "  AGREGAR(b, 4)",
            "  ESCRIBIR LONGITUD(UNION(a, b))",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "El 3 está en los dos y cuenta una vez. El error típico es sumar 3 y 2 y responder 5.",
          concept: "union-interseccion",
          requires: [
            "agregar-dato",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-conjuntos-3-e3",
          prompt: "Queremos los días en que los dos pueden. Completá:",
          codeTemplate: [
            "INICIO",
            "  yo <- CONJUNTO()",
            "  AGREGAR(yo, \"lunes\")",
            "  AGREGAR(yo, \"jueves\")",
            "  vos <- CONJUNTO()",
            "  AGREGAR(vos, \"jueves\")",
            "  AGREGAR(vos, \"sábado\")",
            "  juntos <- ___",
            "  ESCRIBIR LONGITUD(juntos), TIENE(juntos, \"jueves\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["UNION(yo, vos)", "yo", "COMUNES(yo, vos)"],
              correctIndex: 2
            }
          ],
          explanation: "Tienen que poder los dos, así que se busca lo común. El error típico es usar UNION, que incluye días en que uno no puede.",
          concept: "union-interseccion",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "estr-conjuntos-4",
      title: "Encontrar repetidos",
      summary: "Si al llegar un valor ya estaba, encontraste un repetido.",
      cards: [
        {
          title: "La pregunta justa",
          text: "¿Hay dos entradas con el mismo número? Guardás las que ya viste. Si llega una que está guardada, es repetida.",
          visual: "set-unique",
          teaches: ["detectar-repetidos"]
        },
        {
          title: "Vistos",
          text: "Antes de agregar cada valor, se pregunta si ya estaba. Una pasada alcanza para toda la lista.",
          code: [
            "INICIO",
            "  entradas <- [31, 52, 31]",
            "  vistos <- CONJUNTO()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI TIENE(vistos, entradas[i]) ENTONCES",
            "      ESCRIBIR \"repetida: \", entradas[i]",
            "    FIN SI",
            "    AGREGAR(vistos, entradas[i])",
            "  FIN PARA",
            "FIN"
          ],
          output: ["repetida: 31"],
          teaches: ["detectar-repetidos"]
        },
        {
          title: "Contra la fuerza bruta",
          text: "Comparar cada valor con todos los demás es O(n²). Con un conjunto se mira cada uno una vez: O(n) en promedio.",
          visual: "growth-curves",
          teaches: ["detectar-repetidos"]
        }
      ],
      soundscape: "machine",
      difficulty: 189,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-conjuntos-4-e1",
          prompt: "¿Cuántas veces se detecta un repetido?",
          code: [
            "INICIO",
            "  l <- [\"a\", \"b\", \"a\", \"a\"]",
            "  vistos <- CONJUNTO()",
            "  r <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    SI TIENE(vistos, l[i]) ENTONCES",
            "      r <- r + 1",
            "    FIN SI",
            "    AGREGAR(vistos, l[i])",
            "  FIN PARA",
            "  ESCRIBIR r",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "La primera a es nueva; la segunda y la tercera ya estaban. El error típico es contar las tres.",
          concept: "detectar-repetidos",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-conjuntos-4-e2",
          prompt: "Un documento se presenta dos veces. Completá para notar la segunda:",
          codeTemplate: [
            "INICIO",
            "  docs <- [40, 77, 40]",
            "  vistos <- CONJUNTO()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI TIENE(vistos, docs[i]) ENTONCES",
            "      ESCRIBIR \"otra vez \", docs[i]",
            "    FIN SI",
            "    ___",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "AGREGAR(vistos, i)",
                "AGREGAR(vistos, docs[i])",
                "BORRAR(vistos, docs[i])"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Cada documento se guarda después de revisarlo. El error típico es guardar el número de vuelta en lugar del documento.",
          concept: "detectar-repetidos",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-conjuntos-4-e3",
          prompt: "¿Qué pasa si agregás el valor antes de preguntar si estaba?",
          options: [
            "No se detecta ningún repetido",
            "Funciona igual de bien",
            "Parece que todos están repetidos",
            "El conjunto queda vacío"
          ],
          correctIndex: 2,
          explanation: "Cada valor se encuentra a sí mismo. El error típico es pensar que el orden de esas dos líneas da lo mismo.",
          concept: "detectar-repetidos",
          requires: []
        }
      ]
    },
    {
      id: "estr-conjuntos-5",
      title: "Lista, conjunto o mapa",
      summary: "Orden y repetidos: lista. Está o no está: conjunto. Dato por nombre: mapa.",
      cards: [
        {
          title: "Tres preguntas distintas",
          text: "¿Qué hay en el lugar 5? Lista. ¿Está esto? Conjunto. ¿Qué dato tiene esto? Mapa.",
          visual: "map-lookup",
          teaches: ["conjunto-o-lista"]
        },
        {
          title: "Contar distintos",
          text: "Con una lista y un conjunto a la vez sabés cuántos hay y cuántos son distintos: cada estructura contesta lo suyo.",
          code: [
            "INICIO",
            "  visitas <- [\"ana\", \"leo\", \"ana\"]",
            "  personas <- CONJUNTO()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    AGREGAR(personas, visitas[i])",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(visitas), \" visitas\"",
            "  ESCRIBIR LONGITUD(personas), \" personas\"",
            "FIN"
          ],
          output: ["3 visitas", "2 personas"],
          teaches: ["conjunto-o-lista"]
        },
        {
          title: "Un mapa sabe más",
          text: "Un conjunto dice que Ana vino. Un mapa dice que Ana vino dos veces. Si necesitás un dato de cada uno, el conjunto no alcanza.",
          teaches: ["conjunto-o-lista"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 190,
      exercises: [
        {
          kind: "mc",
          id: "estr-conjuntos-5-e1",
          prompt: "Hay que saber cuántas veces escuchaste cada canción. ¿Qué estructura usás?",
          options: ["Un mapa", "Un conjunto", "Una lista", "Una pila"],
          correctIndex: 0,
          explanation: "Cada canción lleva un dato: su cuenta. El error típico es usar un conjunto, que solo sabe si la escuchaste alguna vez.",
          concept: "conjunto-o-lista",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-conjuntos-5-e2",
          prompt: "Una lista de reproducción donde un tema puede sonar dos veces. ¿Qué conviene?",
          options: ["Un conjunto", "Una lista", "Un mapa", "Una pila"],
          correctIndex: 1,
          explanation: "Importan el orden y los repetidos. El error típico es usar un conjunto y perder el tema que querías repetir.",
          concept: "conjunto-o-lista",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-conjuntos-5-e3",
          prompt: "¿Cuántas palabras del texto repiten una anterior?",
          code: [
            "INICIO",
            "  texto <- [\"sol\", \"y\", \"sol\", \"y\", \"mar\"]",
            "  distintas <- CONJUNTO()",
            "  PARA i <- 1 HASTA LONGITUD(texto) HACER",
            "    AGREGAR(distintas, texto[i])",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(texto) - LONGITUD(distintas)",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Hay cinco palabras y tres distintas. El error típico es responder 3, que es la cantidad de distintas.",
          concept: "conjunto-o-lista",
          requires: [
            "agregar-dato",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        },
        {
          kind: "write_code",
          id: "estr-conjuntos-5-e4",
          prompt: "Leé cuántos números de rifa hay y después cada uno. Mostrá cuántos distintos hay.",
          mustUse: ["CONJUNTO"],
          tests: [
            { inputs: ["5", "7", "3", "7", "9", "3"], output: ["3"] },
            { inputs: ["2", "4", "4"], output: ["1"] },
            { inputs: ["3", "1", "2", "3"], output: ["3"] }
          ],
          solution: [
            "INICIO",
            "  vistos <- CONJUNTO()",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER n",
            "    AGREGAR(vistos, n)",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(vistos)",
            "FIN"
          ],
          explanation: "Un conjunto no guarda dos veces lo mismo, así que su tamaño es la respuesta. El error típico es contar las vueltas del bucle.",
          concept: "detectar-repetidos",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "longitud-lista"]
        }
      ]
    }
  ]
};
