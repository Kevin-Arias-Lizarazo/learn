import type { Topic } from "@learn/shared";

/** Qué es un patrón */
export const patQueEs: Topic = {
  id: "pat-que-es",
  title: "Qué es un patrón",
  description: "Soluciones conocidas para problemas que se repiten.",
  lessons: [
    {
      id: "pat-que-es-1",
      title: "Alguien ya lo resolvió",
      summary: "Un patrón es una solución probada para un problema que aparece una y otra vez.",
      cards: [
        {
          title: "Como en la cocina",
          text: "Cuando una salsa queda líquida, los cocineros saben qué hacer y le pusieron nombre: reducir. Nadie lo inventa cada vez.",
          visual: "procedure-reuse",
          teaches: ["patron"]
        },
        {
          title: "En el código",
          text: "Los objetos también tienen problemas que se repiten: cómo crearlos, cómo conectarlos, cómo avisarse. Las soluciones que funcionaron muchas veces se llaman patrones.",
          teaches: ["patron"]
        },
        {
          title: "Nadie los decretó",
          text: "No se inventaron en un escritorio: se encontraron mirando programas que andaban bien. Un libro de 1994 juntó 23 y les dio nombre.",
          teaches: ["patron"]
        }
      ],
      soundscape: "orbit",
      difficulty: 451,
      exercises: [
        {
          kind: "mc",
          id: "pat-que-es-1-e1",
          prompt: "¿Qué es un patrón de diseño?",
          options: [
            "Un programa que se descarga y se instala",
            "Una solución conocida a un problema repetido",
            "Una regla que todo código debe cumplir",
            "Un dibujo que acompaña al programa"
          ],
          correctIndex: 1,
          explanation: "Sirve porque el problema vuelve a aparecer. El error típico es pensarlo como algo que se agrega siempre.",
          concept: "patron",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-que-es-1-e2",
          prompt: "¿De dónde salieron los patrones más conocidos?",
          options: [
            "De una ley sobre cómo programar",
            "De un lenguaje que ya los traía hechos",
            "De un concurso de programadores",
            "De mirar programas que funcionaban bien"
          ],
          correctIndex: 3,
          explanation: "Primero se usaron y después se les puso nombre. El error típico es creer que alguien los impuso.",
          concept: "patron",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-que-es-1-e3",
          prompt: "Completá qué conviene hacer con un problema conocido:",
          codeTemplate: [
            "Un problema que aparece una vez: se resuelve",
            "Un problema que se repite: ___"
          ],
          blanks: [
            {
              options: [
                "se resuelve de cero",
                "conviene conocer su patrón",
                "se deja para el final"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Otros ya pasaron por ahí. El error típico es volver a inventar, con los mismos tropiezos.",
          concept: "patron",
          requires: []
        }
      ]
    },
    {
      id: "pat-que-es-2",
      title: "Las cuatro partes",
      summary: "Un patrón tiene nombre, problema, solución y consecuencias.",
      cards: [
        {
          title: "El nombre ahorra charla",
          text: "Decir \"usemos un observador\" reemplaza diez minutos de explicación, si los dos conocen la palabra. Ese es el mayor regalo.",
          teaches: ["partes-patron"]
        },
        {
          title: "Problema y solución",
          text: "El problema dice cuándo sirve. La solución dice qué objetos hay y cómo se hablan, sin atarse a un programa en particular.",
          visual: "need-to-feature",
          teaches: ["partes-patron"]
        },
        {
          title: "Las consecuencias",
          text: "Qué ganás y qué pagás. Es la parte que la gente se saltea, y la que te dice si te conviene.",
          teaches: ["partes-patron"]
        }
      ],
      soundscape: "memory",
      difficulty: 452,
      exercises: [
        {
          kind: "mc",
          id: "pat-que-es-2-e1",
          prompt: "¿Qué parte de un patrón te dice si te conviene usarlo?",
          options: [
            "Las consecuencias",
            "El nombre",
            "El año en que apareció",
            "La cantidad de clases"
          ],
          correctIndex: 0,
          explanation: "Ahí están las ventajas y los costos. El error típico es leer solo la solución y copiarla.",
          concept: "partes-patron",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-que-es-2-e2",
          prompt: "Completá la parte que falta:",
          codeTemplate: [
            "Nombre: Fachada",
            "Problema: usar cinco clases para algo simple",
            "Solución: una clase que las maneja",
            "___: hay una clase más para mantener"
          ],
          blanks: [
            {
              options: ["Consecuencia", "Requisito", "Ejemplo"],
              correctIndex: 0
            }
          ],
          explanation: "Dice qué se paga. El error típico es contar los patrones como si fueran gratis.",
          concept: "partes-patron",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-que-es-2-e3",
          prompt: "En una reunión alguien dice \"ahí va un adaptador\" y todos entienden. ¿Qué ganaron?",
          options: [
            "Un programa más rápido",
            "Una clase menos",
            "Un vocabulario en común",
            "Un código sin errores"
          ],
          correctIndex: 2,
          explanation: "Una palabra reemplaza una explicación larga. El error típico es usarlas para impresionar, cuando el otro no las conoce.",
          concept: "partes-patron",
          requires: []
        }
      ]
    },
    {
      id: "pat-que-es-3",
      title: "Tres familias",
      summary: "Unos ayudan a crear, otros a conectar y otros a coordinar.",
      cards: [
        {
          title: "Según qué resuelven",
          text: "Creación: quién crea los objetos y cómo. Estructura: cómo se juntan. Comportamiento: cómo se reparten el trabajo y se avisan.",
          teaches: ["familias-patrones"]
        },
        {
          title: "Un ejemplo de cada una",
          text: "Creación: una fábrica. Estructura: un adaptador entre dos piezas que no encajan. Comportamiento: un objeto que avisa a otros cuando cambia.",
          teaches: ["familias-patrones"]
        },
        {
          title: "Para buscar mejor",
          text: "Preguntate qué te duele: ¿crear?, ¿conectar?, ¿coordinar? Con eso ya descartaste las otras dos familias.",
          visual: "structure-choice",
          teaches: ["familias-patrones"]
        }
      ],
      soundscape: "network",
      difficulty: 453,
      exercises: [
        {
          kind: "mc",
          id: "pat-que-es-3-e1",
          prompt: "\"Según lo que elija la persona, hace falta un objeto de una clase o de otra.\" ¿En qué familia buscás?",
          options: ["Estructura", "Comportamiento", "En ninguna de las tres", "Creación"],
          correctIndex: 3,
          explanation: "El problema es qué objeto crear. El error típico es ir a comportamiento porque la persona hace algo.",
          concept: "familias-patrones",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-que-es-3-e2",
          prompt: "\"Tengo una clase que sirve, pero sus acciones tienen otros nombres.\" ¿En qué familia buscás?",
          options: ["Creación", "Estructura", "Comportamiento", "En las tres por igual"],
          correctIndex: 1,
          explanation: "Hay que hacer encajar dos piezas. El error típico es pensar en crear una clase nueva desde cero.",
          concept: "familias-patrones",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-que-es-3-e3",
          prompt: "Completá la familia:",
          codeTemplate: [
            "\"Cuando cambia el stock, tienen que enterarse",
            " la pantalla y las compras\"",
            "Familia: ___"
          ],
          blanks: [
            {
              options: ["creación", "estructura", "comportamiento"],
              correctIndex: 2
            }
          ],
          explanation: "Es cómo se avisan los objetos. El error típico es elegir estructura porque hay varios objetos conectados.",
          concept: "familias-patrones",
          requires: []
        }
      ]
    },
    {
      id: "pat-que-es-4",
      title: "Una idea, no una receta",
      summary: "Un patrón se adapta: no se copia letra por letra.",
      cards: [
        {
          title: "El puente y el río",
          text: "Un puente colgante es una idea: cada río pide uno distinto. Un patrón dice cómo se sostienen las piezas; el tamaño y los nombres los ponés vos.",
          visual: "same-message",
          teaches: ["patron-no-receta"]
        },
        {
          title: "Los nombres son tuyos",
          text: "La clase no tiene que llamarse Estrategia. Se llama Envio, porque habla de tu problema. Quien conozca el patrón lo va a reconocer igual.",
          teaches: ["patron-no-receta"]
        },
        {
          title: "Puede ser más chico",
          text: "Si el patrón tiene cuatro clases y con dos alcanza, usá dos. Nadie toma examen.",
          teaches: ["patron-no-receta"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 454,
      exercises: [
        {
          kind: "mc",
          id: "pat-que-es-4-e1",
          prompt: "Usás un patrón para elegir cómo se envía un paquete. ¿Qué nombre es mejor para la clase?",
          options: ["EstrategiaConcretaA", "Patron1", "EnvioPorMoto", "ClaseDelLibro"],
          correctIndex: 2,
          explanation: "Habla de tu problema. El error típico es copiar los nombres del libro y que nadie entienda de qué se trata.",
          concept: "patron-no-receta",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-que-es-4-e2",
          prompt: "El ejemplo que encontraste tiene cinco clases y tu caso se resuelve con dos. ¿Qué hacés?",
          options: [
            "Usar dos y mantener la idea",
            "Agregar las otras tres para que coincida",
            "Buscar un problema más grande",
            "Descartar el patrón por completo"
          ],
          correctIndex: 0,
          explanation: "Lo que importa es cómo se reparten el trabajo. El error típico es agregar piezas para parecerse al dibujo.",
          concept: "patron-no-receta",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-que-es-4-e3",
          prompt: "Completá qué se conserva de un patrón:",
          codeTemplate: ["Cambia: los nombres, la cantidad de clases", "Se conserva: ___"],
          blanks: [
            {
              options: [
                "el código exacto",
                "quién le pide qué a quién",
                "el orden de los archivos"
              ],
              correctIndex: 1
            }
          ],
          explanation: "La idea está en cómo colaboran. El error típico es copiar el código y perder el motivo.",
          concept: "patron-no-receta",
          requires: []
        }
      ]
    },
    {
      id: "pat-que-es-5",
      title: "Cuando sobra",
      summary: "Un patrón donde no hay problema solo agrega piezas.",
      cards: [
        {
          title: "Un camión para el pan",
          text: "Podés ir a comprar pan en camión. Llegás igual, pero gastás más y no estacionás. Un patrón de más es eso.",
          visual: "quality-tradeoff",
          teaches: ["patron-de-mas"]
        },
        {
          title: "Primero el dolor",
          text: "Esperá a que el problema aparezca: el tercer caso repetido, el cambio que rompe todo. Ahí el patrón se paga solo.",
          teaches: ["patron-de-mas"]
        },
        {
          title: "La prueba",
          text: "Contale a alguien por qué está esa clase. Si la respuesta es \"porque es un patrón\", sobra. Si es \"porque agregamos medios de pago todos los meses\", no.",
          teaches: ["patron-de-mas"]
        }
      ],
      soundscape: "terminal",
      difficulty: 455,
      exercises: [
        {
          kind: "mc",
          id: "pat-que-es-5-e1",
          prompt: "¿Cuál es un buen motivo para usar un patrón?",
          options: [
            "Lo vimos en un curso y quedó pendiente",
            "Cada mes se agrega otra forma de envío",
            "El programa se ve más profesional",
            "Es el único que conozco bien"
          ],
          correctIndex: 1,
          explanation: "Hay un cambio que se repite de verdad. El error típico es usarlo para practicar en un programa que otros mantienen.",
          concept: "patron-de-mas",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-que-es-5-e2",
          prompt: "Un cálculo de dos líneas quedó repartido en seis clases. ¿Qué conviene?",
          options: [
            "Agregar otra para que las coordine",
            "Dejarlo, por si crece algún día",
            "Escribir una guía para entenderlo",
            "Volver a las dos líneas"
          ],
          correctIndex: 3,
          explanation: "Sin un problema que resolver, solo cuesta más leerlo. El error típico es defenderlo porque dio trabajo hacerlo.",
          concept: "patron-de-mas",
          requires: []
        },
        {
          kind: "order_steps",
          id: "pat-que-es-5-e3",
          prompt: "Ordená cómo se llega a un patrón con prudencia:",
          steps: [
            "Resolver el primer caso de forma simple",
            "Notar que el mismo cambio se repite",
            "Buscar qué patrón calma ese dolor",
            "Aplicarlo en la parte que duele"
          ],
          explanation: "El patrón llega después del problema. El error típico es empezar por el patrón y buscarle un lugar.",
          concept: "patron-de-mas",
          requires: []
        }
      ]
    }
  ]
};
