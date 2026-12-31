import type { Topic } from "@learn/shared";

/** Buscar uno por uno */
export const buscarLineal: Topic = {
  id: "algo-lineal",
  title: "Buscar uno por uno",
  description:
    "Búsqueda lineal: comparar posición por posición, con corte o sin corte, y reconocer cuando el valor falta.",
  lessons: [
    {
      id: "algo-lineal-1",
      title: "Qué es buscar uno por uno",
      summary:
        "La búsqueda lineal recorre la lista comparando cada valor con el buscado hasta encontrar su posición o terminar.",
      cards: [
        {
          title: "Comparar posición por posición",
          text: "Buscar uno por uno es recorrer la lista y comparar cada valor con el buscado. Mirá cómo el recorrido revisa las posiciones en orden.",
          visual: "linear-search",
          teaches: ["busqueda-lineal", "recorrido-lista"]
        },
        {
          title: "Posición encontrada",
          text: "La búsqueda devuelve la posición del valor buscado, que empieza en 1. Si el valor no aparece en ninguna posición, devuelve 0 como aviso: el 0 no es una posición real.",
          visual: "linear-search",
          teaches: ["busqueda-lineal", "valor-ausente"]
        },
        {
          title: "Ejemplo",
          text: "El programa revisa la lista completa y guarda la posición del 16. Mirá qué número aparece al final.",
          code: [
            "INICIO",
            "  numeros <- [15, 4, 23, 16, 8]",
            "  buscado <- 16",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"Posición: \", pos",
            "FIN"
          ],
          output: ["Posición: 4"],
          visual: "linear-search",
          teaches: ["busqueda-lineal", "valor-ausente"]
        }
      ],
      soundscape: "orbit",
      difficulty: 121,
      exercises: [
        {
          kind: "mc",
          id: "algo-lineal-1-e1",
          prompt: "¿Cómo trabaja una búsqueda lineal sobre una lista?",
          options: ["Compara cada valor con el buscado, uno por uno", "Compara solo el último valor con el buscado", "Cuenta cuántos valores tiene la lista entera", "Suma todos los valores y divide por el largo"],
          correctIndex: 0,
          explanation:
            "La búsqueda lineal mira las posiciones en orden y compara cada valor con el buscado. El error típico es creer que se puede saltear posiciones.",
          concept: "busqueda-lineal",
          requires: ["recorrido-lista", "listas", "posicion-lista"]
        },
        {
          kind: "predict_output",
          id: "algo-lineal-1-e2",
          prompt: "¿Qué posición guarda el algoritmo al buscar la letra c?",
          code: [
            "INICIO",
            "  letras <- [\"a\", \"b\", \"c\", \"d\"]",
            "  buscado <- \"c\"",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(letras) HACER",
            "    SI letras[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "La letra c está en la posición 3 y la búsqueda guarda esa posición cuando coincide. El error típico es contar desde cero y responder 2.",
          concept: "busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "recorrido-lista",
            "comparacion-textos"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-lineal-1-e3",
          prompt: "Completá la salida que avisa que 9 no está en la lista:",
          codeTemplate: [
            "INICIO",
            "  numeros <- [4, 8, 15]",
            "  buscado <- 9",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "    SI numeros[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [{ options: ["pos", "pos + 1", "buscado"], correctIndex: 0 }],
          explanation:
            "Como 9 no coincide con ningún valor, pos queda en 0 y esa es la señal de ausencia. El error típico es sumar uno a la posición o mostrar el valor buscado en lugar de la posición.",
          concept: "busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "recorrido-lista",
            "valor-ausente",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "algo-lineal-2",
      title: "Leer una búsqueda sin corte",
      summary:
        "La búsqueda sin corte revisa toda la lista aunque ya haya encontrado el valor y por eso guarda la última coincidencia.",
      cards: [
        {
          title: "Sin corte: revisar todo",
          text: "Una búsqueda sin corte recorre la lista completa aunque ya haya encontrado el valor. Mirá cómo el recorrido igual llega hasta el final.",
          code: [
            "INICIO",
            "  datos <- [4, 8, 15]",
            "  buscado <- 8",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(datos) HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["2"],
          visual: "list-traverse",
          teaches: ["busqueda-sin-corte", "busqueda-lineal", "valor-ausente"]
        },
        {
          title: "Qué pasa si se repite",
          text: "Si el valor aparece dos veces, una búsqueda sin corte guarda la última posición encontrada porque sigue revisando hasta el final. Para la primera posición conviene cortar al encontrar.",
          visual: "list-traverse",
          teaches: ["busqueda-sin-corte"]
        },
        {
          title: "Ejemplo",
          text: "Si el valor aparece dos veces, la búsqueda sin corte guarda la última posición encontrada. El diagrama muestra la visita a todas las posiciones, aunque esta lista sea distinta.",
          code: [
            "INICIO",
            "  datos <- [6, 2, 8, 2]",
            "  buscado <- 2",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(datos) HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["4"],
          visual: "list-traverse",
          teaches: ["leer-busqueda-lineal", "busqueda-sin-corte"]
        }
      ],
      soundscape: "memory",
      difficulty: 122,
      exercises: [
        {
          kind: "mc",
          id: "algo-lineal-2-e1",
          prompt: "¿Qué hace una búsqueda sin corte cuando encuentra el valor en la posición 2?",
          options: ["Se saltea todas las posiciones pares", "Sigue revisando las posiciones que quedan", "Se detiene al instante en la posición 2", "Vuelve a empezar desde la posición 1"],
          correctIndex: 1,
          explanation:
            "Sin corte, el bucle no se detiene al encontrar y continúa con las posiciones siguientes. El error típico es creer que cualquier búsqueda termina apenas hay una coincidencia.",
          concept: "busqueda-sin-corte",
          requires: ["busqueda-lineal", "recorrido-lista"]
        },
        {
          kind: "predict_output",
          id: "algo-lineal-2-e2",
          prompt: "¿Qué posición guarda una búsqueda sin corte para el valor 5?",
          code: [
            "INICIO",
            "  datos <- [5, 9, 5, 1]",
            "  buscado <- 5",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(datos) HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation:
            "El 5 aparece en las posiciones 1 y 3, y sin corte la última coincidencia reemplaza a la anterior. El error típico es responder 1 por creer que se detuvo en la primera.",
          concept: "busqueda-sin-corte",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "mientras-bucle",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "busqueda-lineal",
            "recorrido-lista"
          ]
        },
        {
          kind: "mc",
          id: "algo-lineal-2-e3",
          prompt: "Si el valor buscado no está en la lista, ¿qué devuelve una búsqueda sin corte bien hecha?",
          options: ["La última posición de la lista", "El valor buscado otra vez al final", "La posición 0, que avisa que no está", "La posición 1 por defecto del inicio"],
          correctIndex: 2,
          explanation:
            "Como ninguna posición coincide, pos nunca cambia y termina en 0, que no es una posición real. El error típico es devolver la última posición o el largo de la lista.",
          concept: "valor-ausente",
          requires: ["busqueda-sin-corte", "busqueda-lineal", "posicion-lista"]
        }
      ]
    },
    {
      id: "algo-lineal-3",
      title: "Escribir búsqueda con corte",
      summary:
        "Para escribir una búsqueda con corte se repite solo mientras no se encontró el valor, así se dejan de revisar las posiciones que sobran.",
      cards: [
        {
          title: "Cortar al encontrar",
          text: "Una búsqueda con corte deja de revisar apenas encuentra el valor. Así ahorra comparaciones y devuelve la primera posición si hay repetidos.",
          visual: "linear-search",
          teaches: ["busqueda-con-corte", "busqueda-lineal"]
        },
        {
          title: "Cómo se corta",
          text: "Para cortar sin salir del bucle, la condición pide que el contador no pase el largo y que todavía no se haya encontrado el valor. Cuando se encuentra, el bucle se detiene.",
          visual: "linear-search",
          teaches: ["busqueda-con-corte", "mientras-bucle", "operadores-logicos"]
        },
        {
          title: "Ejemplo",
          text: "La búsqueda con corte se detiene apenas encuentra el 16. Mirá cómo la condición del bucle frena las vueltas.",
          code: [
            "INICIO",
            "  datos <- [15, 4, 23, 16, 8]",
            "  buscado <- 16",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(datos) Y pos == 0 HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          output: ["4"],
          visual: "linear-search",
          teaches: ["busqueda-con-corte", "mientras-bucle"]
        }
      ],
      soundscape: "terminal",
      difficulty: 123,
      exercises: [
        {
          kind: "mc",
          id: "algo-lineal-3-e1",
          prompt: "¿Cuándo termina una búsqueda con corte?",
          options: ["Siempre recorre la lista completa hasta el final", "Cuando el valor aparece dos veces en la lista", "Después de mirar solo la primera posición", "Cuando encuentra el valor o revisa toda la lista"],
          correctIndex: 3,
          explanation:
            "La búsqueda con corte termina por dos motivos: encontró el valor o se acabaron las posiciones. El error típico es pensar que siempre revisa toda la lista o que termina en la primera posición.",
          concept: "busqueda-con-corte",
          requires: ["busqueda-lineal", "recorrido-lista"]
        },
        {
          kind: "fill_blank",
          id: "algo-lineal-3-e2",
          prompt: "Completá la condición que corta la búsqueda al encontrar el valor:",
          codeTemplate: [
            "INICIO",
            "  datos <- [6, 10, 4]",
            "  buscado <- 10",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(datos) Y ___ HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          blanks: [{ options: ["i == 0", "pos == 0", "pos == 1"], correctIndex: 1 }],
          explanation:
            "Mientras la posición siga en 0 todavía no se encontró el valor y conviene seguir. El error típico es pedir pos == 1 y cortar solo cuando el valor está en la primera posición, o i == 0 y no entrar nunca.",
          concept: "busqueda-con-corte",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "busqueda-lineal"
          ]
        },
        {
          kind: "predict_output",
          id: "algo-lineal-3-e3",
          prompt: "¿Qué posición guarda la búsqueda con corte para la letra a?",
          code: [
            "INICIO",
            "  letras <- [\"a\", \"b\", \"a\", \"c\"]",
            "  buscado <- \"a\"",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(letras) Y pos == 0 HACER",
            "    SI letras[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation:
            "La búsqueda con corte para en cuanto encuentra la letra a en la posición 1. El error típico es responder 3 por aplicar el comportamiento de la búsqueda sin corte.",
          concept: "busqueda-con-corte",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "busqueda-lineal",
            "comparacion-textos"
          ]
        }
      ]
    },
    {
      id: "algo-lineal-4",
      title: "Buscar en tu día",
      summary:
        "Una agenda o una lista de precios se puede buscar uno por uno, esté mezclada o no, y el cero avisa cuando falta.",
      cards: [
        {
          title: "Buscar en una agenda",
          text: "Si tenés una lista de nombres, la búsqueda lineal compara cada nombre con el buscado hasta encontrarlo o llegar al final. Sirve aunque los valores estén mezclados.",
          visual: "linear-search",
          teaches: ["uso-busqueda-lineal", "busqueda-lineal"]
        },
        {
          title: "Valor ausente",
          text: "Si el nombre no está, la posición queda en 0. Ese cero significa que no se encontró y no es una posición real de la lista.",
          visual: "linear-search",
          teaches: ["valor-ausente", "busqueda-lineal"]
        },
        {
          title: "Ejemplo",
          text: "El programa recorre los nombres y guarda la posición de Leo. Mirá qué número aparece al final.",
          code: [
            "INICIO",
            "  nombres <- [\"Ana\", \"Leo\", \"Sol\"]",
            "  buscado <- \"Leo\"",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(nombres) HACER",
            "    SI nombres[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR \"Posición: \", pos",
            "FIN"
          ],
          output: ["Posición: 2"],
          visual: "linear-search",
          teaches: ["uso-busqueda-lineal", "busqueda-con-corte"]
        }
      ],
      soundscape: "network",
      difficulty: 124,
      exercises: [
        {
          kind: "mc",
          id: "algo-lineal-4-e1",
          prompt: "Buscás To en [Sol, Leo, Ana] con búsqueda lineal. ¿Qué resultado corresponde?",
          options: ["La posición 0 porque no aparece", "La posición 3 porque revisó todos los nombres", "La posición 1 porque el primer nombre es parecido", "La posición 2 porque comparó dos nombres"],
          correctIndex: 0,
          explanation:
            "To no está en la lista, así que la búsqueda devuelve 0 como aviso de ausencia. El error típico es devolver la última posición revisada o confiar en el parecido del nombre.",
          concept: "uso-busqueda-lineal",
          requires: ["valor-ausente", "busqueda-lineal", "listas"]
        },
        {
          kind: "predict_output",
          id: "algo-lineal-4-e2",
          prompt: "¿Qué posición devuelve la búsqueda cuando 25 no está en la lista?",
          code: [
            "INICIO",
            "  lista <- [10, 20, 30]",
            "  buscado <- 25",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "    SI lista[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation:
            "Ningún valor coincide con 25, así que pos nunca cambia y queda en 0. El error típico es responder 3 por ser el largo de la lista o mirar la última posición.",
          concept: "uso-busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-lineal",
            "valor-ausente"
          ]
        },
        {
          kind: "fill_blank",
          id: "algo-lineal-4-e3",
          prompt: "Completá la comparación para encontrar el precio 250:",
          codeTemplate: [
            "INICIO",
            "  precios <- [100, 250, 80]",
            "  buscado <- 250",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(precios) HACER",
            "    SI precios[i] ___ buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pos",
            "FIN"
          ],
          blanks: [{ options: ["!=", ">", "=="], correctIndex: 2 }],
          explanation:
            "La búsqueda necesita == para guardar solo la posición donde el precio coincide con 250. El error típico es usar != y quedarse con otra posición o > y no encontrar el valor.",
          concept: "uso-busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-lineal"
          ]
        }
      ]
    },
    {
      id: "algo-lineal-5",
      title: "Búsquedas juntas",
      summary:
        "Repaso de búsqueda lineal: corte contra sin corte, primera o última coincidencia y el caso de la lista vacía.",
      cards: [
        {
          title: "Sin corte y con corte",
          text: "Las dos búsquedas comparan posición por posición. La de corte se detiene al encontrar; la sin corte sigue hasta el final y, si hay repetidos, guarda el último.",
          visual: "linear-search",
          teaches: ["repaso-busqueda-lineal", "busqueda-con-corte", "busqueda-sin-corte"]
        },
        {
          title: "Lista vacía",
          text: "En una lista vacía, LONGITUD da 0 y la búsqueda no entra al bucle: la posición queda en 0. Es un caso borde que conviene probar.",
          visual: "linear-search",
          teaches: ["repaso-busqueda-lineal", "caso-borde", "valor-ausente"]
        },
        {
          title: "Ejemplo",
          text: "La búsqueda sin corte revisa todas las posiciones y guarda la del 8. Mirá qué posición informa al final.",
          code: [
            "INICIO",
            "  datos <- [5, 8, 3]",
            "  buscado <- 8",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(datos) HACER",
            "    SI datos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR \"Está en la posición \", pos",
            "FIN"
          ],
          output: ["Está en la posición 2"],
          visual: "linear-search",
          teaches: ["repaso-busqueda-lineal", "busqueda-sin-corte"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 125,
      exercises: [
        {
          kind: "mc",
          id: "algo-lineal-5-e1",
          prompt:
            "Comparás dos búsquedas sobre la misma lista con un valor repetido. ¿Qué diferencia aparece?",
          options: ["Las dos se detienen en la primera posición sin repetir", "La de corte devuelve la primera posición y la sin corte la última", "Las dos devuelven siempre la posición 0 del inicio", "La de corte devuelve la última y la sin corte la primera"],
          correctIndex: 1,
          explanation:
            "La búsqueda con corte para en la primera coincidencia y la sin corte sigue hasta guardar la última. El error típico es invertir cuál devuelve cada posición.",
          concept: "repaso-busqueda-lineal",
          requires: ["busqueda-con-corte", "busqueda-sin-corte"]
        },
        {
          kind: "predict_output",
          id: "algo-lineal-5-e2",
          prompt: "¿Qué posición devuelve la búsqueda cuando 5 no está entre los códigos?",
          code: [
            "INICIO",
            "  codigos <- [7, 3, 9, 4]",
            "  buscado <- 5",
            "  pos <- 0",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(codigos) Y pos == 0 HACER",
            "    SI codigos[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR pos",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation:
            "La búsqueda con corte revisa todos los códigos sin coincidir, así que pos termina en 0. El error típico es responder 4 por el largo o por la última posición revisada.",
          concept: "repaso-busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "mientras-bucle",
            "operadores-logicos",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas",
            "escribir-salida",
            "busqueda-con-corte",
            "valor-ausente"
          ]
        },
        {
          kind: "order_steps",
          id: "algo-lineal-5-e3",
          prompt: "Ordená el algoritmo que recorre 4, 2 y 9 y muestra la posición del 9:",
          steps: [
            "INICIO",
            "numeros <- [4, 2, 9]",
            "PARA i <- 1 HASTA LONGITUD(numeros) HACER",
            "SI numeros[i] == 9 ENTONCES",
            "ESCRIBIR i",
            "FIN SI",
            "FIN PARA",
            "FIN"
          ],
          explanation:
            "El PARA recorre las posiciones y el SI muestra la posición cuando el valor coincide con 9. El error típico es mostrar antes de comparar o cerrar el SI antes de la salida.",
          concept: "repaso-busqueda-lineal",
          requires: [
            "estructura-algoritmo",
            "variables",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "para-bucle",
            "condicion-si",
            "comparaciones",
            "escribir-salida",
            "busqueda-lineal",
            "recorrido-lista"
          ]
        },
        {
          kind: "write_code",
          id: "algo-lineal-5-e4",
          prompt: "Leé un nombre y mostrá en qué posición de la lista está. Si no está, mostrá 0.",
          starter: [
            "INICIO",
            "  fila <- [\"Ana\", \"Leo\", \"Eva\", \"Tomi\"]",
            "FIN"
          ],
          tests: [
            { inputs: ["Eva"], output: ["3"] },
            { inputs: ["Ana"], output: ["1"] },
            { inputs: ["Luz"], output: ["0"] }
          ],
          solution: [
            "INICIO",
            "  fila <- [\"Ana\", \"Leo\", \"Eva\", \"Tomi\"]",
            "  LEER buscado",
            "  pos <- 0",
            "  PARA i <- 1 HASTA LONGITUD(fila) HACER",
            "    SI fila[i] == buscado ENTONCES",
            "      pos <- i",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR pos",
            "FIN"
          ],
          explanation: "pos arranca en 0 y solo cambia si aparece el nombre. El error típico es mostrar 0 adentro del bucle cada vez que uno no coincide.",
          concept: "busqueda-lineal",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "listas", "posicion-lista", "longitud-lista", "comparaciones"]
        }
      ]
    }
  ]
};
