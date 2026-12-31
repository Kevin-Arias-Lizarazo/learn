import type { Topic } from "@learn/shared";

/** Combinar y decidir */
export const patCombinar: Topic = {
  id: "pat-combinar",
  title: "Combinar y decidir",
  description: "Usar patrones con criterio en un sistema real.",
  lessons: [
    {
      id: "pat-combinar-1",
      title: "Reconocerlos",
      summary: "Leer código es más fácil si ves el patrón detrás.",
      cards: [
        {
          title: "Como caras conocidas",
          text: "Una lista de anotados y un bucle que avisa: observador. Una clase que envuelve a otra con la misma acción: decorador o intermediario.",
          visual: "observer-notify",
          teaches: ["reconocer-patron"]
        },
        {
          title: "Mirá quién conoce a quién",
          text: "Los nombres engañan. Preguntá: ¿quién crea?, ¿quién llama?, ¿quién decide?, ¿qué se puede cambiar sin tocar lo demás?",
          teaches: ["reconocer-patron"]
        },
        {
          title: "Contalo con el nombre",
          text: "\"Acá hay una fachada que usa dos adaptadores\" le dice a otra persona en una línea lo que tardaría una hora en descubrir.",
          teaches: ["reconocer-patron"]
        }
      ],
      soundscape: "orbit",
      difficulty: 396,
      exercises: [
        {
          kind: "mc",
          id: "pat-combinar-1-e1",
          prompt: "Ves una clase con anotar(), bajar() y un bucle que llama a cada anotado. ¿Qué es?",
          options: ["Un observador", "Una fábrica", "Un adaptador", "Un estado"],
          correctIndex: 0,
          explanation: "Guarda interesados y les avisa. El error típico es buscar la palabra \"observador\" en el nombre de la clase.",
          concept: "reconocer-patron",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-combinar-1-e2",
          prompt: "Ves una acción que recibe un texto y devuelve objetos de distintas clases. ¿Qué es?",
          options: ["Un observador", "Una fábrica", "Un decorador", "Un comando"],
          correctIndex: 1,
          explanation: "Elige y crea por vos. El error típico es confundirla con una estrategia: acá se crean objetos, no se calcula.",
          concept: "reconocer-patron",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-combinar-1-e3",
          prompt: "Reconocé el patrón y calculá. ¿Qué muestra?",
          code: [
            "CLASE Base",
            "  ACCION costo()",
            "    RETORNAR 50",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE ConMoño",
            "  algo",
            "  CONSTRUIR(a)",
            "    algo <- a",
            "  FIN CONSTRUIR",
            "  ACCION costo()",
            "    RETORNAR algo.costo() + 5",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO ConMoño(NUEVO ConMoño(NUEVO Base()))",
            "  ESCRIBIR r.costo()",
            "FIN"
          ],
          acceptedOutputs: ["60"],
          explanation: "Es un decorador puesto dos veces. El error típico es contar un solo moño y responder 55.",
          concept: "reconocer-patron",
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
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "pat-combinar-2",
      title: "Trabajan en equipo",
      summary: "En un sistema real, varios patrones se combinan.",
      cards: [
        {
          title: "Cada uno su parte",
          text: "Una fábrica crea la estrategia que corresponde. Un comando la usa. Al terminar, un observador se entera. Cada patrón resuelve un problema.",
          visual: "objects-collaborate",
          teaches: ["combinar-patrones"]
        },
        {
          title: "Fábrica más estrategia",
          text: "Una elige y la otra trabaja. Quien cobra no conoce ninguna clase concreta.",
          code: [
            "CLASE Local",
            "  ACCION costo()",
            "    RETORNAR 10",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Lejos",
            "  ACCION costo()",
            "    RETORNAR 40",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION crearEnvio(km)",
            "  SI km < 20 ENTONCES",
            "    RETORNAR NUEVO Local()",
            "  FIN SI",
            "  RETORNAR NUEVO Lejos()",
            "FIN FUNCION",
            "INICIO",
            "  e <- crearEnvio(35)",
            "  ESCRIBIR 100 + e.costo()",
            "FIN"
          ],
          output: ["140"],
          teaches: ["combinar-patrones"]
        },
        {
          title: "No los fuerces",
          text: "Que se puedan combinar no quiere decir que haya que hacerlo. Cada uno entra por su propio problema.",
          teaches: ["combinar-patrones"]
        }
      ],
      soundscape: "network",
      difficulty: 397,
      exercises: [
        {
          kind: "mc",
          id: "pat-combinar-2-e1",
          prompt: "Un editor guarda cada acción para deshacer, y la pantalla se redibuja sola. ¿Qué dos patrones hay?",
          options: [
            "Fábrica y fachada",
            "Estado y armador",
            "Adaptador y cadena",
            "Comando y observador"
          ],
          correctIndex: 3,
          explanation: "Las acciones guardadas son comandos y la pantalla observa. El error típico es buscar un solo patrón que explique todo.",
          concept: "combinar-patrones",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-combinar-2-e2",
          prompt: "Se deshace y se avisa. ¿Qué muestra?",
          code: [
            "CLASE Pantalla",
            "  ACCION enterarse(v)",
            "    ESCRIBIR \"vale \", v",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cuenta",
            "  valor <- 0",
            "  historia <- PILA()",
            "  pantalla <- NUEVO Pantalla()",
            "  ACCION sumar(n)",
            "    APILAR(historia, n)",
            "    valor <- valor + n",
            "  FIN ACCION",
            "  ACCION deshacer()",
            "    valor <- valor - DESAPILAR(historia)",
            "    pantalla.enterarse(valor)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Cuenta()",
            "  c.sumar(10)",
            "  c.sumar(4)",
            "  c.deshacer()",
            "FIN"
          ],
          acceptedOutputs: ["vale 10"],
          explanation: "Se saca el 4 y se avisa el valor que quedó. El error típico es esperar un aviso también por cada suma.",
          concept: "combinar-patrones",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-combinar-2-e3",
          prompt: "Completá qué patrón hace cada parte:",
          codeTemplate: [
            "Elegir qué forma de pago crear: fábrica",
            "Calcular el recargo de esa forma: ___",
            "Avisar que se pagó: observador"
          ],
          blanks: [
            {
              options: ["estrategia", "comando", "fachada"],
              correctIndex: 0
            }
          ],
          explanation: "Es una forma de hacer una cuenta. El error típico es darle las tres tareas a la fábrica porque llegó primero.",
          concept: "combinar-patrones",
          requires: []
        }
      ]
    },
    {
      id: "pat-combinar-3",
      title: "Llegar de a poco",
      summary: "Un patrón suele aparecer al ordenar código que ya anda.",
      cards: [
        {
          title: "Primero anda, después se ordena",
          text: "Cambiar cómo está escrito sin cambiar lo que hace se llama refactorizar. Con pruebas, podés hacerlo con tranquilidad.",
          teaches: ["llegar-al-patron"]
        },
        {
          title: "Pasos chicos",
          text: "Se saca un caso a una clase y se prueba. Se saca otro y se prueba. El patrón va apareciendo, y siempre hay algo que funciona.",
          visual: "responsibility-split",
          teaches: ["llegar-al-patron"]
        },
        {
          title: "Parar a tiempo",
          text: "Si a mitad de camino ya se entiende y se puede cambiar, está bien. No hace falta llegar al dibujo del libro.",
          teaches: ["llegar-al-patron"]
        }
      ],
      soundscape: "engine",
      difficulty: 398,
      exercises: [
        {
          kind: "mc",
          id: "pat-combinar-3-e1",
          prompt: "¿Qué es refactorizar?",
          options: [
            "Ordenar el código sin cambiar lo que hace",
            "Agregar una función nueva al programa",
            "Escribir todo otra vez desde cero",
            "Corregir un error que vio un cliente"
          ],
          correctIndex: 0,
          explanation: "Por fuera, todo sigue igual. El error típico es mezclarlo con cambios de comportamiento y no saber qué rompió qué.",
          concept: "llegar-al-patron",
          requires: []
        },
        {
          kind: "order_steps",
          id: "pat-combinar-3-e2",
          prompt: "Ordená cómo pasar una escalera de SI a estrategias sin romper nada:",
          steps: [
            "Escribir pruebas de lo que hoy hace",
            "Sacar un caso a su propia clase",
            "Correr las pruebas con ese caso ya afuera",
            "Repetir con los casos que faltan"
          ],
          explanation: "Las pruebas van primero, porque avisan si algo se rompió. El error típico es sacar todos los casos juntos y no saber cuál falló.",
          concept: "llegar-al-patron",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "pat-combinar-3-e3",
          prompt: "Sacaste dos casos a clases y el código ya se entiende bien. Quedan otros dos muy simples. ¿Qué hacés?",
          options: [
            "Sacar los dos para que coincida con el libro",
            "Volver todo a como estaba",
            "Parar ahí si ya no molesta",
            "Agregar una fábrica para los cuatro"
          ],
          correctIndex: 2,
          explanation: "La meta era poder cambiarlo, no completar un dibujo. El error típico es seguir por prolijidad y agregar piezas.",
          concept: "llegar-al-patron",
          requires: []
        }
      ]
    },
    {
      id: "pat-combinar-4",
      title: "El martillo dorado",
      summary: "Quien aprende un patrón empieza a verlo en todos lados.",
      cards: [
        {
          title: "Todo parece un clavo",
          text: "Con un martillo nuevo, todo parece un clavo. Pasa con los patrones: el síntoma es una clase que nadie sabe para qué está.",
          visual: "pattern-worth",
          teaches: ["abuso-patrones"]
        },
        {
          title: "Señales de abuso",
          text: "Para seguir un cálculo hay que abrir ocho archivos. Hay contratos con una sola clase que los cumple y nunca hubo otra. Los nombres hablan del patrón y no del problema.",
          teaches: ["abuso-patrones"]
        },
        {
          title: "Sacar también es diseñar",
          text: "Un patrón que ya no resuelve nada se puede quitar. Menos piezas, menos para entender.",
          teaches: ["abuso-patrones"]
        }
      ],
      soundscape: "terminal",
      difficulty: 399,
      exercises: [
        {
          kind: "mc",
          id: "pat-combinar-4-e1",
          prompt: "¿Cuál es una señal de que hay patrones de más?",
          options: [
            "Una fábrica elige entre cinco envíos",
            "Un adaptador separa a un proveedor",
            "Las pruebas usan un doble",
            "Un saludo pasa por siete clases"
          ],
          correctIndex: 3,
          explanation: "Mucho camino para algo simple. El error típico es contar clases como si fueran calidad.",
          concept: "abuso-patrones",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-combinar-4-e2",
          prompt: "Un contrato tiene una sola clase que lo cumple desde hace cuatro años y no molesta en las pruebas. ¿Qué conviene pensar?",
          options: [
            "Si hace falta otro contrato encima",
            "Si se puede sacar",
            "Si conviene copiarlo en otros lados",
            "Si la clase tiene mal nombre"
          ],
          correctIndex: 1,
          explanation: "Se preparó para un cambio que no llegó. El error típico es que nadie se anime a quitar lo que ya está.",
          concept: "abuso-patrones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-combinar-4-e3",
          prompt: "Completá la pregunta que evita el abuso:",
          codeTemplate: ["¿Qué ___ resuelve esta clase acá?"],
          blanks: [
            {
              options: ["patrón", "libro", "problema"],
              correctIndex: 2
            }
          ],
          explanation: "Si no hay problema, sobra. El error típico es preguntar qué patrón falta, y salir a buscarle un lugar.",
          concept: "abuso-patrones",
          requires: []
        }
      ]
    },
    {
      id: "pat-combinar-5",
      title: "La pizzería completa",
      summary: "Un pedido de punta a punta, con cada patrón por su motivo.",
      cards: [
        {
          title: "El pedido",
          text: "Pizzas a gusto, tres formas de envío, descuentos que cambian cada mes, un proveedor de pagos externo y avisos a la cocina y al cliente.",
          visual: "problem-breakdown",
          teaches: ["disenar-con-patrones"]
        },
        {
          title: "Quién resuelve qué",
          text: "Cada línea arranca por el problema. El patrón va al final.",
          code: [
            "Partes a elección: armador",
            "Descuento que cambia: estrategia",
            "Forma de envío a elección: fábrica y estrategia",
            "Proveedor externo: adaptador",
            "Creado, en horno, enviado: estado",
            "Avisar a cocina y cliente: observador"
          ],
          teaches: ["disenar-con-patrones"]
        },
        {
          title: "Lo que sigue",
          text: "Ya sabés ordenar un programa por dentro. Falta averiguar qué necesita la gente y repartir un sistema entero en partes.",
          teaches: ["disenar-con-patrones"]
        }
      ],
      soundscape: "orbit",
      difficulty: 400,
      exercises: [
        {
          kind: "mc",
          id: "pat-combinar-5-e1",
          prompt: "La pizzería cambia de empresa de pagos. ¿Qué parte se escribe de nuevo?",
          options: [
            "La estrategia de descuentos",
            "El armador de pizzas",
            "El adaptador de pagos",
            "El observador de la cocina"
          ],
          correctIndex: 2,
          explanation: "Era la única que conocía a esa empresa. El error típico es creer que un cambio de proveedor llega a todo el sistema.",
          concept: "disenar-con-patrones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-combinar-5-e2",
          prompt: "La pizzería suma \"retiro en el local\". Completá qué se agrega:",
          codeTemplate: ["Formas de envío: moto, bici, auto", "Para retiro: ___"],
          blanks: [
            {
              options: [
                "un cambio en la moto",
                "otra forma de envío",
                "un SI en cada pantalla"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Las demás formas ni se enteran. El error típico es abrir las que ya andan para meterles el caso nuevo.",
          concept: "disenar-con-patrones",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "pat-combinar-5-e3",
          prompt: "Alguien propone sumar una cadena, una plantilla y una instancia única a la pizzería, \"para completar\". ¿Qué preguntás?",
          options: [
            "Qué problema de hoy resuelve cada una",
            "Cuál de las tres va primero",
            "Cuántas clases ocupa cada una",
            "En qué orden están en el libro"
          ],
          correctIndex: 0,
          explanation: "Si no hay respuesta, no entran. El error típico es completar una colección en vez de resolver un pedido.",
          concept: "disenar-con-patrones",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-combinar-5-e4",
          prompt: "Un pedido con descuento de estrategia y un aviso final. ¿Qué muestra?",
          code: [
            "CLASE Martes",
            "  ACCION aplicar(p)",
            "    RETORNAR p / 2",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cocina",
            "  ACCION enterarse(t)",
            "    ESCRIBIR \"cocina: \", t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pedido",
            "  regla",
            "  oyente",
            "  CONSTRUIR(r, o)",
            "    regla <- r",
            "    oyente <- o",
            "  FIN CONSTRUIR",
            "  ACCION cerrar(p)",
            "    oyente.enterarse(regla.aplicar(p))",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  p <- NUEVO Pedido(NUEVO Martes(), NUEVO Cocina())",
            "  p.cerrar(300)",
            "FIN"
          ],
          acceptedOutputs: ["cocina: 150"],
          explanation: "La estrategia deja 150 y la cocina se entera. El error típico es avisar el precio sin el descuento.",
          concept: "disenar-con-patrones",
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
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "pat-combinar-5-e5",
          prompt: "Escribí la clase Pedido: recibe una regla y un oyente. cerrar(p) aplica la regla con aplicar(p) y le pasa el resultado a enterarse.",
          starter: [
            "CLASE Promo",
            "  ACCION aplicar(p)",
            "    RETORNAR p - 10",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cocina",
            "  ACCION enterarse(t)",
            "    ESCRIBIR \"cobrar \", t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER p",
            "  x <- NUEVO Pedido(NUEVO Promo(), NUEVO Cocina())",
            "  x.cerrar(p)",
            "FIN"
          ],
          mustUse: ["CLASE", "CONSTRUIR"],
          tests: [
            { inputs: ["100"], output: ["cobrar 90"] },
            { inputs: ["25"], output: ["cobrar 15"] }
          ],
          solution: [
            "CLASE Promo",
            "  ACCION aplicar(p)",
            "    RETORNAR p - 10",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cocina",
            "  ACCION enterarse(t)",
            "    ESCRIBIR \"cobrar \", t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pedido",
            "  regla",
            "  oyente",
            "  CONSTRUIR(r, o)",
            "    regla <- r",
            "    oyente <- o",
            "  FIN CONSTRUIR",
            "  ACCION cerrar(p)",
            "    oyente.enterarse(regla.aplicar(p))",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER p",
            "  x <- NUEVO Pedido(NUEVO Promo(), NUEVO Cocina())",
            "  x.cerrar(p)",
            "FIN"
          ],
          explanation: "El pedido no sabe qué promo es ni quién escucha. El error típico es calcular el descuento adentro de Pedido.",
          concept: "combinar-patrones",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
