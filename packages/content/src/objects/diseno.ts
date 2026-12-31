import type { Topic } from "@learn/shared";

/** Diseñar con objetos */
export const diseno: Topic = {
  id: "obj-diseno",
  title: "Diseñar con objetos",
  description: "Repartir bien el trabajo entre clases.",
  lessons: [
    {
      id: "obj-diseno-1",
      title: "Una sola tarea",
      summary: "Cada clase debería tener un solo motivo para cambiar.",
      cards: [
        {
          title: "La clase que hace todo",
          text: "Tienda cobra, imprime y guarda. Si cambia la impresora, hay que tocar la misma clase que maneja la plata.",
          visual: "responsibility-split",
          teaches: ["una-responsabilidad"]
        },
        {
          title: "Repartir",
          text: "Caja cobra y Ticket arma el texto. Cada una se entiende sola y se prueba sola.",
          code: [
            "CLASE Caja",
            "  total <- 0",
            "  ACCION cobrar(monto)",
            "    total <- total + monto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Ticket",
            "  ACCION texto(monto)",
            "    RETORNAR \"Total: \" + monto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  caja <- NUEVO Caja()",
            "  caja.cobrar(60)",
            "  caja.cobrar(40)",
            "  ESCRIBIR NUEVO Ticket().texto(caja.total)",
            "FIN"
          ],
          output: ["Total: 100"],
          teaches: ["una-responsabilidad"]
        },
        {
          title: "Cómo darse cuenta",
          text: "Contá qué hace la clase en una frase. Si necesitás decir \"y además\", quizás son dos clases.",
          visual: "responsibility-split",
          teaches: ["una-responsabilidad"]
        }
      ],
      soundscape: "memory",
      difficulty: 296,
      exercises: [
        {
          kind: "mc",
          id: "obj-diseno-1-e1",
          prompt: "\"Esta clase guarda los turnos y además manda los mails y además hace el resumen.\" ¿Qué te dice?",
          options: [
            "Que es una clase muy completa",
            "Que le falta heredar de otra",
            "Que quizás son tres clases",
            "Que hay que ponerle otro nombre"
          ],
          correctIndex: 2,
          explanation: "Cada \"además\" es otro motivo para cambiar. El error típico es ver una clase enorme como algo bueno porque hace mucho.",
          concept: "una-responsabilidad",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-diseno-1-e2",
          prompt: "¿Es buena idea partir Caja en una clase para sumar y otra para restar?",
          options: [
            "No: las dos cosas son parte de manejar la plata",
            "Sí: cuantas más clases, mejor",
            "Sí: una clase solo puede tener una acción",
            "No: una clase nunca se debe partir"
          ],
          correctIndex: 0,
          explanation: "Una tarea puede tener varias acciones. El error típico es llevar la idea al extremo y partir de más.",
          concept: "una-responsabilidad",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-diseno-1-e3",
          prompt: "Una clase calcula y otra arma el texto. ¿Qué muestra?",
          code: [
            "CLASE Notas",
            "  suma <- 0",
            "  cuantas <- 0",
            "  ACCION agregar(nota)",
            "    suma <- suma + nota",
            "    cuantas <- cuantas + 1",
            "  FIN ACCION",
            "  ACCION promedio()",
            "    RETORNAR suma / cuantas",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Boletin",
            "  ACCION linea(materia, valor)",
            "    RETORNAR materia + \": \" + valor",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  mate <- NUEVO Notas()",
            "  mate.agregar(6)",
            "  mate.agregar(10)",
            "  ESCRIBIR NUEVO Boletin().linea(\"Matemática\", mate.promedio())",
            "FIN"
          ],
          acceptedOutputs: ["Matemática: 8"],
          explanation: "El promedio de 6 y 10 es 8, y Boletin solo lo presenta. El error típico es mostrar la suma, 16.",
          concept: "una-responsabilidad",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-diseno-2",
      title: "Depender de poco",
      summary: "Cuanto menos sabe una clase de las otras, más fácil es cambiarla.",
      cards: [
        {
          title: "Hilos que tiran",
          text: "Si una clase usa diez clases más, un cambio en cualquiera la puede romper. A esa dependencia se la llama acoplamiento.",
          visual: "parts-to-system",
          teaches: ["acoplamiento"]
        },
        {
          title: "Pedir en vez de buscar",
          text: "cliente.ciudad() es mejor que cliente.casa.direccion.ciudad. El programa no necesita saber cómo está armado el cliente por dentro.",
          code: [
            "CLASE Direccion",
            "  ciudad <- \"Rosario\"",
            "FIN CLASE",
            "CLASE Cliente",
            "  PRIVADO direccion <- NUEVO Direccion()",
            "  ACCION ciudad()",
            "    RETORNAR direccion.ciudad",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  paula <- NUEVO Cliente()",
            "  ESCRIBIR paula.ciudad()",
            "FIN"
          ],
          output: ["Rosario"],
          teaches: ["acoplamiento"]
        },
        {
          title: "Algo de conexión hay siempre",
          text: "Los objetos colaboran, así que no se trata de aislarlos. Se trata de que cada uno sepa lo mínimo del otro.",
          visual: "has-a",
          teaches: ["acoplamiento"]
        }
      ],
      soundscape: "network",
      difficulty: 297,
      exercises: [
        {
          kind: "mc",
          id: "obj-diseno-2-e1",
          prompt: "¿Cuál de estas líneas depende menos de cómo está armado el pedido?",
          options: [
            "pedido.items[1].producto.precio",
            "pedido.total()",
            "pedido.items[1].cantidad * 2",
            "pedido.cliente.casa.zona.costo"
          ],
          correctIndex: 1,
          explanation: "Solo pregunta el total y el pedido resuelve. El error típico es recorrer las piezas de otro desde afuera.",
          concept: "acoplamiento",
          requires: ["mensaje", "posicion-lista", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "obj-diseno-2-e2",
          prompt: "Cambiaste una clase y se rompieron seis que no tenían nada que ver. ¿Qué indica?",
          options: [
            "Que faltaban más clases",
            "Que las seis estaban mal escritas",
            "Que no se pueden cambiar clases",
            "Que estaban demasiado acopladas"
          ],
          correctIndex: 3,
          explanation: "Sabían demasiado de la que cambió. El error típico es arreglar las seis y no mirar por qué dependían.",
          concept: "acoplamiento",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-diseno-2-e3",
          prompt: "Queremos no depender de la estructura interna. Completá:",
          codeTemplate: [
            "CLASE Motor",
            "  temperatura <- 90",
            "FIN CLASE",
            "CLASE Moto",
            "  PRIVADO motor <- NUEVO Motor()",
            "  ACCION calor()",
            "    RETORNAR motor.temperatura",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  roja <- NUEVO Moto()",
            "  ESCRIBIR \"Grados: \", ___",
            "FIN"
          ],
          blanks: [
            {
              options: ["roja.calor()", "roja.motor.temperatura", "motor.temperatura"],
              correctIndex: 0
            }
          ],
          explanation: "Le preguntás a la moto, que sabe a quién pedirle. El error típico es meterse en su motor, que además es privado.",
          concept: "acoplamiento",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-diseno-3",
      title: "Tener antes que heredar",
      summary: "Ante la duda, armar con piezas suele ser más flexible que heredar.",
      cards: [
        {
          title: "La herencia ata fuerte",
          text: "Una hija queda pegada a su madre: recibe todo, incluso lo que cambie mañana. Una pieza se puede cambiar por otra.",
          visual: "composition-swap",
          teaches: ["preferir-composicion"]
        },
        {
          title: "Demasiadas combinaciones",
          text: "Con herencia: RobotQueRueda, RobotQueCamina, RobotQueRuedaYHabla... Con piezas: un robot, una forma de moverse y una de hablar.",
          code: [
            "CLASE Mudo",
            "  ACCION hablar()",
            "    RETORNAR \"(silencio)\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Charlatan",
            "  ACCION hablar()",
            "    RETORNAR \"bla bla\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Muneco",
            "  voz",
            "  CONSTRUIR(cual)",
            "    voz <- cual",
            "  FIN CONSTRUIR",
            "  ACCION hablar()",
            "    RETORNAR voz.hablar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Muneco(NUEVO Mudo()).hablar()",
            "  ESCRIBIR NUEVO Muneco(NUEVO Charlatan()).hablar()",
            "FIN"
          ],
          output: ["(silencio)", "bla bla"],
          teaches: ["preferir-composicion"]
        },
        {
          title: "La herencia tiene su lugar",
          text: "Si de verdad \"es un\" y cumple todo lo de la madre, heredar está bien. Lo que conviene evitar es usarla por costumbre.",
          visual: "inherit-tree",
          teaches: ["preferir-composicion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 298,
      exercises: [
        {
          kind: "mc",
          id: "obj-diseno-3-e1",
          prompt: "Pizzas con tres masas y cuatro coberturas. ¿Qué diseño evita doce clases?",
          options: [
            "Una pizza que tiene una masa y una cobertura",
            "Una clase madre con doce hijas",
            "Una clase por masa que herede las coberturas",
            "Una pizza con un SI para cada combinación"
          ],
          correctIndex: 0,
          explanation: "Tres piezas de un tipo y cuatro de otro se combinan solas. El error típico es heredar una vez por cada combinación.",
          concept: "preferir-composicion",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "obj-diseno-3-e2",
          prompt: "\"Nunca hay que usar herencia.\" ¿Qué dirías?",
          options: [
            "Que es cierto, siempre conviene componer",
            "Que es al revés: siempre conviene heredar",
            "Que sirve cuando la hija cumple todo lo de la madre",
            "Que las dos hacen exactamente lo mismo"
          ],
          correctIndex: 2,
          explanation: "Preferir una no es prohibir la otra. El error típico es convertir un consejo en una ley.",
          concept: "preferir-composicion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-diseno-3-e3",
          prompt: "La misma clase con dos piezas distintas. ¿Qué total muestra?",
          code: [
            "CLASE Fina",
            "  precio <- 100",
            "FIN CLASE",
            "CLASE Rellena",
            "  precio <- 160",
            "FIN CLASE",
            "CLASE Pizza",
            "  masa",
            "  CONSTRUIR(cual)",
            "    masa <- cual",
            "  FIN CONSTRUIR",
            "  ACCION precio()",
            "    RETORNAR masa.precio",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  chica <- NUEVO Pizza(NUEVO Fina())",
            "  grande <- NUEVO Pizza(NUEVO Rellena())",
            "  ESCRIBIR chica.precio() + grande.precio()",
            "FIN"
          ],
          acceptedOutputs: ["260"],
          explanation: "Cada pizza usa el precio de su masa: 100 y 160. El error típico es pensar que las dos comparten la última pieza.",
          concept: "preferir-composicion",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-diseno-4",
      title: "Diseñar una biblioteca",
      summary: "Diseñar es encontrar las clases, sus tareas y sus relaciones.",
      cards: [
        {
          title: "Leer el pedido",
          text: "\"La biblioteca presta libros a sus socios. Cada libro se presta a un solo socio por vez y hay que devolverlo.\" Subrayá sustantivos y verbos.",
          visual: "problem-breakdown",
          teaches: ["disenar-clases"]
        },
        {
          title: "Repartir las tareas",
          text: "prestado guarda verdadero o falso, así que SI prestado pregunta si es verdadero. El libro cuida que no lo presten dos veces: la biblioteca no necesita controlarlo.",
          code: [
            "CLASE Libro",
            "  PRIVADO prestado <- falso",
            "  ACCION prestar()",
            "    SI prestado ENTONCES",
            "      RETORNAR \"Ya está prestado\"",
            "    FIN SI",
            "    prestado <- verdadero",
            "    RETORNAR \"Que lo disfrutes\"",
            "  FIN ACCION",
            "  ACCION devolver()",
            "    prestado <- falso",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  faro <- NUEVO Libro()",
            "  ESCRIBIR faro.prestar()",
            "  ESCRIBIR faro.prestar()",
            "FIN"
          ],
          output: ["Que lo disfrutes", "Ya está prestado"],
          teaches: ["disenar-clases"]
        },
        {
          title: "Las relaciones",
          text: "La biblioteca tiene libros: composición. Un audiolibro es un libro: quizás herencia. Un socio pide un libro: un mensaje.",
          teaches: ["disenar-clases"]
        }
      ],
      soundscape: "memory",
      difficulty: 299,
      exercises: [
        {
          kind: "mc",
          id: "obj-diseno-4-e1",
          prompt: "¿Quién debería saber si un libro está prestado?",
          options: [
            "Cada socio, por su cuenta",
            "El programa principal, en una lista aparte",
            "Los demás libros de la biblioteca",
            "El libro mismo, como dato suyo"
          ],
          correctIndex: 3,
          explanation: "Es un dato suyo y él puede cuidarlo. El error típico es guardarlo en varios lados y que no coincidan.",
          concept: "disenar-clases",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-diseno-4-e2",
          prompt: "Se presta, se devuelve y se vuelve a prestar. ¿Qué muestra?",
          code: [
            "CLASE Juego",
            "  PRIVADO afuera <- falso",
            "  PRIVADO veces <- 0",
            "  ACCION prestar()",
            "    SI afuera == falso ENTONCES",
            "      afuera <- verdadero",
            "      veces <- veces + 1",
            "    FIN SI",
            "  FIN ACCION",
            "  ACCION devolver()",
            "    afuera <- falso",
            "  FIN ACCION",
            "  ACCION historial()",
            "    RETORNAR veces",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ajedrez <- NUEVO Juego()",
            "  ajedrez.prestar()",
            "  ajedrez.prestar()",
            "  ajedrez.devolver()",
            "  ajedrez.prestar()",
            "  ESCRIBIR ajedrez.historial()",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "El segundo pedido no cuenta porque estaba afuera. El error típico es contar los tres mensajes.",
          concept: "disenar-clases",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar",
            "expresiones-aritmeticas",
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "obj-diseno-4-e3",
          prompt: "El pedido dice: \"un socio puede tener hasta tres libros\". ¿Dónde pondrías esa regla?",
          options: [
            "En cada libro, que cuenta a los demás",
            "En Socio, que sabe cuántos libros tiene",
            "En el programa, antes de cada préstamo",
            "En el nombre de la clase Socio"
          ],
          correctIndex: 1,
          explanation: "La regla va con quien tiene los datos para cumplirla. El error típico es ponerla en el programa y olvidarla en algún lugar.",
          concept: "disenar-clases",
          requires: []
        }
      ]
    },
    {
      id: "obj-diseno-5",
      title: "Repaso del diseño",
      summary: "Las ideas de la sección en una sola mirada.",
      cards: [
        {
          title: "Las piezas",
          text: "Una clase es el molde y cada objeto tiene su estado. El constructor lo hace nacer completo y PRIVADO cuida sus datos.",
          visual: "class-mold",
          teaches: ["repaso-objetos"]
        },
        {
          title: "Las relaciones",
          text: "\"Tiene un\" es composición. \"Es un\" es herencia. Un contrato asegura qué se puede pedir, y el polimorfismo deja que cada uno responda a su manera.",
          visual: "inherit-tree",
          teaches: ["repaso-objetos"]
        },
        {
          title: "Los consejos",
          text: "Una tarea por clase, depender de poco, pedir en vez de tocar, y tener antes que heredar. Son consejos, no leyes.",
          visual: "responsibility-split",
          teaches: ["repaso-objetos"]
        },
        {
          title: "Lo que sigue",
          text: "Estas ideas vuelven en patrones de diseño y en arquitecturas, donde se combinan para armar sistemas grandes.",
          teaches: ["repaso-objetos"]
        }
      ],
      soundscape: "orbit",
      difficulty: 300,
      exercises: [
        {
          kind: "mc",
          id: "obj-diseno-5-e1",
          prompt: "Una clase guarda su dato como PRIVADO y ofrece depositar() y retirar(). ¿Qué idea usa?",
          options: ["Polimorfismo", "Herencia", "Encapsulamiento", "Composición"],
          correctIndex: 2,
          explanation: "Esconde el dato y ofrece acciones con reglas. El error típico es llamar polimorfismo a cualquier clase con varias acciones.",
          concept: "repaso-objetos",
          requires: ["dato-privado"]
        },
        {
          kind: "mc",
          id: "obj-diseno-5-e2",
          prompt: "Un bucle le manda dibujar() a una lista con círculos y textos. ¿Qué idea usa?",
          options: ["Polimorfismo", "Encapsulamiento", "Constructor", "Atributo"],
          correctIndex: 0,
          explanation: "Un mismo mensaje y cada uno responde a su manera. El error típico es fijarse en la lista y no en el mensaje.",
          concept: "repaso-objetos",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-diseno-5-e3",
          prompt: "Un poco de todo. ¿Qué muestra?",
          code: [
            "CONTRATO Puntuable",
            "  ACCION puntos()",
            "FIN CONTRATO",
            "CLASE Desafio CUMPLE Puntuable",
            "  base",
            "  CONSTRUIR(cuantos)",
            "    base <- cuantos",
            "  FIN CONSTRUIR",
            "  ACCION puntos()",
            "    RETORNAR base",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Extra HEREDA Desafio",
            "  ACCION puntos()",
            "    RETORNAR base * 2",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  lista <- [NUEVO Desafio(10), NUEVO Extra(10)]",
            "  ESCRIBIR lista[1].puntos() + lista[2].puntos()",
            "FIN"
          ],
          acceptedOutputs: ["30"],
          explanation: "El primero da 10 y el extra, el doble. El error típico es olvidar que Extra reemplaza la acción heredada.",
          concept: "repaso-objetos",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "herencia",
            "contrato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-diseno-5-e4",
          prompt: "Última: completá para crear al personaje con su nombre.",
          codeTemplate: [
            "CLASE Personaje",
            "  nombre",
            "  CONSTRUIR(como)",
            "    nombre <- como",
            "  FIN CONSTRUIR",
            "  ACCION saludar()",
            "    RETORNAR \"Soy \" + nombre",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  heroe <- ___",
            "  ESCRIBIR heroe.saludar()",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "NUEVO Personaje()",
                "Personaje(\"Nahuel\")",
                "NUEVO Personaje(\"Nahuel\")"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Se crea con NUEVO y con el dato que pide el constructor. El error típico es olvidar el dato o la palabra NUEVO.",
          concept: "repaso-objetos",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "write_code",
          id: "obj-diseno-5-e5",
          prompt: "Escribí la clase Cine con lugares privados, que recibe al construirse. vender() resta uno y devuelve Vendida, o devuelve Agotada si no quedan.",
          starter: [
            "INICIO",
            "  LEER lugares",
            "  c <- NUEVO Cine(lugares)",
            "  ESCRIBIR c.vender()",
            "  ESCRIBIR c.vender()",
            "FIN"
          ],
          mustUse: ["CLASE", "PRIVADO"],
          tests: [
            { inputs: ["1"], output: ["Vendida", "Agotada"] },
            { inputs: ["2"], output: ["Vendida", "Vendida"] },
            { inputs: ["0"], output: ["Agotada", "Agotada"] }
          ],
          solution: [
            "CLASE Cine",
            "  PRIVADO libres",
            "  CONSTRUIR(l)",
            "    libres <- l",
            "  FIN CONSTRUIR",
            "  ACCION vender()",
            "    SI libres == 0 ENTONCES",
            "      RETORNAR \"Agotada\"",
            "    FIN SI",
            "    libres <- libres - 1",
            "    RETORNAR \"Vendida\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER lugares",
            "  c <- NUEVO Cine(lugares)",
            "  ESCRIBIR c.vender()",
            "  ESCRIBIR c.vender()",
            "FIN"
          ],
          explanation: "El cine cuida sus lugares y contesta qué pasó. El error típico es restar antes de preguntar y vender un lugar que no existe.",
          concept: "disenar-clases",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "retornar", "comparaciones", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
