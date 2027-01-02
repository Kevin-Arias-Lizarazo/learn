import type { Topic } from "@learn/shared";

/** Decidir y cambiar */
export const decidir: Topic = {
  id: "arq-decidir",
  title: "Decidir y cambiar",
  description: "De los requerimientos a un sistema que evoluciona.",
  lessons: [
    {
      id: "arq-decidir-1",
      title: "Leer los requerimientos",
      summary: "Los que deciden la arquitectura son pocos: hay que encontrarlos.",
      cards: [
        {
          title: "No todos pesan igual",
          text: "\"El botón es verde\" no cambia la arquitectura. \"Tiene que andar sin internet\" la cambia entera. Buscá los del segundo tipo.",
          visual: "need-to-feature",
          teaches: ["requerimiento-arquitectura"]
        },
        {
          title: "Dónde mirar",
          text: "Cuánta gente, qué tan rápido, qué no se puede perder, con qué otros sistemas habla, qué va a cambiar seguido y cuánta gente lo va a cuidar.",
          teaches: ["requerimiento-arquitectura"]
        },
        {
          title: "De ahí, las partes",
          text: "\"Los médicos escriben la ficha en zonas sin señal\" lleva a guardar en el teléfono y poner de acuerdo las copias después. Una frase decidió media arquitectura.",
          teaches: ["requerimiento-arquitectura"]
        }
      ],
      soundscape: "orbit",
      difficulty: 546,
      exercises: [
        {
          kind: "mc",
          id: "arq-decidir-1-e1",
          prompt: "¿Cuál de estos requerimientos pesa más en la arquitectura?",
          options: [
            "El logo va arriba a la izquierda",
            "Tiene que funcionar sin conexión",
            "Los nombres se muestran en mayúscula",
            "La lista se ordena por fecha"
          ],
          correctIndex: 1,
          explanation: "Define dónde viven los datos y cómo se ponen de acuerdo. El error típico es tratar todos los requerimientos como iguales.",
          concept: "requerimiento-arquitectura",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-decidir-1-e2",
          prompt: "Completá qué parte aparece por este requerimiento:",
          codeTemplate: ["\"Mandar 50.000 avisos sin frenar las ventas\"", "Hace falta: ___"],
          blanks: [
            {
              options: ["una cola de mensajes", "una pantalla nueva", "un botón más grande"],
              correctIndex: 0
            }
          ],
          explanation: "Los avisos esperan ahí y las ventas siguen. El error típico es mandarlos en el momento y dejar a todos esperando.",
          concept: "requerimiento-arquitectura",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-1-e3",
          prompt: "\"El precio lo cambia cada semana una empresa externa.\" ¿Qué te sugiere?",
          options: [
            "Escribir los precios en el código",
            "Copiar los precios a mano",
            "No mostrar ningún precio",
            "Poner un contrato delante de esa empresa"
          ],
          correctIndex: 3,
          explanation: "Algo que cambia y no controlás se aísla. El error típico es usarla directo desde todos lados.",
          concept: "requerimiento-arquitectura",
          requires: []
        }
      ]
    },
    {
      id: "arq-decidir-2",
      title: "Anotar el porqué",
      summary: "Un registro de decisión guarda qué se eligió, por qué y qué se descartó.",
      cards: [
        {
          title: "Dentro de dos años",
          text: "Alguien va a preguntar \"¿por qué está así?\". Si no quedó escrito, o nadie se anima a tocarlo, o lo tocan sin saber qué cuidaba.",
          visual: "quality-tradeoff",
          teaches: ["registro-decision"]
        },
        {
          title: "Media página",
          text: "Contexto, decisión, qué se descartó y qué consecuencias trae. Corto y con fecha.",
          code: [
            "Decisión 4: un solo programa",
            "Contexto: 3 personas, 200 clientes",
            "Descartamos: servicios separados",
            "Consecuencia: se instala todo junto",
            "Revisar si: pasamos de 10 personas"
          ],
          teaches: ["registro-decision"]
        },
        {
          title: "No se borran",
          text: "Si la decisión cambia, se escribe otra que reemplaza a la anterior. La vieja queda: cuenta la historia.",
          teaches: ["registro-decision"]
        }
      ],
      soundscape: "memory",
      difficulty: 547,
      exercises: [
        {
          kind: "mc",
          id: "arq-decidir-2-e1",
          prompt: "¿Qué parte de un registro de decisión es más difícil de reconstruir después?",
          options: [
            "Por qué se eligió",
            "Qué se eligió",
            "En qué archivo está",
            "Cómo se llama el sistema"
          ],
          correctIndex: 0,
          explanation: "Lo que se eligió se ve en el sistema; el motivo, no. El error típico es anotar solo el resultado.",
          concept: "registro-decision",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-2-e2",
          prompt: "La decisión 4 ya no sirve. ¿Qué se hace con el registro?",
          options: [
            "Se borra la decisión 4",
            "Se corrige el texto de la 4",
            "Se escribe otra que la reemplaza",
            "Se deja todo como está"
          ],
          correctIndex: 2,
          explanation: "Queda la historia completa. El error típico es editar la vieja y perder qué se pensaba antes.",
          concept: "registro-decision",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-decidir-2-e3",
          prompt: "Completá la línea que avisa cuándo volver a pensarlo:",
          codeTemplate: [
            "Decisión: guardar las fotos en el servidor",
            "Consecuencia: el disco se va a llenar",
            "___: haya más de 100.000 fotos"
          ],
          blanks: [
            {
              options: ["Nunca cambiar aunque", "Olvidar cuando", "Revisar cuando"],
              correctIndex: 2
            }
          ],
          explanation: "Dice qué señal reabre la decisión. El error típico es escribirla como si fuera para siempre.",
          concept: "registro-decision",
          requires: []
        }
      ]
    },
    {
      id: "arq-decidir-3",
      title: "Lo más simple que alcance",
      summary: "Se empieza con lo mínimo que cumple lo que hoy hace falta.",
      cards: [
        {
          title: "No construyas un puerto",
          text: "Para una canoa no hace falta un puerto con grúas. Cada pieza que agregás hay que entenderla, instalarla y cuidarla.",
          visual: "minimum-slice",
          teaches: ["empezar-simple"]
        },
        {
          title: "Simple no es descuidado",
          text: "Un programa con módulos claros, una base y respaldos. Es poco, pero está ordenado y se puede hacer crecer.",
          teaches: ["empezar-simple"]
        },
        {
          title: "Esperar para decidir",
          text: "Hay decisiones que se pueden dejar para cuando sepas más. Un contrato en el lugar justo te compra ese tiempo.",
          teaches: ["empezar-simple"]
        }
      ],
      soundscape: "engine",
      difficulty: 548,
      exercises: [
        {
          kind: "mc",
          id: "arq-decidir-3-e1",
          prompt: "Una biblioteca de barrio con 300 socios pide un sistema. ¿Con qué empezás?",
          options: [
            "Doce servicios con colas entre ellos",
            "Una planilla sin copias de seguridad",
            "Tres bases de datos en tres países",
            "Un programa con módulos, una base y respaldos"
          ],
          correctIndex: 3,
          explanation: "Alcanza y se puede cuidar. El error típico es irse a un extremo: demasiado, o tan poco que se pierden datos.",
          concept: "empezar-simple",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-3-e2",
          prompt: "\"Pongamos una caché por si algún día hay mucha gente.\" Hoy hay 40 usuarios y todo es rápido. ¿Qué respondés?",
          options: [
            "Pongamos dos, por las dudas",
            "Esperemos a que haga falta",
            "Pongamos una y no la usemos",
            "Saquemos también la base"
          ],
          correctIndex: 1,
          explanation: "Trae trabajo y datos viejos sin resolver nada de hoy. El error típico es pagar hoy por un problema imaginado.",
          concept: "empezar-simple",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-3-e3",
          prompt: "No sabés qué servicio de mensajes vas a usar. ¿Cómo seguís sin frenarte?",
          options: [
            "Elegís uno al azar y lo usás en todos lados",
            "Parás hasta que alguien decida",
            "Con un contrato \"avisar\" y una versión de prueba",
            "Sacás los avisos del sistema"
          ],
          correctIndex: 2,
          explanation: "Decidís más tarde sin rehacer nada. El error típico es quedar atado al primero que apareció.",
          concept: "empezar-simple",
          requires: []
        },
        {
          kind: "order_steps",
          id: "arq-decidir-3-e4",
          prompt: "Ordená cómo crece un sistema con prudencia:",
          steps: [
            "Hacer lo mínimo que hoy sirve",
            "Medir cómo se usa",
            "Encontrar qué parte no da más",
            "Reforzar esa parte"
          ],
          explanation: "Se agrega después de medir. El error típico es reforzar por intuición la parte que no era.",
          concept: "empezar-simple",
          requires: []
        }
      ]
    },
    {
      id: "arq-decidir-4",
      title: "Deuda técnica",
      summary: "Los atajos se pagan después, con interés.",
      cards: [
        {
          title: "Un préstamo",
          text: "Copiar y pegar para llegar a tiempo es pedir prestado. Después, cada cambio cuesta un poco más. Eso es el interés.",
          visual: "entropy-order",
          teaches: ["deuda-tecnica"]
        },
        {
          title: "A veces conviene",
          text: "Pedir prestado no está mal si sabés que lo hiciste, por qué, y cuándo lo vas a devolver. Lo malo es no anotarlo.",
          teaches: ["deuda-tecnica"]
        },
        {
          title: "Pagar de a poco",
          text: "Parar seis meses para rehacer todo casi nunca sale bien. Se mejora la parte que estás por tocar, cada vez que la tocás.",
          teaches: ["deuda-tecnica"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 549,
      exercises: [
        {
          kind: "mc",
          id: "arq-decidir-4-e1",
          prompt: "¿Cuál es el \"interés\" de la deuda técnica?",
          options: [
            "Que cada cambio nuevo lleva más trabajo",
            "Que hay que pagar una multa al banco",
            "Que el sistema se vuelve más rápido",
            "Que los usuarios piden menos cosas"
          ],
          correctIndex: 0,
          explanation: "Se paga de a poco, en tiempo. El error típico es no verlo porque nunca llega una factura.",
          concept: "deuda-tecnica",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-4-e2",
          prompt: "Hay que entregar mañana y copiás un cálculo en vez de compartirlo. ¿Qué lo vuelve una deuda sana?",
          options: [
            "No contárselo a nadie del equipo",
            "Anotarlo y ponerle fecha para arreglarlo",
            "Copiarlo en otros tres lugares",
            "Decir que siempre se hizo así"
          ],
          correctIndex: 1,
          explanation: "Se sabe qué se debe. El error típico es dejarlo sin anotar: a los tres meses nadie recuerda que era un atajo.",
          concept: "deuda-tecnica",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-4-e3",
          prompt: "El módulo de ventas está enredado y mañana hay que cambiarlo. ¿Cuándo conviene ordenarlo?",
          options: [
            "Nunca, si todavía funciona",
            "Todo el sistema, antes de seguir",
            "Solo cuando alguien se queje",
            "Ahora, la parte que hay que tocar"
          ],
          correctIndex: 3,
          explanation: "Se ordena lo que te va a servir ya. El error típico es elegir entre no tocar nada y rehacer todo.",
          concept: "deuda-tecnica",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-decidir-4-e4",
          prompt: "Completá la nota que hace visible la deuda:",
          codeTemplate: [
            "Atajo: el descuento está copiado en 2 lugares",
            "Riesgo: que se cambie en uno solo",
            "Arreglo: ___"
          ],
          blanks: [
            {
              options: ["ya se verá", "juntarlo en un módulo, en mayo", "no contarlo"],
              correctIndex: 1
            }
          ],
          explanation: "Dice qué hacer y cuándo. El error típico es dejar el arreglo sin fecha, que es lo mismo que no hacerlo.",
          concept: "deuda-tecnica",
          requires: []
        }
      ]
    },
    {
      id: "arq-decidir-5",
      title: "Diseñar un sistema de turnos",
      summary: "Del pedido a las partes, con un motivo para cada una.",
      cards: [
        {
          title: "El pedido",
          text: "Diez clínicas, 5.000 pacientes, turnos desde el teléfono, un aviso el día anterior y ningún turno perdido. Un equipo de cuatro.",
          visual: "problem-breakdown",
          teaches: ["disenar-arquitectura"]
        },
        {
          title: "Las decisiones",
          text: "Cada línea tiene su porqué. Si no se lo encontrás, sacala.",
          code: [
            "Un programa con módulos: somos cuatro",
            "Capas: las reglas se prueban solas",
            "Base con réplica y respaldo: no perder turnos",
            "Cola para avisos: no frenar a nadie",
            "Contrato \"avisar\": puede cambiar la empresa"
          ],
          teaches: ["disenar-arquitectura"]
        },
        {
          title: "Y lo que no",
          text: "Sin servicios separados, sin caché, sin varias bases. Quedan anotados junto con la señal que haría volver a pensarlo.",
          visual: "layers-call",
          teaches: ["disenar-arquitectura"]
        },
        {
          title: "Lo que construiste",
          text: "Empezaste con un ESCRIBIR y ahora diseñás sistemas. Cada herramienta sirve para algo, y ninguna reemplaza a la pregunta de siempre: ¿qué necesita la gente?",
          teaches: ["disenar-arquitectura"]
        }
      ],
      soundscape: "orbit",
      difficulty: 550,
      exercises: [
        {
          kind: "mc",
          id: "arq-decidir-5-e1",
          prompt: "En un sistema de turnos para diez clínicas, ¿qué cuida que no haya dos pacientes a la misma hora?",
          options: [
            "Una regla del servidor, al guardar el turno",
            "Un control en la pantalla del paciente",
            "La cola donde esperan los avisos",
            "La réplica que copia la base"
          ],
          correctIndex: 0,
          explanation: "El servidor recibe todos los pedidos y rechaza el segundo. El error típico es controlarlo solo en el teléfono: dos personas pueden tocar a la vez.",
          concept: "disenar-arquitectura",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-decidir-5-e2",
          prompt: "Los avisos de turnos salen por una cola. Se cae la empresa de mensajes por una hora. ¿Qué pasa?",
          options: [
            "No se pueden sacar turnos por una hora",
            "Se pierden los avisos de esa hora",
            "Los turnos siguen y los avisos salen después",
            "Se borran los turnos de mañana"
          ],
          correctIndex: 2,
          explanation: "La cola guarda lo pendiente. El error típico es creer que toda pieza caída detiene al sistema.",
          concept: "disenar-arquitectura",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-decidir-5-e3",
          prompt: "Completá el motivo de la decisión:",
          codeTemplate: ["Decisión: un solo programa con módulos", "Porque: ___"],
          blanks: [
            {
              options: [
                "el equipo es chico",
                "es lo que está de moda",
                "así no hay que probarlo"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Con poca gente conviene cuidar un solo programa. El error típico es elegir un estilo sin mirar quién lo va a mantener.",
          concept: "disenar-arquitectura",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-decidir-5-e4",
          prompt: "Dos pedidos por el mismo horario llegan uno detrás del otro. ¿Qué muestra?",
          code: [
            "CLASE Agenda",
            "  tomados <- CONJUNTO()",
            "  ACCION pedir(hora)",
            "    SI TIENE(tomados, hora) ENTONCES",
            "      RETORNAR \"ocupado\"",
            "    FIN SI",
            "    AGREGAR(tomados, hora)",
            "    RETORNAR \"listo\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  agenda <- NUEVO Agenda()",
            "  a <- agenda.pedir(\"10:00\")",
            "  b <- agenda.pedir(\"10:00\")",
            "  ESCRIBIR a, \" y \", b",
            "FIN"
          ],
          acceptedOutputs: ["listo y ocupado"],
          explanation: "El primero lo toma y el segundo lo encuentra tomado. El error típico es responder \"listo y listo\", que es justo lo que la regla evita.",
          concept: "disenar-arquitectura",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "agregar-dato",
            "clave-ausente",
            "conjunto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar"
          ]
        }
      ]
    }
  ]
};
