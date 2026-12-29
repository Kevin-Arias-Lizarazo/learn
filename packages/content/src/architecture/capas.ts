import type { Topic } from "@learn/shared";

/** Capas */
export const arqCapas: Topic = {
  id: "arq-capas",
  title: "Capas",
  description: "Pisos con una tarea cada uno.",
  lessons: [
    {
      id: "arq-capas-1",
      title: "Un edificio de tareas",
      summary: "En capas, cada piso hace un tipo de trabajo y le pide al de abajo.",
      cards: [
        {
          title: "El restaurante",
          text: "El mozo atiende, la cocina prepara, el depósito guarda. El mozo no entra al depósito: le pide a la cocina. Eso son capas.",
          visual: "layers-call",
          teaches: ["capas", "tres-capas"]
        },
        {
          title: "Qué es una capa",
          text: "Un grupo de módulos que hacen el mismo tipo de trabajo. Las capas se apilan, y cada una usa a la que tiene debajo.",
          teaches: ["capas"]
        },
        {
          title: "Qué se gana",
          text: "Sabés dónde buscar. ¿Un texto mal escrito? En la pantalla. ¿Un descuento mal calculado? En las reglas. ¿Un dato perdido? Abajo.",
          teaches: ["capas"]
        }
      ],
      soundscape: "machine",
      difficulty: 411,
      exercises: [
        {
          kind: "mc",
          id: "arq-capas-1-e1",
          prompt: "En un sistema con capas, el total de una factura sale mal calculado. ¿Dónde mirás primero?",
          options: [
            "En la capa de la pantalla",
            "En la capa de los datos",
            "En las tres a la vez",
            "En la capa de las reglas"
          ],
          correctIndex: 3,
          explanation: "Calcular es trabajo de las reglas. El error típico es buscar donde se ve el error, que es la pantalla.",
          concept: "capas",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-capas-1-e2",
          prompt: "¿Qué tienen en común los módulos de una misma capa?",
          options: [
            "Los escribió la misma persona",
            "Hacen el mismo tipo de trabajo",
            "Tienen el mismo tamaño",
            "Se usan todos entre sí"
          ],
          correctIndex: 1,
          explanation: "Eso es lo que define el piso. El error típico es armar capas por tema, como una capa de clientes.",
          concept: "capas",
          requires: []
        },
        {
          kind: "order_steps",
          id: "arq-capas-1-e3",
          prompt: "Ordená el recorrido de un pedido desde que la persona toca un botón:",
          steps: [
            "La pantalla recibe el toque",
            "Las reglas deciden si se puede",
            "Los datos guardan el cambio"
          ],
          explanation: "Baja de piso en piso. El error típico es guardar antes de comprobar si estaba permitido.",
          concept: "capas",
          requires: []
        }
      ]
    },
    {
      id: "arq-capas-2",
      title: "Las tres de siempre",
      summary: "Mostrar, decidir y guardar: tres trabajos distintos.",
      cards: [
        {
          title: "Presentación, lógica, datos",
          text: "Presentación: muestra y recibe toques. Lógica: aplica las reglas del negocio. Datos: guarda y busca. Hay otros repartos, pero este es el más común.",
          visual: "layers-call",
          teaches: ["tres-capas", "capas"]
        },
        {
          title: "En código",
          text: "Cada clase hace lo suyo. Reglas no escribe en pantalla y Datos no sabe qué es un descuento.",
          code: [
            "CLASE Datos",
            "  ACCION precio()",
            "    RETORNAR 200",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Reglas",
            "  datos <- NUEVO Datos()",
            "  ACCION conDescuento()",
            "    RETORNAR datos.precio() - 50",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  reglas <- NUEVO Reglas()",
            "  ESCRIBIR \"Pagás \", reglas.conDescuento()",
            "FIN"
          ],
          output: ["Pagás 150"],
          teaches: ["tres-capas"]
        },
        {
          title: "La prueba del cambio",
          text: "\"Queremos el botón verde\": presentación. \"El descuento es 60\": lógica. \"Guardemos en otra máquina\": datos. Cada cambio debería tocar un piso.",
          teaches: ["tres-capas"]
        }
      ],
      soundscape: "memory",
      difficulty: 412,
      exercises: [
        {
          kind: "mc",
          id: "arq-capas-2-e1",
          prompt: "\"Los jubilados pagan la mitad.\" ¿A qué capa pertenece?",
          options: [
            "A la presentación",
            "A los datos",
            "A la lógica",
            "A las tres por igual"
          ],
          correctIndex: 2,
          explanation: "Es una regla del negocio. El error típico es escribirla en la pantalla porque ahí se ve el precio.",
          concept: "tres-capas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-capas-2-e2",
          prompt: "Completá la capa de cada trabajo:",
          codeTemplate: [
            "Dibujar la lista de turnos: presentación",
            "Impedir dos turnos a la misma hora: ___",
            "Buscar los turnos del martes: datos"
          ],
          blanks: [
            {
              options: ["lógica", "presentación", "datos"],
              correctIndex: 0
            }
          ],
          explanation: "Impedir algo es aplicar una regla. El error típico es ponerlo en los datos porque hay que mirar los turnos guardados.",
          concept: "tres-capas",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-capas-2-e3",
          prompt: "El mismo sistema va a tener una app y una página web. ¿Qué capa se hace dos veces?",
          options: ["La presentación", "La lógica", "Los datos", "Ninguna de las tres"],
          correctIndex: 0,
          explanation: "Cambia cómo se muestra; las reglas son las mismas. El error típico es copiar también las reglas y que después digan cosas distintas.",
          concept: "tres-capas",
          requires: []
        }
      ]
    },
    {
      id: "arq-capas-3",
      title: "Solo hacia abajo",
      summary: "Una capa usa a la de abajo y no conoce a la de arriba.",
      cards: [
        {
          title: "Una sola dirección",
          text: "La pantalla conoce a las reglas. Las reglas no saben si hay una pantalla, una app o una prueba del otro lado.",
          teaches: ["regla-capas"]
        },
        {
          title: "Atajos que salen caros",
          text: "Si la pantalla lee los datos directo, se saltea las reglas. Un día la regla cambia, y esa pantalla sigue mostrando lo viejo.",
          visual: "layers-call",
          teaches: ["regla-capas"]
        },
        {
          title: "Devolver no es depender",
          text: "Las reglas le responden a la pantalla, pero no la conocen: solo devuelven un valor a quien haya preguntado.",
          teaches: ["regla-capas"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 413,
      exercises: [
        {
          kind: "mc",
          id: "arq-capas-3-e1",
          prompt: "Para apurarse, una pantalla lee los datos guardados sin pasar por las reglas. ¿Qué riesgo hay?",
          options: [
            "Que los datos ocupen más lugar",
            "Que muestre algo que las reglas no permiten",
            "Que la pantalla cambie de color",
            "Que las reglas se borren solas"
          ],
          correctIndex: 1,
          explanation: "El atajo se saltea el control. El error típico es verlo solo como una forma de ahorrar tiempo.",
          concept: "regla-capas",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-capas-3-e2",
          prompt: "La clase que calcula el descuento escribe directamente en la pantalla. ¿Qué se rompió?",
          options: [
            "La presentación conoce a la lógica",
            "Los datos conocen a la lógica",
            "Nada, es lo esperado",
            "La lógica conoce a la presentación"
          ],
          correctIndex: 3,
          explanation: "Ya no se puede usar ese cálculo en una app o en una prueba. El error típico es no notarlo porque funciona.",
          concept: "regla-capas",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-capas-3-e3",
          prompt: "La lógica devuelve y cada pantalla muestra a su manera. ¿Qué muestra?",
          code: [
            "CLASE Logica",
            "  ACCION total(a, b)",
            "    RETORNAR a + b",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  logica <- NUEVO Logica()",
            "  t <- logica.total(20, 30)",
            "  ESCRIBIR \"app \", t, \" / web $\", t",
            "FIN"
          ],
          acceptedOutputs: ["app 50 / web $50"],
          explanation: "El mismo resultado se muestra de dos formas. El error típico es creer que la lógica tiene que saber cuál de las dos lo pidió.",
          concept: "regla-capas",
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
      id: "arq-capas-4",
      title: "Cambiar un piso",
      summary: "Si las capas se respetan, se puede cambiar una sin tocar las otras.",
      cards: [
        {
          title: "Del archivo a la base",
          text: "Hoy se guarda en un archivo y mañana en una base de datos: un programa hecho para guardar y buscar. Si la capa ofrece lo mismo, las reglas ni se enteran.",
          visual: "layer-swap",
          teaches: ["cambio-capa"]
        },
        {
          title: "Mientras la puerta sea igual",
          text: "EnLista ofrece guardar y cuantas. Si otra clase ofrece esas dos acciones, solo se cambia la línea donde se crea.",
          code: [
            "CLASE EnLista",
            "  PRIVADO cosas <- []",
            "  ACCION guardar(x)",
            "    AGREGAR(cosas, x)",
            "  FIN ACCION",
            "  ACCION cuantas()",
            "    RETORNAR LONGITUD(cosas)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  datos <- NUEVO EnLista()",
            "  datos.guardar(\"turno\")",
            "  ESCRIBIR datos.cuantas()",
            "FIN"
          ],
          output: ["1"],
          teaches: ["cambio-capa"]
        },
        {
          title: "No es automático",
          text: "Funciona si nadie de arriba usó algo propio del archivo. Un solo atajo alcanza para que el cambio se derrame.",
          teaches: ["cambio-capa"]
        }
      ],
      soundscape: "engine",
      difficulty: 414,
      exercises: [
        {
          kind: "mc",
          id: "arq-capas-4-e1",
          prompt: "Se cambia la base de datos y hay que tocar 40 pantallas. ¿Qué pasó antes?",
          options: [
            "Las pantallas usaban la base directamente",
            "La base nueva era más lenta",
            "Las pantallas eran demasiadas",
            "La capa de datos estaba bien separada"
          ],
          correctIndex: 0,
          explanation: "Con las capas respetadas, el cambio quedaba en un piso. El error típico es culpar a la base nueva.",
          concept: "cambio-capa",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-capas-4-e2",
          prompt: "Pasan de un archivo a una base de datos. Completá:",
          codeTemplate: ["Cambia: cómo guarda la capa de datos", "Queda igual: ___"],
          blanks: [
            {
              options: ["el archivo viejo", "la forma de guardar", "lo que la capa ofrece"],
              correctIndex: 2
            }
          ],
          explanation: "Los demás siguen pidiendo lo mismo. El error típico es cambiar también los nombres de las operaciones y romper a todos.",
          concept: "cambio-capa",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-capas-4-e3",
          prompt: "¿Qué cambio debería quedar encerrado en la presentación?",
          options: [
            "Permitir turnos los domingos",
            "Guardar los turnos dos años",
            "Mostrar los turnos en un calendario",
            "Cobrar una seña por turno"
          ],
          correctIndex: 2,
          explanation: "Cambia cómo se ven, no qué está permitido. El error típico es pensar que todo lo que se ve es presentación, aunque sea una regla.",
          concept: "cambio-capa",
          requires: []
        }
      ]
    },
    {
      id: "arq-capas-5",
      title: "Cuando las capas molestan",
      summary: "Las capas ordenan, pero también agregan pasos.",
      cards: [
        {
          title: "Pisos vacíos",
          text: "A veces un pedido pasa por cuatro capas y ninguna hace nada: solo lo mandan a la de abajo. Eso es trabajo sin beneficio.",
          teaches: ["limites-capas"]
        },
        {
          title: "Un cambio que las cruza a todas",
          text: "Agregar un dato nuevo, como el teléfono, toca la pantalla, las reglas y los datos. Las capas ayudan con otros cambios, no con ese.",
          teaches: ["limites-capas"]
        },
        {
          title: "Por tema y por capa",
          text: "En sistemas grandes se suele partir primero por tema, como ventas y envíos, y adentro de cada tema usar capas.",
          visual: "nested-subsystems",
          teaches: ["limites-capas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 415,
      exercises: [
        {
          kind: "mc",
          id: "arq-capas-5-e1",
          prompt: "Una capa solo recibe pedidos y los pasa abajo, sin hacer nada más. ¿Qué te preguntás?",
          options: [
            "Si conviene agregar otra igual",
            "Si debería ir más arriba",
            "Si tiene un buen nombre",
            "Si hace falta que exista"
          ],
          correctIndex: 3,
          explanation: "Agrega pasos y no aporta. El error típico es dejarla porque \"así se hace\".",
          concept: "limites-capas",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-capas-5-e2",
          prompt: "Hay que agregar la fecha de nacimiento de los clientes. ¿Cuántas de las tres capas hay que tocar, casi seguro?",
          options: ["Solo los datos", "Las tres", "Solo la presentación", "Solo la lógica"],
          correctIndex: 1,
          explanation: "Se pide, se controla y se guarda. El error típico es esperar que las capas encierren cualquier cambio.",
          concept: "limites-capas",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-capas-5-e3",
          prompt: "Un sistema muy grande. Completá el orden más común para partirlo:",
          codeTemplate: [
            "Primero por tema: ventas, envíos, socios",
            "Adentro de cada tema: ___"
          ],
          blanks: [
            {
              options: ["por orden alfabético", "por capas", "por tamaño"],
              correctIndex: 1
            }
          ],
          explanation: "Así un cambio de ventas queda en ventas. El error típico es tener tres capas gigantes donde se mezclan todos los temas.",
          concept: "limites-capas",
          requires: []
        }
      ]
    }
  ]
};
