import type { Topic } from "@learn/shared";

/** Un programa o varios */
export const estilos: Topic = {
  id: "arq-estilos",
  title: "Un programa o varios",
  description: "Cuándo tener todo junto y cuándo separar.",
  lessons: [
    {
      id: "arq-estilos-1",
      title: "Todo en un programa",
      summary: "Un monolito es un sistema que se arma y se instala como una sola pieza.",
      cards: [
        {
          title: "Una casa con todo",
          text: "Cocina, baño y dormitorio bajo un mismo techo. Ir de uno a otro es rápido. Eso es un monolito, y no es una mala palabra.",
          visual: "monolith-split",
          teaches: ["monolito", "microservicios"]
        },
        {
          title: "Lo bueno",
          text: "Un solo programa para instalar y probar. Los módulos se llaman directo, sin red. Una transacción puede abarcar todo.",
          teaches: ["monolito"]
        },
        {
          title: "Lo que cuesta",
          text: "Para cambiar una parte se instala todo de nuevo. Si un módulo necesita diez máquinas, van diez copias del programa entero.",
          teaches: ["monolito"]
        }
      ],
      soundscape: "machine",
      difficulty: 431,
      exercises: [
        {
          kind: "mc",
          id: "arq-estilos-1-e1",
          prompt: "Un equipo de tres personas arranca una app para clínicas. ¿Por qué suele convenir un monolito?",
          options: [
            "Es más simple de instalar y de probar",
            "Porque nunca va a tener errores",
            "Porque no necesita módulos adentro",
            "Porque aguanta cualquier cantidad de gente"
          ],
          correctIndex: 0,
          explanation: "Con poca gente, la simplicidad vale mucho. El error típico es descartarlo porque suena anticuado.",
          concept: "monolito",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-estilos-1-e2",
          prompt: "¿Qué desventaja tiene cambiar una sola línea en un monolito?",
          options: [
            "Hay que reescribir todos los módulos",
            "La línea se copia en cada módulo",
            "Hay que volver a instalar todo el programa",
            "No se puede: está todo unido"
          ],
          correctIndex: 2,
          explanation: "Se instala como una pieza. El error típico es confundir instalar todo con cambiar todo.",
          concept: "monolito",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-estilos-1-e3",
          prompt: "Completá según el estilo:",
          codeTemplate: [
            "Un solo programa para instalar: ___",
            "Los módulos se llaman sin pasar por la red"
          ],
          blanks: [
            {
              options: ["monolito", "servicios separados", "cliente"],
              correctIndex: 0
            }
          ],
          explanation: "Todo viaja junto. El error típico es pensar que monolito quiere decir desordenado.",
          concept: "monolito",
          requires: []
        }
      ]
    },
    {
      id: "arq-estilos-2",
      title: "Junto pero ordenado",
      summary: "Un monolito modular tiene un solo programa y puertas claras por dentro.",
      cards: [
        {
          title: "Departamentos en un edificio",
          text: "Un edificio con departamentos, cada uno con su puerta. Un solo edificio, pero nadie entra a la cocina del vecino.",
          visual: "coupling-change",
          teaches: ["monolito-modular"]
        },
        {
          title: "Las reglas de convivencia",
          text: "Cada módulo ofrece su interfaz, cuida sus propios datos y no toca las tablas de otro. Le pide.",
          teaches: ["monolito-modular"]
        },
        {
          title: "Deja la puerta abierta",
          text: "Si un día hace falta sacar un módulo a otro programa, ya tiene bordes claros. Con todo mezclado, primero hay que desenredar.",
          teaches: ["monolito-modular"]
        }
      ],
      soundscape: "memory",
      difficulty: 432,
      exercises: [
        {
          kind: "mc",
          id: "arq-estilos-2-e1",
          prompt: "El módulo de envíos necesita la dirección de un cliente. ¿Cómo la consigue en un monolito modular?",
          options: [
            "Lee la tabla de clientes directamente",
            "Guarda su propia lista de clientes",
            "Le pregunta otra vez a la persona",
            "Se la pide al módulo de clientes"
          ],
          correctIndex: 3,
          explanation: "Usa la puerta, no entra a la cocina. El error típico es leer la tabla ajena porque está al alcance de la mano.",
          concept: "monolito-modular",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-estilos-2-e2",
          prompt: "¿Qué diferencia a un monolito modular de uno desordenado?",
          options: [
            "La cantidad de máquinas",
            "Los límites entre sus partes",
            "El lenguaje en que está escrito",
            "La cantidad de personas que lo usan"
          ],
          correctIndex: 1,
          explanation: "Los dos son un solo programa. El error típico es creer que para ordenar hay que separar en varios programas.",
          concept: "monolito-modular",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-estilos-2-e3",
          prompt: "Completá la regla que evita que los módulos se enreden:",
          codeTemplate: ["Cada módulo cuida sus tablas", "Para usar datos de otro, ___"],
          blanks: [
            {
              options: ["lee sus tablas", "los copia una vez", "se los pide por su interfaz"],
              correctIndex: 2
            }
          ],
          explanation: "Así cada uno puede cambiar por dentro. El error típico es leer la tabla del otro \"solo esta vez\".",
          concept: "monolito-modular",
          requires: []
        }
      ]
    },
    {
      id: "arq-estilos-3",
      title: "Programas separados",
      summary: "Los microservicios son programas chicos que se instalan aparte y se hablan por la red.",
      cards: [
        {
          title: "Cada uno con su casa",
          text: "Ventas, stock y envíos son programas distintos, cada uno con sus datos. Se pueden cambiar e instalar por separado.",
          visual: "monolith-split",
          teaches: ["microservicios"]
        },
        {
          title: "Cuándo ayuda",
          text: "Con muchos equipos que se pisan al instalar, o cuando una parte necesita muchísima más fuerza que el resto.",
          teaches: ["microservicios"]
        },
        {
          title: "\"Micro\" confunde",
          text: "No importa cuántas líneas tiene. Importa que se ocupe de un tema completo y pueda cambiar sin esperar a los demás.",
          teaches: ["microservicios"]
        }
      ],
      soundscape: "network",
      difficulty: 433,
      exercises: [
        {
          kind: "mc",
          id: "arq-estilos-3-e1",
          prompt: "Quince equipos trabajan en el mismo programa y para instalar tienen que esperarse todos. ¿Qué ganarían con servicios separados?",
          options: [
            "Los equipos dejan de tener que hablarse",
            "Desaparecen los errores entre partes",
            "Cada equipo instala cuando está listo",
            "Hace falta menos trabajo en total"
          ],
          correctIndex: 2,
          explanation: "La independencia para instalar es la gran ganancia. El error típico es esperar menos trabajo: suele haber más.",
          concept: "microservicios",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-estilos-3-e2",
          prompt: "Dos servicios que siempre hay que cambiar e instalar juntos. ¿Qué indica?",
          options: [
            "Que están mal separados",
            "Que son muy pequeños",
            "Que funcionan muy bien",
            "Que falta un tercero"
          ],
          correctIndex: 0,
          explanation: "Son uno solo con una red en el medio. El error típico es separarlos por tamaño y no por tema.",
          concept: "microservicios",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-estilos-3-e3",
          prompt: "Completá qué cosa tiene cada servicio para sí:",
          codeTemplate: [
            "Servicio ventas: su programa y ___",
            "Servicio stock: su programa y ___"
          ],
          blanks: [
            {
              options: ["los datos de todos", "sus datos", "la misma tabla"],
              correctIndex: 1
            },
            {
              options: ["sus datos", "los datos de todos", "la misma tabla"],
              correctIndex: 0
            }
          ],
          explanation: "Si comparten la tabla, un cambio de uno rompe al otro. El error típico es separar los programas y dejar los datos juntos.",
          concept: "microservicios",
          requires: []
        }
      ]
    },
    {
      id: "arq-estilos-4",
      title: "La red cobra",
      summary: "Llamar por la red es lento, puede fallar y obliga a decidir qué hacer.",
      cards: [
        {
          title: "Del pasillo a la avenida",
          text: "Hablar con alguien en tu cuarto es seguro y rápido. Por teléfono se puede cortar. Separar programas cambia el cuarto por el teléfono.",
          visual: "retry-wait",
          teaches: ["costo-red", "reintentos"]
        },
        {
          title: "Los números se suman",
          text: "Una llamada dentro del programa casi no tarda. Por la red son milésimas de segundo cada una, y si se encadenan se acumulan.",
          code: [
            "INICIO",
            "  llamadas <- 8",
            "  cadaUna <- 50",
            "  ESCRIBIR llamadas * cadaUna, \" milésimas\"",
            "FIN"
          ],
          output: ["400 milésimas"],
          teaches: ["costo-red"]
        },
        {
          title: "Fallas a medias",
          text: "Dentro de un programa, o anda todo o no anda nada. Con la red, un servicio puede estar caído y los demás no. Hay que pensar cada caso.",
          teaches: ["costo-red"]
        }
      ],
      soundscape: "engine",
      difficulty: 434,
      exercises: [
        {
          kind: "predict_output",
          id: "arq-estilos-4-e1",
          prompt: "Una pantalla hace 6 llamadas, una después de la otra, de 30 milésimas cada una. ¿Cuánto espera?",
          code: [
            "INICIO",
            "  total <- 0",
            "  PARA i <- 1 HASTA 6 HACER",
            "    total <- total + 30",
            "  FIN PARA",
            "  ESCRIBIR total",
            "FIN"
          ],
          acceptedOutputs: ["180"],
          explanation: "Una espera a la otra, así que se suman. El error típico es pensar que tarda lo que una sola: eso pasaría si se hicieran a la vez.",
          concept: "costo-red",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "arq-estilos-4-e2",
          prompt: "El servicio de recomendaciones está caído. ¿Qué debería pasar con la tienda?",
          options: [
            "Cerrarse hasta que vuelva",
            "Vender igual, sin mostrar recomendaciones",
            "Mostrar un error en cada compra",
            "Esperar sin límite la respuesta"
          ],
          correctIndex: 1,
          explanation: "Lo secundario no debería frenar lo principal. El error típico es no pensar qué hacer cuando un servicio no contesta.",
          concept: "costo-red",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-estilos-4-e3",
          prompt: "¿Qué tiene de nuevo una llamada por la red, comparada con una dentro del programa?",
          options: [
            "Puede devolver un valor",
            "Puede recibir datos",
            "Puede hacerse más de una vez",
            "Puede no llegar o no volver"
          ],
          correctIndex: 3,
          explanation: "Lo demás ya pasaba antes. El error típico es escribirla como si fuera una llamada común, sin pensar en el corte.",
          concept: "costo-red",
          requires: []
        }
      ]
    },
    {
      id: "arq-estilos-5",
      title: "¿Cuándo separar?",
      summary: "Se separa por una razón concreta, no por moda.",
      cards: [
        {
          title: "Preguntas antes de separar",
          text: "¿Qué problema tenemos hoy? ¿Se arregla ordenando adentro? ¿Tenemos gente para cuidar varios programas funcionando?",
          visual: "quality-tradeoff",
          teaches: ["cuando-separar"]
        },
        {
          title: "Buenas razones",
          text: "Una parte necesita mucha más fuerza. Equipos que se frenan. Algo que tiene que seguir andando aunque lo demás se caiga.",
          teaches: ["cuando-separar"]
        },
        {
          title: "Malas razones",
          text: "\"Las empresas grandes lo hacen.\" \"El código está desordenado.\" Lo desordenado, separado, es desorden con una red en el medio.",
          teaches: ["cuando-separar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 435,
      exercises: [
        {
          kind: "mc",
          id: "arq-estilos-5-e1",
          prompt: "¿Cuál es una buena razón para sacar un módulo a su propio programa?",
          options: [
            "Procesa videos y frena a todo lo demás",
            "El código está muy desordenado",
            "Lo leyeron en una nota sobre una empresa",
            "Tiene un nombre muy largo"
          ],
          correctIndex: 0,
          explanation: "Necesita otras máquinas y molesta al resto. El error típico es separar para ordenar: eso se hace primero, adentro.",
          concept: "cuando-separar",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-estilos-5-e2",
          prompt: "Un equipo de 4 personas tiene 30 servicios y casi no llega a hacer nada nuevo. ¿Qué conviene mirar?",
          options: [
            "Agregar servicios más chicos todavía",
            "Pasar a 60 para repartir mejor",
            "Volver a juntar los que cambian juntos",
            "Que cada persona cuide 30 servicios"
          ],
          correctIndex: 2,
          explanation: "Cuidar tantos programas se come el tiempo. El error típico es creer que separar es un camino sin vuelta.",
          concept: "cuando-separar",
          requires: []
        },
        {
          kind: "order_steps",
          id: "arq-estilos-5-e3",
          prompt: "Ordená un camino prudente:",
          steps: [
            "Arrancar con un solo programa",
            "Marcar bien los límites entre módulos",
            "Encontrar cuál molesta de verdad",
            "Separar solo ese"
          ],
          explanation: "Primero orden, después evidencia y al final la separación. El error típico es separar todo el primer día, antes de saber qué molesta.",
          concept: "cuando-separar",
          requires: []
        }
      ]
    }
  ]
};
