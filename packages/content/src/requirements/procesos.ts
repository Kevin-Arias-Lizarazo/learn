import type { Topic } from "@learn/shared";

/** Mapas de procesos */
export const reqProcesos: Topic = {
  id: "req-procesos",
  title: "Mapas de procesos",
  description: "Dibujar cómo se hace un trabajo.",
  lessons: [
    {
      id: "req-procesos-1",
      title: "Todo trabajo es un proceso",
      summary: "Un proceso es una serie de pasos que convierte un pedido en un resultado.",
      cards: [
        {
          title: "Del pedido al resultado",
          text: "Alguien pide, pasan cosas y hay un resultado. Alquilar un auto, dar un turno, arreglar un celular: todos son procesos.",
          visual: "input-process-output",
          teaches: ["proceso-negocio"]
        },
        {
          title: "Dónde empieza y dónde termina",
          text: "Antes de dibujar, acordá las dos puntas: \"empieza cuando llaman, termina cuando se entrega\". Sin puntas, el dibujo crece para siempre.",
          teaches: ["proceso-negocio"]
        },
        {
          title: "Para qué dibujarlo",
          text: "Con un dibujo, todos miran lo mismo. Aparecen pasos que nadie había contado y dos personas descubren que lo hacían distinto.",
          teaches: ["proceso-negocio"]
        }
      ],
      soundscape: "machine",
      difficulty: 426,
      exercises: [
        {
          kind: "mc",
          id: "req-procesos-1-e1",
          prompt: "¿Cuál es un proceso?",
          options: [
            "Una caja llena de pedidos",
            "Tomar un pedido y entregarlo",
            "El cartel con los precios",
            "La persona que entrega"
          ],
          correctIndex: 1,
          explanation: "Tiene pasos, un comienzo y un final. El error típico es nombrar una cosa o una persona que participa.",
          concept: "proceso-negocio",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-1-e2",
          prompt: "¿Qué conviene acordar antes de dibujar un proceso?",
          options: [
            "De qué color van las flechas",
            "Qué programa se va a construir",
            "Dónde empieza y dónde termina",
            "Quién dibuja más prolijo"
          ],
          correctIndex: 2,
          explanation: "Las puntas dicen qué entra en el dibujo. El error típico es empezar a dibujar y no saber cuándo parar.",
          concept: "proceso-negocio",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-procesos-1-e3",
          prompt: "Ordená el proceso de arreglar un celular:",
          steps: [
            "El cliente deja el celular",
            "La técnica busca la falla",
            "El cliente acepta el precio",
            "La técnica lo repara",
            "El cliente lo retira"
          ],
          explanation: "Sin saber la falla no hay precio, y sin acuerdo no se repara. El error típico es reparar antes de que acepten.",
          concept: "proceso-negocio",
          requires: []
        }
      ]
    },
    {
      id: "req-procesos-2",
      title: "Cuatro dibujos alcanzan",
      summary: "Con cuatro formas se puede dibujar casi cualquier proceso.",
      cards: [
        {
          title: "Las formas",
          text: "Círculo u óvalo: empieza o termina. Rectángulo: un paso. Rombo: una pregunta. Flecha: qué sigue.",
          visual: "process-shapes",
          teaches: ["simbolos-mapa"]
        },
        {
          title: "Un paso, un verbo",
          text: "Cada rectángulo empieza con un verbo: \"revisar pedido\", \"llamar al cliente\". Si dice solo \"pedido\", no se sabe qué se hace.",
          teaches: ["simbolos-mapa"]
        },
        {
          title: "Simple primero",
          text: "Hay notaciones con decenas de símbolos. Empezá con cuatro: un mapa que entiende la persona que hace el trabajo vale más que uno perfecto.",
          teaches: ["simbolos-mapa"]
        }
      ],
      soundscape: "memory",
      difficulty: 427,
      exercises: [
        {
          kind: "mc",
          id: "req-procesos-2-e1",
          prompt: "\"¿Hay stock?\" ¿Con qué forma se dibuja?",
          options: ["Un rombo", "Un óvalo", "Un rectángulo", "Una flecha"],
          correctIndex: 0,
          explanation: "Es una pregunta con más de una salida. El error típico es usar un rectángulo, que es para hacer algo.",
          concept: "simbolos-mapa",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-2-e2",
          prompt: "¿Cuál es un buen texto para un rectángulo?",
          options: [
            "El regalo",
            "Envolver el regalo",
            "¿Es un regalo?",
            "Regalos en general"
          ],
          correctIndex: 1,
          explanation: "Empieza con un verbo y dice qué se hace. El error típico es poner solo la cosa y no la acción.",
          concept: "simbolos-mapa",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-2-e3",
          prompt: "Tu mapa tiene 15 símbolos y la encargada no lo entiende. ¿Qué hacés?",
          options: [
            "Explicarle que ella no sabe leerlo",
            "Agregarle una hoja con los símbolos",
            "Mostrárselo solo a otros programadores",
            "Simplificarlo hasta que lo pueda corregir"
          ],
          correctIndex: 3,
          explanation: "Si no lo entiende, no te puede avisar qué está mal. El error típico es defender el dibujo en vez de su objetivo.",
          concept: "simbolos-mapa",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-procesos-2-e4",
          prompt: "Completá qué forma lleva cada cosa:",
          codeTemplate: [
            "Pedido recibido: óvalo",
            "Preparar el paquete: rectángulo",
            "¿Está completo?: ___"
          ],
          blanks: [
            {
              options: ["óvalo", "rombo", "rectángulo"],
              correctIndex: 1
            }
          ],
          explanation: "Es una pregunta, así que abre caminos. El error típico es dibujar todo con rectángulos.",
          concept: "simbolos-mapa",
          requires: []
        }
      ]
    },
    {
      id: "req-procesos-3",
      title: "Preguntas en el camino",
      summary: "Un rombo abre caminos, y cada salida lleva su respuesta escrita.",
      cards: [
        {
          title: "Una pregunta, dos salidas",
          text: "Funciona como una condición: ¿hay lugar? Si sí, un camino; si no, otro. Cada flecha que sale lleva su respuesta.",
          visual: "condition-branch",
          teaches: ["decision-proceso"]
        },
        {
          title: "Que no queden cabos sueltos",
          text: "Toda salida tiene que llegar a algún lado: a otro paso, a un paso anterior o a un final. Un \"no\" sin destino es un cliente olvidado.",
          teaches: ["decision-proceso"]
        },
        {
          title: "Volver atrás",
          text: "Una flecha puede volver a un paso anterior: \"faltan datos, pedirlos de nuevo\". Fijate que haya una forma de salir y no sea eterno.",
          teaches: ["decision-proceso"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 428,
      exercises: [
        {
          kind: "mc",
          id: "req-procesos-3-e1",
          prompt: "En un mapa, el rombo \"¿Está pago?\" tiene una sola flecha, la del sí. ¿Qué falta?",
          options: [
            "Qué se hace si no está pago",
            "Otro rombo igual al lado",
            "Un óvalo adentro del rombo",
            "El nombre de quien paga"
          ],
          correctIndex: 0,
          explanation: "La otra respuesta también va a ocurrir. El error típico es dibujar solo el camino que sale bien.",
          concept: "decision-proceso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-3-e2",
          prompt: "\"Pedir datos, revisar, ¿están completos? No: volver a pedir.\" ¿Qué riesgo hay?",
          options: [
            "Que haya demasiados datos completos",
            "Que se revise una sola vez",
            "Que nunca termine si los datos no llegan",
            "Que el rombo tenga dos salidas"
          ],
          correctIndex: 2,
          explanation: "Hace falta decir cuántas veces o hasta cuándo. El error típico es dibujar la vuelta y no pensar la salida.",
          concept: "decision-proceso",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-procesos-3-e3",
          prompt: "Completá la salida que falta:",
          codeTemplate: [
            "¿El paquete está dañado?",
            "Sí: avisar al remitente",
            "___: entregar al cliente"
          ],
          blanks: [
            {
              options: ["Quizás", "Dañado", "No"],
              correctIndex: 2
            }
          ],
          explanation: "Es la otra respuesta a la pregunta. El error típico es escribir algo que no contesta la pregunta del rombo.",
          concept: "decision-proceso",
          requires: []
        }
      ]
    },
    {
      id: "req-procesos-4",
      title: "¿Quién hace cada cosa?",
      summary: "Los carriles muestran quién hace cada paso y dónde pasa de mano en mano.",
      cards: [
        {
          title: "Como una pileta",
          text: "En una pileta, cada nadador tiene su carril. En el mapa, cada persona o área tiene el suyo, y sus pasos van ahí adentro.",
          visual: "swim-lanes",
          teaches: ["carriles"]
        },
        {
          title: "Los cruces importan",
          text: "Cuando el trabajo cambia de carril, muchas veces alguien espera, algo se pierde o hay que volver a cargar datos. Mirá primero esos cruces.",
          teaches: ["carriles"]
        },
        {
          title: "Sirve para ver quién falta",
          text: "Un paso que no sabés en qué carril poner es un paso que nadie sabe quién hace. Eso es un hallazgo, no un error del dibujo.",
          teaches: ["carriles"]
        }
      ],
      soundscape: "network",
      difficulty: 429,
      exercises: [
        {
          kind: "mc",
          id: "req-procesos-4-e1",
          prompt: "¿Qué muestran los carriles que un mapa común no muestra?",
          options: [
            "Cuánto cuesta cada paso",
            "Cuántas veces se repite",
            "Qué paso es más difícil",
            "Quién hace cada paso"
          ],
          correctIndex: 3,
          explanation: "Cada carril es de alguien. El error típico es usarlos para agrupar por fecha o por tema.",
          concept: "carriles",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-4-e2",
          prompt: "Un pedido pasa 7 veces de ventas a depósito y vuelve. ¿Qué conviene mirar?",
          options: [
            "Si los carriles están bien pintados",
            "Por qué cruza tantas veces",
            "Cuál de las dos áreas es mejor",
            "Cómo agregar un tercer carril"
          ],
          correctIndex: 1,
          explanation: "Cada cruce es una espera posible. El error típico es repartir culpas entre las áreas en vez de mirar el recorrido.",
          concept: "carriles",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-4-e3",
          prompt: "Nadie sabe quién revisa los pagos dudosos. ¿Qué hacés en el mapa?",
          options: [
            "Ponerlo en el carril más vacío",
            "Sacar ese paso del dibujo",
            "Marcarlo como algo a decidir",
            "Ponerlo en todos los carriles"
          ],
          correctIndex: 2,
          explanation: "El mapa acaba de encontrar un problema real. El error típico es taparlo para que el dibujo quede completo.",
          concept: "carriles",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-procesos-4-e4",
          prompt: "Completá en qué carril va cada paso:",
          codeTemplate: [
            "Elegir el menú: carril cliente",
            "Cocinar: carril cocina",
            "Llevar el pedido: carril ___"
          ],
          blanks: [
            {
              options: ["repartidor", "cliente", "cocina"],
              correctIndex: 0
            }
          ],
          explanation: "Va en el carril de quien lo hace. El error típico es ponerlo en el carril de quien lo recibe.",
          concept: "carriles",
          requires: []
        }
      ]
    },
    {
      id: "req-procesos-5",
      title: "Del relato al dibujo",
      summary: "Un relato se convierte en mapa subrayando verbos, preguntas y personas.",
      cards: [
        {
          title: "Tres colores",
          text: "En lo que te contaron, marcá los verbos: son pasos. Los \"si...\": son rombos. Las personas que hacen algún paso: son carriles.",
          visual: "problem-breakdown",
          teaches: ["dibujar-proceso"]
        },
        {
          title: "Un relato",
          text: "Acá hay tres acciones, una pregunta y un solo carril: la recepcionista. El técnico recibe la llamada, pero en este relato no hace ningún paso.",
          code: [
            "\"La recepcionista anota el pedido.",
            "Si es urgente, llama al técnico.",
            "Si no, lo deja en la bandeja.\""
          ],
          teaches: ["dibujar-proceso"]
        },
        {
          title: "Mostrarlo enseguida",
          text: "Llevalo a mano, aunque sea feo, a quien te lo contó. Una hoja con tachones invita a corregir; da pena tocar un dibujo perfecto.",
          teaches: ["dibujar-proceso"]
        }
      ],
      soundscape: "terminal",
      difficulty: 430,
      exercises: [
        {
          kind: "mc",
          id: "req-procesos-5-e1",
          prompt: "\"Si el cliente no contesta, se le escribe.\" ¿Qué parte es el rombo?",
          options: [
            "¿El cliente contesta?",
            "Escribirle al cliente",
            "El cliente",
            "Los mensajes enviados"
          ],
          correctIndex: 0,
          explanation: "La condición es la pregunta. El error típico es dibujar como rombo la acción que viene después.",
          concept: "dibujar-proceso",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-procesos-5-e2",
          prompt: "Ordená cómo pasar de una charla a un mapa confirmado:",
          steps: [
            "Escuchar el relato y anotarlo",
            "Marcar pasos, preguntas y personas",
            "Dibujar un borrador a mano",
            "Mostrárselo a quien lo contó y corregir"
          ],
          explanation: "Primero el relato, después las marcas, el borrador y la corrección. El error típico es pasarlo en limpio antes de mostrarlo.",
          concept: "dibujar-proceso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-procesos-5-e3",
          prompt: "Le mostrás el borrador y te dice: \"en diciembre lo hacemos distinto\". ¿Qué hiciste bien?",
          options: [
            "Dibujar sin preguntarle a nadie",
            "Mostrarlo antes de darlo por terminado",
            "Hacerlo tan prolijo que no se toca",
            "Esperar a que llegue diciembre"
          ],
          correctIndex: 1,
          explanation: "Apareció una excepción a tiempo. El error típico es sentir que el borrador estaba mal hecho.",
          concept: "dibujar-proceso",
          requires: []
        }
      ]
    }
  ]
};
