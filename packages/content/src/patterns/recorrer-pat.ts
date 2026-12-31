import type { Topic } from "@learn/shared";

/** Árboles, recorridos y cadenas */
export const patRecorrer: Topic = {
  id: "pat-recorrer",
  title: "Árboles, recorridos y cadenas",
  description: "Tratar igual a uno y a muchos, y pasarse el trabajo.",
  lessons: [
    {
      id: "pat-recorrer-1",
      title: "Uno o muchos, da igual",
      summary: "Un compuesto trata igual a una cosa y a un grupo de cosas.",
      cards: [
        {
          title: "Cajas dentro de cajas",
          text: "Le preguntás el precio a un libro y contesta. Le preguntás a una caja y contesta la suma de lo de adentro. En inglés, Composite.",
          visual: "composite-tree",
          teaches: ["compuesto"]
        },
        {
          title: "En código",
          text: "Caja y Libro tienen precio(). Caja recorre lo suyo sin mirar si es un libro o es otra caja.",
          code: [
            "CLASE Libro",
            "  ACCION precio()",
            "    RETORNAR 20",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Caja",
            "  cosas",
            "  CONSTRUIR(c)",
            "    cosas <- c",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    t <- 0",
            "    PARA i <- 1 HASTA LONGITUD(cosas) HACER",
            "      t <- t + cosas[i].precio()",
            "    FIN PARA",
            "    RETORNAR t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  chica <- NUEVO Caja([NUEVO Libro()])",
            "  g <- NUEVO Caja([NUEVO Libro(), chica])",
            "  ESCRIBIR g.precio()",
            "FIN"
          ],
          output: ["40"],
          teaches: ["compuesto"]
        },
        {
          title: "Dónde aparece",
          text: "Carpetas y archivos, menús con submenús, equipos dentro de áreas. Donde hay grupos dentro de grupos, puede servir un compuesto.",
          teaches: ["compuesto"]
        }
      ],
      soundscape: "network",
      difficulty: 391,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-recorrer-1-e1",
          prompt: "Una carpeta tiene un archivo de 5 y otra carpeta con dos de 5. ¿Qué muestra?",
          code: [
            "CLASE Archivo",
            "  ACCION peso()",
            "    RETORNAR 5",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Carpeta",
            "  h",
            "  CONSTRUIR(x)",
            "    h <- x",
            "  FIN CONSTRUIR",
            "  ACCION peso()",
            "    t <- 0",
            "    PARA i <- 1 HASTA LONGITUD(h) HACER",
            "      t <- t + h[i].peso()",
            "    FIN PARA",
            "    RETORNAR t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  b <- NUEVO Carpeta([NUEVO Archivo(), NUEVO Archivo()])",
            "  a <- NUEVO Carpeta([NUEVO Archivo(), b])",
            "  ESCRIBIR a.peso()",
            "FIN"
          ],
          acceptedOutputs: ["15"],
          explanation: "5 del archivo suelto y 10 de la otra carpeta. El error típico es contar la carpeta de adentro como un solo archivo.",
          concept: "compuesto",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-recorrer-1-e2",
          prompt: "Una caja suma el precio de lo que tiene adentro: libros u otras cajas. ¿Qué tienen que compartir la caja y el libro?",
          options: [
            "La acción que se les pide",
            "El mismo precio",
            "La cantidad de cosas adentro",
            "La misma clase"
          ],
          correctIndex: 0,
          explanation: "Quien pregunta no distingue uno de otro. El error típico es preguntar \"¿sos una caja?\" en cada vuelta.",
          concept: "compuesto",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-recorrer-1-e3",
          prompt: "Completá para que un área sume a todos los que tiene adentro:",
          codeTemplate: [
            "CLASE Persona",
            "  ACCION cuantos()",
            "    RETORNAR 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Area",
            "  g",
            "  CONSTRUIR(x)",
            "    g <- x",
            "  FIN CONSTRUIR",
            "  ACCION cuantos()",
            "    t <- 0",
            "    PARA i <- 1 HASTA LONGITUD(g) HACER",
            "      t <- t + ___",
            "    FIN PARA",
            "    RETORNAR t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  v <- NUEVO Area([NUEVO Persona(), NUEVO Persona()])",
            "  e <- NUEVO Area([v, NUEVO Persona()])",
            "  ESCRIBIR e.cuantos()",
            "FIN"
          ],
          blanks: [
            {
              options: ["g[i].cuantos()", "1", "LONGITUD(g)"],
              correctIndex: 0
            }
          ],
          explanation: "A cada uno se le pregunta, sea persona o área. El error típico es sumar 1 por cada elemento y contar un área entera como una persona.",
          concept: "compuesto",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "pat-recorrer-2",
      title: "De a uno",
      summary: "Un recorredor entrega los elementos de a uno, sin mostrar cómo están guardados.",
      cards: [
        {
          title: "El siguiente, por favor",
          text: "Pedís \"el siguiente\" y no te importa si están en una lista, en un árbol o en otra máquina. En inglés, Iterator.",
          visual: "iterator-walk",
          teaches: ["iterador"]
        },
        {
          title: "Dos preguntas",
          text: "¿Hay más? Dame el siguiente. Con eso alcanza para recorrer cualquier cosa.",
          code: [
            "CLASE Recorredor",
            "  cosas",
            "  lugar <- 0",
            "  CONSTRUIR(c)",
            "    cosas <- c",
            "  FIN CONSTRUIR",
            "  ACCION hayMas()",
            "    RETORNAR lugar < LONGITUD(cosas)",
            "  FIN ACCION",
            "  ACCION siguiente()",
            "    lugar <- lugar + 1",
            "    RETORNAR cosas[lugar]",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO Recorredor([\"A\", \"B\"])",
            "  MIENTRAS r.hayMas() HACER",
            "    ESCRIBIR r.siguiente()",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["A", "B"],
          teaches: ["iterador"]
        },
        {
          title: "Muchos lenguajes ya lo traen",
          text: "Cuando un lenguaje dice \"para cada elemento de...\", por dentro suele usar un recorredor. Entender la idea te ayuda a leer los errores.",
          teaches: ["iterador"]
        }
      ],
      soundscape: "machine",
      difficulty: 392,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-recorrer-2-e1",
          prompt: "Se piden dos y se pregunta si hay más. ¿Qué muestra?",
          code: [
            "CLASE Recorredor",
            "  c",
            "  n <- 0",
            "  CONSTRUIR(x)",
            "    c <- x",
            "  FIN CONSTRUIR",
            "  ACCION hayMas()",
            "    RETORNAR n < LONGITUD(c)",
            "  FIN ACCION",
            "  ACCION siguiente()",
            "    n <- n + 1",
            "    RETORNAR c[n]",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO Recorredor([4, 8, 6])",
            "  a <- r.siguiente()",
            "  b <- r.siguiente()",
            "  ESCRIBIR b, \" \", r.hayMas()",
            "FIN"
          ],
          acceptedOutputs: ["8 verdadero"],
          explanation: "Va por el segundo y falta el 6. El error típico es creer que siguiente() vuelve a empezar cada vez.",
          concept: "iterador",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-recorrer-2-e2",
          prompt: "La colección pasa de lista a árbol. ¿Qué cambia para quien la recorre con un recorredor?",
          options: [
            "Tiene que usar posiciones",
            "Nada: sigue pidiendo el siguiente",
            "Tiene que conocer las ramas",
            "No la puede recorrer más"
          ],
          correctIndex: 1,
          explanation: "El recorredor esconde cómo está guardada. El error típico es usar posiciones directamente y tener que reescribir el recorrido.",
          concept: "iterador",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-recorrer-2-e3",
          prompt: "Dos personas recorren la misma lista a su ritmo. ¿Qué hace falta?",
          options: [
            "Una copia de la lista para cada una",
            "Que lo hagan por turnos",
            "Una lista el doble de larga",
            "Un recorredor para cada una"
          ],
          correctIndex: 3,
          explanation: "Cada recorredor recuerda por dónde va. El error típico es guardar el lugar en la lista, y que se pisen.",
          concept: "iterador",
          requires: []
        }
      ]
    },
    {
      id: "pat-recorrer-3",
      title: "La receta fija",
      summary: "Una plantilla deja escrito el orden y permite cambiar algunos pasos.",
      cards: [
        {
          title: "Té y café",
          text: "Hervir, preparar, servir. El orden es el mismo; solo cambia el paso del medio. En inglés, Template Method.",
          visual: "template-steps",
          teaches: ["plantilla"]
        },
        {
          title: "La madre pone el orden",
          text: "hacer() está en la madre y llama a ESTE.preparar(). Cada hija completa ese paso.",
          code: [
            "CLASE Bebida",
            "  ACCION preparar()",
            "    RETORNAR \"nada\"",
            "  FIN ACCION",
            "  ACCION hacer()",
            "    RETORNAR \"hervir, \" + ESTE.preparar() + \", servir\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Te HEREDA Bebida",
            "  ACCION preparar()",
            "    RETORNAR \"saquito\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  t <- NUEVO Te()",
            "  ESCRIBIR t.hacer()",
            "FIN"
          ],
          output: ["hervir, saquito, servir"],
          teaches: ["plantilla"]
        },
        {
          title: "¿O una estrategia?",
          text: "La plantilla usa herencia: la variante se elige al crear el objeto. Si querés cambiar el paso después, pasale una pieza: es una estrategia.",
          teaches: ["plantilla"]
        }
      ],
      soundscape: "engine",
      difficulty: 393,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-recorrer-3-e1",
          prompt: "La hija completa un solo paso. ¿Qué muestra?",
          code: [
            "CLASE Informe",
            "  ACCION cuerpo()",
            "    RETORNAR \"vacío\"",
            "  FIN ACCION",
            "  ACCION armar()",
            "    RETORNAR \"título / \" + ESTE.cuerpo() + \" / firma\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Ventas HEREDA Informe",
            "  ACCION cuerpo()",
            "    RETORNAR \"120 ventas\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  v <- NUEVO Ventas()",
            "  ESCRIBIR v.armar()",
            "FIN"
          ],
          acceptedOutputs: ["título / 120 ventas / firma"],
          explanation: "armar() está en la madre, pero usa el cuerpo de la hija. El error típico es responder con \"vacío\", el paso original.",
          concept: "plantilla",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-recorrer-3-e2",
          prompt: "Completá para que la madre use el paso de cada hija:",
          codeTemplate: [
            "CLASE Juego",
            "  ACCION turno()",
            "    RETORNAR \"esperar\"",
            "  FIN ACCION",
            "  ACCION ronda()",
            "    RETORNAR \"empieza, \" + ___",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cartas HEREDA Juego",
            "  ACCION turno()",
            "    RETORNAR \"tirar carta\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Cartas()",
            "  ESCRIBIR c.ronda()",
            "FIN"
          ],
          blanks: [
            {
              options: ["\"esperar\"", "\"turno\"", "ESTE.turno()"],
              correctIndex: 2
            }
          ],
          explanation: "ESTE es el objeto real, que tiene su propio turno. El error típico es escribir el texto fijo y que ninguna hija pueda cambiarlo.",
          concept: "plantilla",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "pat-recorrer-3-e3",
          prompt: "¿Qué decide la hija en una plantilla?",
          options: [
            "Cómo se hace un paso",
            "El orden de los pasos",
            "Cuántos pasos hay",
            "Qué hacen las otras hijas"
          ],
          correctIndex: 0,
          explanation: "El orden queda en la madre. El error típico es que la hija reescriba la receta entera y se pierda lo común.",
          concept: "plantilla",
          requires: []
        }
      ]
    },
    {
      id: "pat-recorrer-4",
      title: "Pasar la pelota",
      summary: "En una cadena, cada uno resuelve o se lo pasa al siguiente.",
      cards: [
        {
          title: "Un reclamo que sube",
          text: "La cajera resuelve hasta 100. Si es más, pasa a la encargada. Si es más, a la dueña. En inglés, Chain of Responsibility.",
          visual: "chain-pass",
          teaches: ["cadena"]
        },
        {
          title: "Cada eslabón sabe poco",
          text: "Conoce su límite y quién sigue. Quien hace el reclamo habla solo con el primero.",
          code: [
            "CLASE Persona",
            "  nombre",
            "  tope",
            "  sigue",
            "  CONSTRUIR(n, t, s)",
            "    nombre <- n",
            "    tope <- t",
            "    sigue <- s",
            "  FIN CONSTRUIR",
            "  ACCION resolver(m)",
            "    SI m <= tope ENTONCES",
            "      RETORNAR nombre",
            "    FIN SI",
            "    RETORNAR sigue.resolver(m)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  d <- NUEVO Persona(\"dueña\", 9999, \"nadie\")",
            "  c <- NUEVO Persona(\"cajera\", 100, d)",
            "  ESCRIBIR c.resolver(80)",
            "  ESCRIBIR c.resolver(900)",
            "FIN"
          ],
          output: ["cajera", "dueña"],
          teaches: ["cadena"]
        },
        {
          title: "¿Y si nadie puede?",
          text: "Hay que decidir qué pasa al final: un último eslabón que siempre responde, aunque sea \"no se puede\". En otra versión, cada eslabón controla algo y puede cortar el paso.",
          teaches: ["cadena"]
        }
      ],
      soundscape: "terminal",
      difficulty: 394,
      exercises: [
        {
          kind: "mc",
          id: "pat-recorrer-4-e1",
          prompt: "Un reclamo de 300. Cajera: hasta 100. Encargada: hasta 500. Dueña: sin tope. ¿Quién resuelve?",
          options: ["La cajera", "La dueña", "La encargada", "Las tres"],
          correctIndex: 2,
          explanation: "Es la primera de la cadena que puede. El error típico es subirlo hasta la dueña porque ella también podría.",
          concept: "cadena",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-recorrer-4-e2",
          prompt: "¿Qué pasa si ningún eslabón puede y no hay un final previsto?",
          options: [
            "Lo resuelve el primero",
            "Vuelve a empezar solo",
            "Se reparte entre todos",
            "El pedido queda sin respuesta"
          ],
          correctIndex: 3,
          explanation: "Nadie dijo ni sí ni no. El error típico es olvidar el último eslabón, que siempre contesta.",
          concept: "cadena",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-recorrer-4-e3",
          prompt: "Cada filtro deja pasar o corta. ¿Dónde se corta?",
          code: [
            "INICIO",
            "  filtros <- [\"tiene clave\", \"es mayor\", \"pagó\"]",
            "  cumple <- [verdadero, falso, verdadero]",
            "  corte <- \"ninguno\"",
            "  i <- 1",
            "  MIENTRAS i <= 3 Y corte == \"ninguno\" HACER",
            "    SI cumple[i] == falso ENTONCES",
            "      corte <- filtros[i]",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR corte",
            "FIN"
          ],
          acceptedOutputs: ["es mayor"],
          explanation: "El segundo no se cumple y ahí termina. El error típico es seguir revisando los que vienen después.",
          concept: "cadena",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "mientras-bucle",
            "operadores-logicos",
            "listas",
            "posicion-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "pat-recorrer-5",
      title: "Elegir entre los cuatro",
      summary: "Árbol, recorrido, receta o cadena: cada uno con su señal.",
      cards: [
        {
          title: "Sus señales",
          text: "\"Grupos dentro de grupos\": compuesto. \"Recorrer sin saber cómo está guardado\": recorredor.",
          visual: "composite-tree",
          teaches: ["elegir-recorrido"]
        },
        {
          title: "Las otras dos",
          text: "\"Siempre los mismos pasos, cambia uno\": plantilla. \"Que lo resuelva el primero que pueda\": cadena.",
          teaches: ["elegir-recorrido"]
        },
        {
          title: "Se llevan bien",
          text: "Un recorredor puede caminar por un compuesto. Una plantilla puede tener un paso que arranque una cadena. No hay que elegir uno solo.",
          teaches: ["elegir-recorrido"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 395,
      exercises: [
        {
          kind: "mc",
          id: "pat-recorrer-5-e1",
          prompt: "Un menú tiene opciones, y algunas abren otros menús. ¿Qué señala?",
          options: ["Una cadena", "Un compuesto", "Una plantilla", "Un comando"],
          correctIndex: 1,
          explanation: "Son grupos dentro de grupos. El error típico es hacer una clase distinta por cada nivel.",
          concept: "elegir-recorrido",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-recorrer-5-e2",
          prompt: "Todos los informes tienen portada, cuerpo y firma; solo cambia el cuerpo. ¿Qué señala?",
          options: ["Una cadena", "Un recorredor", "Una plantilla", "Un compuesto"],
          correctIndex: 2,
          explanation: "Hay un orden fijo con un paso abierto. El error típico es copiar portada y firma en cada informe.",
          concept: "elegir-recorrido",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-recorrer-5-e3",
          prompt: "Completá el patrón que señala esta frase:",
          codeTemplate: ["\"El pedido lo atiende el primero que pueda\"", "Patrón: ___"],
          blanks: [
            {
              options: ["plantilla", "cadena", "compuesto"],
              correctIndex: 1
            }
          ],
          explanation: "Pasa de uno a otro hasta que alguien responde. El error típico es preguntarles a todos y quedarse con varias respuestas.",
          concept: "elegir-recorrido",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-recorrer-5-e4",
          prompt: "Archivo ya está. Escribí la clase Carpeta: recibe una lista de cosas y su peso() es la suma del peso() de cada una.",
          starter: [
            "CLASE Archivo",
            "  kb",
            "  CONSTRUIR(k)",
            "    kb <- k",
            "  FIN CONSTRUIR",
            "  ACCION peso()",
            "    RETORNAR kb",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER k",
            "  a <- NUEVO Archivo(k)",
            "  c <- NUEVO Carpeta([NUEVO Carpeta([a, a]), a])",
            "  ESCRIBIR c.peso()",
            "FIN"
          ],
          mustUse: ["CONSTRUIR"],
          tests: [
            { inputs: ["3"], output: ["9"] },
            { inputs: ["10"], output: ["30"] }
          ],
          solution: [
            "CLASE Archivo",
            "  kb",
            "  CONSTRUIR(k)",
            "    kb <- k",
            "  FIN CONSTRUIR",
            "  ACCION peso()",
            "    RETORNAR kb",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Carpeta",
            "  cosas",
            "  CONSTRUIR(c)",
            "    cosas <- c",
            "  FIN CONSTRUIR",
            "  ACCION peso()",
            "    t <- 0",
            "    PARA i <- 1 HASTA LONGITUD(cosas) HACER",
            "      t <- t + cosas[i].peso()",
            "    FIN PARA",
            "    RETORNAR t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER k",
            "  a <- NUEVO Archivo(k)",
            "  c <- NUEVO Carpeta([NUEVO Carpeta([a, a]), a])",
            "  ESCRIBIR c.peso()",
            "FIN"
          ],
          explanation: "Una carpeta trata igual a un archivo y a otra carpeta. El error típico es contar cosas en vez de sumar sus pesos.",
          concept: "compuesto",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "retornar", "listas", "posicion-lista", "longitud-lista", "expresiones-aritmeticas", "objeto", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
