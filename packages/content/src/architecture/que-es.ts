import type { Topic } from "@learn/shared";

/** Qué es una arquitectura */
export const arqQueEs: Topic = {
  id: "arq-que-es",
  title: "Qué es una arquitectura",
  description: "Las decisiones que después cuesta cambiar.",
  lessons: [
    {
      id: "arq-que-es-1",
      title: "Lo difícil de cambiar",
      summary: "La arquitectura son las decisiones grandes: qué partes hay y cómo se hablan.",
      cards: [
        {
          title: "Una casa",
          text: "Cambiar el color de una pared lleva una tarde. Mover el baño lleva meses. La arquitectura son las decisiones del segundo tipo.",
          visual: "parts-to-system",
          teaches: ["arquitectura"]
        },
        {
          title: "En un sistema",
          text: "Qué partes tiene, qué hace cada una, cómo se comunican y dónde se guardan los datos. Eso es su arquitectura.",
          teaches: ["arquitectura"]
        },
        {
          title: "Siempre hay una",
          text: "Aunque nadie la haya pensado, el sistema tiene partes y conexiones. La diferencia es si se eligió o si salió como pudo.",
          teaches: ["arquitectura"]
        }
      ],
      soundscape: "orbit",
      difficulty: 501,
      exercises: [
        {
          kind: "mc",
          id: "arq-que-es-1-e1",
          prompt: "¿Cuál de estas decisiones es de arquitectura?",
          options: [
            "Llamar total o suma a una variable",
            "Guardar los datos en cada teléfono o en internet",
            "Poner el botón de pagar a la derecha",
            "Mostrar los precios con dos decimales"
          ],
          correctIndex: 1,
          explanation: "Cambiarla después obliga a tocar medio sistema. El error típico es llamar arquitectura a cualquier detalle del código.",
          concept: "arquitectura",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-que-es-1-e2",
          prompt: "Un programa creció cinco años sin que nadie pensara su organización. ¿Qué se puede decir de su arquitectura?",
          options: [
            "No tiene, porque nadie la diseñó",
            "Es la mejor, porque salió sola",
            "Aparece cuando alguien la dibuja",
            "Existe, pero nadie la eligió"
          ],
          correctIndex: 3,
          explanation: "Hay partes y conexiones aunque no estén en ningún papel. El error típico es creer que sin documento no hay arquitectura.",
          concept: "arquitectura",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-que-es-1-e3",
          prompt: "Completá la decisión que más cuesta cambiar después:",
          codeTemplate: ["Fácil de cambiar: el texto de un botón", "Difícil de cambiar: ___"],
          blanks: [
            {
              options: [
                "el orden de una lista",
                "dónde viven los datos",
                "el nombre de una función"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Casi todo el sistema se apoya en dónde están los datos. El error típico es medir la dificultad por la cantidad de letras que se cambian.",
          concept: "arquitectura",
          requires: []
        }
      ]
    },
    {
      id: "arq-que-es-2",
      title: "Partes con nombre",
      summary: "Un módulo es una parte del sistema con una tarea clara.",
      cards: [
        {
          title: "Áreas de un hospital",
          text: "Guardia, laboratorio, farmacia. Cada una hace lo suyo y las otras le piden cosas. En un sistema, esas áreas son los módulos.",
          visual: "parts-to-system",
          teaches: ["modulo"]
        },
        {
          title: "Qué es un módulo",
          text: "Un grupo de código que trabaja para lo mismo y tiene un nombre: ventas, stock, avisos. Puede ser una clase o cientos de archivos.",
          teaches: ["modulo"]
        },
        {
          title: "Por qué partir",
          text: "Para entender una parte sin leer todo, para que varias personas trabajen a la vez y para que un cambio no llegue a todos lados.",
          teaches: ["modulo"]
        }
      ],
      soundscape: "machine",
      difficulty: 502,
      exercises: [
        {
          kind: "mc",
          id: "arq-que-es-2-e1",
          prompt: "Una tienda en línea. ¿Cuál es un buen módulo?",
          options: [
            "Envíos: calcula costos y sigue paquetes",
            "Números: todas las funciones con cuentas",
            "Varios: lo que no entró en otro lado",
            "Largas: las funciones de más de 50 líneas"
          ],
          correctIndex: 0,
          explanation: "Reúne lo que trabaja para lo mismo. El error típico es agrupar por parecido del código y no por tarea.",
          concept: "modulo",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-que-es-2-e2",
          prompt: "¿Para qué ayuda más partir un sistema en módulos?",
          options: [
            "Para que ocupe menos lugar en el disco",
            "Para que ningún módulo tenga errores",
            "Para cambiar una parte sin leer todo",
            "Para no tener que ponerle nombres"
          ],
          correctIndex: 2,
          explanation: "Cada parte se puede entender sola. El error típico es creer que partir hace desaparecer los errores.",
          concept: "modulo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-que-es-2-e3",
          prompt: "Un sistema para un club. Completá el módulo que falta:",
          codeTemplate: [
            "socios: altas, bajas y datos",
            "cuotas: cobros y vencimientos",
            "___: horarios y lugares de cada clase"
          ],
          blanks: [
            {
              options: ["actividades", "textos", "archivos"],
              correctIndex: 0
            }
          ],
          explanation: "El nombre dice de qué se ocupa. El error típico es usar un nombre general, donde después termina cayendo cualquier cosa.",
          concept: "modulo",
          requires: []
        }
      ]
    },
    {
      id: "arq-que-es-3",
      title: "Qué tan bien",
      summary: "Los atributos de calidad dicen cómo tiene que ser el sistema, no qué hace.",
      cards: [
        {
          title: "Los no funcionales, otra vez",
          text: "Ya los conocés: rápido, seguro, fácil de cambiar, que siga andando. Acá se llaman atributos de calidad y son los que deciden la arquitectura.",
          teaches: ["atributos-calidad"]
        },
        {
          title: "El mismo pedido, dos casas",
          text: "Una cabaña y un hospital tienen puertas y camas. Se construyen distinto porque uno tiene que funcionar aunque se corte la luz.",
          teaches: ["atributos-calidad"]
        },
        {
          title: "Con un número",
          text: "\"Que aguante mucha gente\" no alcanza. \"2.000 personas a la vez, respondiendo en menos de un segundo\" permite elegir y comprobar.",
          visual: "vague-to-clear",
          teaches: ["atributos-calidad"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 503,
      exercises: [
        {
          kind: "mc",
          id: "arq-que-es-3-e1",
          prompt: "Dos apps permiten mandar mensajes. Una es para 20 vecinos y otra para 20 millones. ¿Qué las hace distintas por dentro?",
          options: [
            "Lo que cada una permite hacer",
            "El tamaño de las letras del chat",
            "El idioma en que están los mensajes",
            "La cantidad de gente que tienen que aguantar"
          ],
          correctIndex: 3,
          explanation: "Hacen lo mismo con exigencias distintas. El error típico es pensar que la misma función pide la misma arquitectura.",
          concept: "atributos-calidad",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-que-es-3-e2",
          prompt: "¿Cuál es un atributo de calidad bien escrito?",
          options: [
            "El sistema tiene que ser muy confiable",
            "Si el sistema se cae, vuelve en 5 minutos",
            "El usuario puede cambiar su clave",
            "Que nunca haya ningún problema"
          ],
          correctIndex: 1,
          explanation: "Se puede comprobar. El error típico es escribir un deseo como \"muy confiable\", que no ayuda a elegir nada.",
          concept: "atributos-calidad",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-que-es-3-e3",
          prompt: "Completá el que sirve para decidir la arquitectura:",
          codeTemplate: ["Función: el paciente saca un turno", "Calidad: ___"],
          blanks: [
            {
              options: [
                "el paciente también lo puede cancelar",
                "el paciente ve el nombre del médico",
                "500 personas a la vez en menos de 2 s"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Dice con qué exigencia, no qué más se puede hacer. El error típico es agregar otra función y llamarla calidad.",
          concept: "atributos-calidad",
          requires: []
        }
      ]
    },
    {
      id: "arq-que-es-4",
      title: "Nada es gratis",
      summary: "Cada decisión mejora algo y empeora otra cosa.",
      cards: [
        {
          title: "Dar y pagar",
          text: "Guardar dos copias de los datos ayuda si una falla. También cuesta más y hay que mantenerlas iguales. Eso es un compromiso.",
          visual: "quality-tradeoff",
          teaches: ["compromiso", "atributos-calidad"]
        },
        {
          title: "La pregunta correcta",
          text: "No es \"¿cuál es la mejor?\", sino \"¿qué gano, qué pago, y qué me importa más acá?\". La respuesta cambia de un sistema a otro.",
          teaches: ["compromiso"]
        },
        {
          title: "Desconfiá del \"todo ventajas\"",
          text: "Si alguien te cuenta una decisión sin ninguna desventaja, todavía no la conoce bien. Buscala antes de elegir.",
          teaches: ["compromiso"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 504,
      exercises: [
        {
          kind: "mc",
          id: "arq-que-es-4-e1",
          prompt: "Pedir la clave y además un código del teléfono hace el ingreso más seguro. ¿Qué se paga?",
          options: [
            "Guarda menos datos",
            "Se vuelve menos seguro",
            "Es más incómodo de usar",
            "No se paga nada"
          ],
          correctIndex: 2,
          explanation: "Seguridad y comodidad suelen tirar para lados distintos. El error típico es mirar solo lo que se gana.",
          concept: "compromiso",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-que-es-4-e2",
          prompt: "Un compañero dice: \"esta herramienta es mejor en todo\". ¿Qué le preguntás?",
          options: [
            "Qué se vuelve más difícil con ella",
            "Quién más la está usando",
            "En qué año salió",
            "Cuánto tardó en aprenderla"
          ],
          correctIndex: 0,
          explanation: "Toda opción cuesta algo y conviene saberlo antes. El error típico es elegir por entusiasmo y descubrir el precio después.",
          concept: "compromiso",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-que-es-4-e3",
          prompt: "Completá lo que se paga:",
          codeTemplate: [
            "Decisión: guardar los datos en cada teléfono",
            "Se gana: funciona sin conexión",
            "Se paga: ___"
          ],
          blanks: [
            {
              options: [
                "anda más lento sin conexión",
                "hay que poner de acuerdo las copias",
                "no se puede guardar nada"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Si hay una copia en cada teléfono, pueden quedar distintas. El error típico es nombrar algo que la decisión justamente mejora.",
          concept: "compromiso",
          requires: []
        }
      ]
    },
    {
      id: "arq-que-es-5",
      title: "Dibujarla",
      summary: "Un buen dibujo muestra las partes y qué viaja entre ellas, con el detalle justo.",
      cards: [
        {
          title: "Como un mapa con zoom",
          text: "Primero el sistema entero y quién lo usa. Después sus partes grandes. Después, una parte por dentro. Un dibujo por cada nivel.",
          visual: "nested-subsystems",
          teaches: ["diagrama-arquitectura"]
        },
        {
          title: "Cada flecha dice algo",
          text: "Una flecha sin texto no explica nada. \"Pide los turnos del día\" sí. Y todas las cajas de un dibujo son del mismo nivel.",
          teaches: ["diagrama-arquitectura"]
        },
        {
          title: "Para quién es",
          text: "A quien paga le sirve el primero. A quien programa, el segundo y el tercero. Un solo dibujo con todo no le sirve a nadie.",
          teaches: ["diagrama-arquitectura"]
        }
      ],
      soundscape: "network",
      difficulty: 505,
      exercises: [
        {
          kind: "mc",
          id: "arq-que-es-5-e1",
          prompt: "¿Qué texto es más útil en una flecha entre \"tienda\" y \"stock\"?",
          options: [
            "Conexión entre las dos partes",
            "Pregunta cuántas unidades quedan",
            "La tienda y su stock",
            "Esto va antes que lo demás"
          ],
          correctIndex: 1,
          explanation: "Dice qué viaja y para qué. El error típico es dejar la flecha muda y que cada uno imagine algo.",
          concept: "diagrama-arquitectura",
          requires: []
        },
        {
          kind: "order_steps",
          id: "arq-que-es-5-e2",
          prompt: "Ordená los dibujos, del más lejano al más cercano:",
          steps: [
            "El sistema y las personas que lo usan",
            "Las partes grandes del sistema",
            "Las clases de una de esas partes"
          ],
          explanation: "Es como acercarse en un mapa. El error típico es empezar por las clases y que nadie vea el conjunto.",
          concept: "diagrama-arquitectura",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-que-es-5-e3",
          prompt: "Un dibujo mezcla personas, módulos, clases y variables. ¿Cuál es el problema?",
          options: [
            "Le faltan colores",
            "Tiene muy pocas cajas",
            "Debería ser un texto",
            "Junta niveles de detalle distintos"
          ],
          correctIndex: 3,
          explanation: "No se sabe si mirar de lejos o de cerca. El error típico es querer meter todo en una sola lámina.",
          concept: "diagrama-arquitectura",
          requires: []
        }
      ]
    }
  ]
};
