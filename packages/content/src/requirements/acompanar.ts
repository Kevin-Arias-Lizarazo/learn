import type { Topic } from "@learn/shared";

/** Del papel al sistema */
export const reqAcompanar: Topic = {
  id: "req-acompanar",
  title: "Del papel al sistema",
  description: "Mostrar, comprobar y no perder el hilo.",
  lessons: [
    {
      id: "req-acompanar-1",
      title: "Dibujar antes de construir",
      summary: "Un prototipo es una maqueta que se puede mostrar y corregir.",
      cards: [
        {
          title: "De papel sirve",
          text: "Con hojas y un lápiz podés armar pantallas y pedirle a alguien que \"toque\". En diez minutos aparecen dudas que en código llevarían días.",
          visual: "black-box",
          teaches: ["prototipo"]
        },
        {
          title: "Dar una tarea, no una explicación",
          text: "\"Cambiá tu turno para el jueves\" y mirás. Si explicás dónde tocar, no aprendés si se entiende.",
          teaches: ["prototipo"]
        },
        {
          title: "Aclarar que no funciona",
          text: "Un prototipo muy lindo parece terminado. Decí que es una maqueta, o van a preguntar por qué falta tanto.",
          teaches: ["prototipo"]
        }
      ],
      soundscape: "machine",
      difficulty: 396,
      exercises: [
        {
          kind: "mc",
          id: "req-acompanar-1-e1",
          prompt: "Mostrás un prototipo. ¿Qué decís?",
          options: [
            "Tenés que tocar acá, y después acá",
            "Probá pedir un turno para el jueves",
            "¿No es cierto que quedó lindo?",
            "Ya está todo programado"
          ],
          correctIndex: 1,
          explanation: "Con una tarea ves si se entiende sin ayuda. El error típico es explicar y convertir la prueba en una demostración.",
          concept: "prototipo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-1-e2",
          prompt: "¿Por qué conviene un prototipo de papel al principio?",
          options: [
            "Porque dura más que el código",
            "Porque es más lindo que una pantalla",
            "Porque reemplaza al sistema",
            "Porque es barato cambiarlo"
          ],
          correctIndex: 3,
          explanation: "Tachar una hoja lleva segundos. El error típico es arrancar con algo tan prolijo que duele cambiarlo.",
          concept: "prototipo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-1-e3",
          prompt: "La persona se traba en el segundo paso del prototipo. ¿Qué aprendiste?",
          options: [
            "Que ese paso no se entiende",
            "Que esa persona no sirve para probar",
            "Que hay que escribir un manual más largo",
            "Que hay que decirle antes dónde tocar"
          ],
          correctIndex: 0,
          explanation: "Se trabó el diseño, no ella. El error típico es ayudarla enseguida y perder la información.",
          concept: "prototipo",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-acompanar-1-e4",
          prompt: "Ordená una prueba con un prototipo de papel:",
          steps: [
            "Dibujar las pantallas en hojas",
            "Darle una tarea a una persona",
            "Mirar dónde se traba, sin ayudar",
            "Corregir las hojas con lo que viste"
          ],
          explanation: "Se dibuja, se prueba, se mira y se corrige. El error típico es ayudar apenas alguien duda.",
          concept: "prototipo",
          requires: []
        }
      ]
    },
    {
      id: "req-acompanar-2",
      title: "Seguir el hilo",
      summary: "La trazabilidad une cada requerimiento con lo que lo cumple y con su prueba.",
      cards: [
        {
          title: "De punta a punta",
          text: "De cada requerimiento se puede llegar a la parte que lo hace y a la prueba que lo comprueba. Y también al revés.",
          visual: "trace-links",
          teaches: ["trazabilidad"]
        },
        {
          title: "Para qué sirve",
          text: "Si cambia R4, sabés qué tocar y qué volver a probar. Si una pantalla no lleva a ningún requerimiento, preguntá por qué existe.",
          teaches: ["trazabilidad"]
        },
        {
          title: "Una tabla alcanza",
          text: "No hace falta una herramienta cara: una tabla con requerimiento, parte y prueba, siempre al día.",
          code: [
            "R1 reservar  pantalla 1  prueba 1",
            "R2 cancelar  pantalla 2  prueba 2",
            "R3 avisar    mensajes    ---"
          ],
          teaches: ["trazabilidad"]
        }
      ],
      soundscape: "network",
      difficulty: 397,
      exercises: [
        {
          kind: "mc",
          id: "req-acompanar-2-e1",
          prompt: "Una tabla une cada requerimiento con su parte y su prueba. Cambió la regla de cancelar. ¿Qué te dice la tabla?",
          options: [
            "Quién pidió el cambio y por qué",
            "Cuánto va a costar el cambio",
            "Qué partes y pruebas hay que revisar",
            "Qué piensa la gente de la regla"
          ],
          correctIndex: 2,
          explanation: "Se sigue el hilo desde la regla. El error típico es revisar de memoria y olvidar un lugar.",
          concept: "trazabilidad",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-2-e2",
          prompt: "Una pantalla no está unida a ningún requerimiento. ¿Qué puede ser?",
          options: [
            "Una pantalla más importante que las otras",
            "Un error de la persona que la usa",
            "Una prueba que salió bien",
            "Algo que nadie pidió, o un pedido sin anotar"
          ],
          correctIndex: 3,
          explanation: "Las dos cosas conviene aclararlas. El error típico es dejarla y no preguntar.",
          concept: "trazabilidad",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-acompanar-2-e3",
          prompt: "Completá qué falta para que el hilo llegue al final:",
          codeTemplate: [
            "Requerimiento: avisar un día antes",
            "Parte: mensajes automáticos",
            "___: turno del martes, aviso el lunes"
          ],
          blanks: [
            {
              options: ["Prueba", "Color", "Autor"],
              correctIndex: 0
            }
          ],
          explanation: "El hilo termina en algo que comprueba que se cumple. El error típico es darlo por hecho cuando está programado.",
          concept: "trazabilidad",
          requires: []
        }
      ]
    },
    {
      id: "req-acompanar-3",
      title: "¿Está bien? ¿Era esto?",
      summary: "Verificar es ver si cumple lo escrito; validar, si resuelve la necesidad.",
      cards: [
        {
          title: "Dos preguntas distintas",
          text: "Verificar: ¿hicimos lo que decía el papel? Validar: ¿lo que decía el papel era lo que hacía falta? Se puede cumplir una y no la otra.",
          visual: "need-to-feature",
          teaches: ["validar"]
        },
        {
          title: "Con gente real",
          text: "Para validar hace falta alguien que haga ese trabajo, con sus datos y su apuro. El equipo no puede validarse solo.",
          teaches: ["validar"]
        },
        {
          title: "Temprano y seguido",
          text: "No esperes al final. Cada porción que ya se usa es una oportunidad de validar.",
          teaches: ["validar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 398,
      exercises: [
        {
          kind: "mc",
          id: "req-acompanar-3-e1",
          prompt: "El sistema cumple todo lo escrito y la gente no lo usa porque no le resuelve nada. ¿Qué falló?",
          options: [
            "La verificación",
            "La validación",
            "La programación",
            "La cantidad de pruebas"
          ],
          correctIndex: 1,
          explanation: "Se hizo bien algo que no hacía falta. El error típico es creer que con cumplir el papel alcanza.",
          concept: "validar",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-3-e2",
          prompt: "¿Cuál de estas es una verificación?",
          options: [
            "Preguntar si el aviso les cambió el día",
            "Mirar si la gente lo usa",
            "Comprobar que avisa 24 horas antes",
            "Ver si bajaron las ausencias"
          ],
          correctIndex: 2,
          explanation: "Se compara con lo escrito. El error típico es confundirla con saber si sirvió.",
          concept: "validar",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-3-e3",
          prompt: "¿Quién tiene que participar para validar?",
          options: [
            "Alguien que hace ese trabajo todos los días",
            "Solo quien programó esa parte",
            "Alguien que nunca vio el sistema ni el tema",
            "Quien escribió los requerimientos"
          ],
          correctIndex: 0,
          explanation: "Es quien sabe si le sirve. El error típico es que el equipo se apruebe a sí mismo.",
          concept: "validar",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-acompanar-3-e4",
          prompt: "Completá con la palabra que corresponde:",
          codeTemplate: [
            "¿Hace lo que está escrito? Verificar",
            "¿Resuelve lo que la gente necesitaba? ___"
          ],
          blanks: [
            {
              options: ["Verificar", "Validar", "Programar"],
              correctIndex: 1
            }
          ],
          explanation: "Validar mira la necesidad, no el papel. El error típico es usar las dos palabras como si fueran la misma.",
          concept: "validar",
          requires: []
        }
      ]
    },
    {
      id: "req-acompanar-4",
      title: "Tropiezos frecuentes",
      summary: "Hay errores que se repiten en casi todos los proyectos.",
      cards: [
        {
          title: "Suponer en silencio",
          text: "\"Seguro que quieren...\" es la frase más cara de un proyecto. Una suposición anotada se puede preguntar; una callada se programa.",
          visual: "entropy-order",
          teaches: ["errores-requerimientos"]
        },
        {
          title: "Escribir para nadie",
          text: "Un documento de 80 páginas que nadie lee protege menos que dos páginas conversadas. Lo que importa es que se entienda.",
          teaches: ["errores-requerimientos"]
        },
        {
          title: "Creer que ya terminó",
          text: "Los requerimientos no se averiguan una sola vez. Se vuelven a mirar cada vez que se aprende algo.",
          teaches: ["errores-requerimientos"]
        }
      ],
      soundscape: "terminal",
      difficulty: 399,
      exercises: [
        {
          kind: "mc",
          id: "req-acompanar-4-e1",
          prompt: "Tenés una duda y la persona no contesta. Hay que seguir. ¿Qué hacés?",
          options: [
            "Elegir una opción y no decir nada",
            "Anotar qué supusiste y avisarle",
            "Parar todo el proyecto hasta que conteste",
            "Programar las dos opciones completas"
          ],
          correctIndex: 1,
          explanation: "Así se puede corregir a tiempo. El error típico es resolverlo en silencio y olvidar que era una suposición.",
          concept: "errores-requerimientos",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-4-e2",
          prompt: "¿Qué documento ayuda más?",
          options: [
            "Ochenta páginas que nadie abrió",
            "Una lista que solo entiende quien la hizo",
            "Ninguno: con recordar alcanza",
            "Dos páginas que todos leyeron y discutieron"
          ],
          correctIndex: 3,
          explanation: "Sirve lo que se usa. El error típico es medir la calidad por la cantidad de hojas.",
          concept: "errores-requerimientos",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-4-e3",
          prompt: "\"Los requerimientos ya se cerraron en marzo.\" ¿Qué riesgo hay en julio?",
          options: [
            "Seguir un plan que ya no sirve",
            "Que falte ponerles un número",
            "Que el documento quede muy corto",
            "Que el equipo sea más grande"
          ],
          correctIndex: 0,
          explanation: "En cuatro meses se aprendió y cambiaron cosas. El error típico es tratar la lista como si fuera intocable.",
          concept: "errores-requerimientos",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-acompanar-4-e4",
          prompt: "Completá para que la suposición no quede callada:",
          codeTemplate: ["Supusimos que se cobra en efectivo", "Próximo paso: ___"],
          blanks: [
            {
              options: [
                "preguntarle a la encargada",
                "programarlo así",
                "no contarlo todavía"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Una suposición anotada se puede confirmar. El error típico es programarla y olvidar que nadie la confirmó.",
          concept: "errores-requerimientos",
          requires: []
        }
      ]
    },
    {
      id: "req-acompanar-5",
      title: "Un caso completo",
      summary: "Una panadería que pierde pedidos: de la queja a la primera versión.",
      cards: [
        {
          title: "La queja",
          text: "\"Necesito una app\". Preguntando por qué: los pedidos se anotan en papelitos y se pierden dos por semana. Ese es el problema.",
          visual: "problem-breakdown",
          teaches: ["caso-completo"]
        },
        {
          title: "Lo que se escribe",
          text: "Una historia, sus criterios y una regla.",
          code: [
            "Como panadera",
            "quiero anotar cada pedido en un solo lugar",
            "para no perder ninguno",
            "- Se ve la lista de hoy",
            "- No se guarda sin teléfono",
            "Regla: los pedidos cierran a las 18"
          ],
          teaches: ["caso-completo"]
        },
        {
          title: "La primera versión",
          text: "Anotar, ver los de hoy y marcar entregado. Sin pagos ni fotos. Se mide lo mismo que dolía: pedidos perdidos por semana.",
          teaches: ["caso-completo"]
        }
      ],
      soundscape: "orbit",
      difficulty: 400,
      exercises: [
        {
          kind: "order_steps",
          id: "req-acompanar-5-e1",
          prompt: "Una panadera que pierde pedidos te pide una app. Ordená el camino:",
          steps: [
            "Preguntar por qué quiere una app",
            "Descubrir que se pierden papelitos",
            "Escribir la historia y sus criterios",
            "Entregar una versión que anota y lista pedidos",
            "Medir cuántos pedidos se pierden ahora"
          ],
          explanation: "Del pedido al problema, del problema a lo escrito, y al final comprobar si sirvió. El error típico es saltar de \"quiero una app\" a programarla.",
          concept: "caso-completo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-5-e2",
          prompt: "La panadera pide también una tienda con pagos. Todavía se pierden pedidos. ¿Qué respondés?",
          options: [
            "Lo hacemos primero, que es más grande",
            "Eso no se puede hacer nunca",
            "Lo anotamos y va después de resolver esto",
            "Hacemos las dos cosas a medias"
          ],
          correctIndex: 2,
          explanation: "Lo que duele va primero, y la idea no se pierde. El error típico es correr detrás de lo más llamativo.",
          concept: "caso-completo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-acompanar-5-e3",
          prompt: "Una panadera perdía dos pedidos por semana. Un mes después de usar el sistema pierde cero. ¿Qué confirmaste?",
          options: [
            "Que el código no tiene errores",
            "Que hay que agregar más pantallas",
            "Que hacía falta vender con pagos",
            "Que se resolvió la necesidad"
          ],
          correctIndex: 3,
          explanation: "Se midió justo lo que dolía. El error típico es dar por bueno el sistema solo porque anda.",
          concept: "caso-completo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-acompanar-5-e4",
          prompt: "Regla: \"los pedidos cierran a las 18\". Completá el ejemplo:",
          codeTemplate: [
            "Dado que son las 18:30",
            "Cuando alguien intenta hacer un pedido",
            "Entonces el sistema ___"
          ],
          blanks: [
            {
              options: [
                "lo guarda para hoy",
                "borra los anteriores",
                "avisa que cerró a las 18"
              ],
              correctIndex: 2
            }
          ],
          explanation: "La regla dice que cierran a las 18. El error típico es describir lo que haría el sistema si la regla no existiera.",
          concept: "caso-completo",
          requires: []
        }
      ]
    }
  ]
};
