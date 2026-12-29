import type { Topic } from "@learn/shared";

/** Casos de uso */
export const reqCasosUso: Topic = {
  id: "req-casos",
  title: "Casos de uso",
  description: "Contar paso a paso cómo alguien logra algo.",
  lessons: [
    {
      id: "req-casos-1",
      title: "Alguien quiere lograr algo",
      summary: "Un caso de uso cuenta cómo un actor cumple un objetivo con el sistema.",
      cards: [
        {
          title: "Como un guion",
          text: "La historia es una tarjeta corta. El caso de uso es el guion: qué hace la persona, qué responde el sistema, paso por paso.",
          visual: "input-process-output",
          teaches: ["caso-uso"]
        },
        {
          title: "El actor",
          text: "Actor es quien usa el sistema para algo: el cliente, la encargada, incluso otro sistema. Se nombra por su papel, no por su nombre propio.",
          teaches: ["caso-uso"]
        },
        {
          title: "El objetivo",
          text: "Es algo que vale por sí solo: \"sacar plata del cajero\". \"Poner la clave\" es un paso, nadie va al cajero para eso.",
          teaches: ["caso-uso"]
        }
      ],
      soundscape: "network",
      difficulty: 421,
      exercises: [
        {
          kind: "mc",
          id: "req-casos-1-e1",
          prompt: "¿Cuál es un objetivo y no un paso?",
          options: [
            "Tocar el botón aceptar",
            "Escribir el número de socio",
            "Elegir la fecha del menú",
            "Devolver un libro"
          ],
          correctIndex: 3,
          explanation: "La persona fue a eso. El error típico es escribir un caso de uso por cada pantalla.",
          concept: "caso-uso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-1-e2",
          prompt: "¿Cómo conviene nombrar al actor?",
          options: [
            "Recepcionista",
            "Marta López",
            "La que está siempre",
            "Usuario número 4"
          ],
          correctIndex: 0,
          explanation: "El papel sigue aunque Marta cambie de trabajo. El error típico es nombrar a la persona que uno entrevistó.",
          concept: "caso-uso",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-1-e3",
          prompt: "El sistema de un banco le avisa automáticamente al tuyo que entró un pago. ¿Quién es el actor?",
          options: [
            "Nadie, porque no hay una persona",
            "La persona que programó el aviso",
            "El sistema del banco",
            "El reloj de la computadora"
          ],
          correctIndex: 2,
          explanation: "Un actor puede ser otro sistema. El error típico es creer que siempre tiene que ser una persona.",
          concept: "caso-uso",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-casos-1-e4",
          prompt: "Completá el nombre del caso de uso con un objetivo:",
          codeTemplate: ["Actor: huésped del hotel", "Objetivo: ___"],
          blanks: [
            {
              options: [
                "reservar una habitación",
                "escribir su nombre",
                "tocar el calendario"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Es lo que la persona fue a lograr. El error típico es elegir uno de los pasos del camino.",
          concept: "caso-uso",
          requires: []
        }
      ]
    },
    {
      id: "req-casos-2",
      title: "El camino feliz",
      summary: "El camino principal cuenta los pasos cuando todo sale bien.",
      cards: [
        {
          title: "Primero lo normal",
          text: "Se empieza por el camino en que nada falla. Los pasos se numeran y dicen quién los hace. Los desvíos, como una tarjeta que falla, van aparte: son caminos alternativos.",
          visual: "happy-and-other",
          teaches: ["camino-principal", "camino-alternativo"]
        },
        {
          title: "Retirar plata",
          text: "Se alternan: la persona hace algo, el sistema responde. Si hay cinco pasos seguidos del mismo lado, probablemente sobran detalles.",
          code: [
            "1. El cliente pone la tarjeta",
            "2. El cajero pide la clave",
            "3. El cliente escribe la clave",
            "4. El cajero pide el monto",
            "5. El cliente elige 5.000",
            "6. El cajero entrega la plata"
          ],
          teaches: ["camino-principal"]
        },
        {
          title: "Sin pantallas",
          text: "\"Escribe la clave\" sirve siempre. \"Toca el cuadro gris de abajo\" se rompe con el primer cambio de diseño.",
          teaches: ["camino-principal"]
        }
      ],
      soundscape: "machine",
      difficulty: 422,
      exercises: [
        {
          kind: "order_steps",
          id: "req-casos-2-e1",
          prompt: "Ordená el camino principal para sacar un libro de la biblioteca:",
          steps: [
            "El socio pide un libro",
            "El sistema muestra que está disponible",
            "La bibliotecaria registra el préstamo",
            "El sistema indica la fecha de devolución"
          ],
          explanation: "Pedido, respuesta, registro y resultado. El error típico es registrar antes de saber si el libro está.",
          concept: "camino-principal",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-2-e2",
          prompt: "¿Qué NO va en el camino principal?",
          options: [
            "Que el cliente elige el producto",
            "Que el sistema muestra el total",
            "Que el cliente confirma la compra",
            "Qué pasa si la tarjeta está vencida"
          ],
          correctIndex: 3,
          explanation: "Eso es otro camino. El error típico es mezclar las fallas en medio de los pasos y volverlo ilegible.",
          concept: "camino-principal",
          requires: ["operadores-logicos"]
        },
        {
          kind: "mc",
          id: "req-casos-2-e3",
          prompt: "¿Cómo está mejor escrito un paso?",
          options: [
            "Se muestran cosas en la pantalla",
            "El sistema muestra los horarios libres",
            "Aparece la ventana gris de la derecha",
            "Se hace lo de los horarios"
          ],
          correctIndex: 1,
          explanation: "Dice quién y qué, sin atarse al diseño. El error típico es no decir quién hace el paso.",
          concept: "camino-principal",
          requires: []
        }
      ]
    },
    {
      id: "req-casos-3",
      title: "Cuando algo cambia",
      summary: "Un camino alternativo sale de un paso y vuelve, o termina distinto.",
      cards: [
        {
          title: "Una salida de la ruta",
          text: "En un viaje podés desviarte y volver. Un camino alternativo dice en qué paso se sale, qué pasa y a dónde se vuelve.",
          visual: "happy-and-other",
          teaches: ["camino-alternativo"]
        },
        {
          title: "Se numeran con el paso",
          text: "3a quiere decir: en el paso 3, otra posibilidad. Así el camino principal queda limpio.",
          code: [
            "3. El cliente escribe la clave",
            "3a. La clave está mal:",
            "    el cajero avisa y vuelve al paso 2",
            "3b. Falla tres veces:",
            "    el cajero retiene la tarjeta y termina"
          ],
          teaches: ["camino-alternativo"]
        },
        {
          title: "Paso por paso",
          text: "Para encontrarlos, mirá cada paso y preguntá: ¿qué más podría pasar acá? En \"el cliente elige el monto\": ¿y si no hay saldo?",
          teaches: ["camino-alternativo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 423,
      exercises: [
        {
          kind: "mc",
          id: "req-casos-3-e1",
          prompt: "¿Qué tiene que decir un camino alternativo?",
          options: [
            "Quién tuvo la culpa del problema",
            "Cuántas veces pasa por mes",
            "De qué paso sale y cómo sigue",
            "Qué lenguaje de programación se usa"
          ],
          correctIndex: 2,
          explanation: "Sin eso no se sabe dónde encaja. El error típico es anotar \"puede fallar\" y no decir qué pasa después.",
          concept: "camino-alternativo",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-3-e2",
          prompt: "Paso 4: \"el sistema reserva el asiento\". ¿Cuál es un camino alternativo de ese paso?",
          options: [
            "El asiento lo tomó otro hace un segundo",
            "La persona elige una película",
            "La persona quiere ir al cine",
            "El cine tiene seis salas"
          ],
          correctIndex: 0,
          explanation: "Es otra cosa que puede pasar justo ahí. El error típico es escribir algo que pertenece a otro paso.",
          concept: "camino-alternativo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-casos-3-e3",
          prompt: "Completá a dónde se vuelve:",
          codeTemplate: [
            "1. El cliente elige el producto",
            "2. El cliente indica la cantidad",
            "2a. No hay tantas unidades:",
            "    el sistema avisa cuántas hay",
            "    y vuelve ___"
          ],
          blanks: [
            {
              options: ["al paso 1", "al paso 2", "a empezar otra compra"],
              correctIndex: 1
            }
          ],
          explanation: "Alcanza con cambiar la cantidad. El error típico es mandar a la persona al principio y hacerle repetir todo.",
          concept: "camino-alternativo",
          requires: []
        }
      ]
    },
    {
      id: "req-casos-4",
      title: "Antes y después",
      summary: "Qué tiene que ser cierto para empezar y qué queda cierto al terminar.",
      cards: [
        {
          title: "Para empezar",
          text: "Para despegar, el avión tiene que tener combustible. Eso es una precondición: si no se cumple, el caso ni arranca.",
          teaches: ["antes-despues"]
        },
        {
          title: "Al terminar",
          text: "La postcondición es lo que quedó hecho: \"la plata salió y el saldo bajó\". Sirve para saber si el caso cumplió su objetivo.",
          visual: "given-when-then",
          teaches: ["antes-despues"]
        },
        {
          title: "Si sale mal, también",
          text: "Conviene decir qué queda garantizado aunque falle: \"si no se entregó la plata, el saldo no cambia\". Es de lo más importante que vas a escribir.",
          teaches: ["antes-despues"]
        }
      ],
      soundscape: "memory",
      difficulty: 424,
      exercises: [
        {
          kind: "mc",
          id: "req-casos-4-e1",
          prompt: "Caso: \"calificar una compra\". ¿Cuál es la precondición?",
          options: [
            "La persona puso cinco estrellas",
            "La compra ya fue entregada",
            "La nota quedó guardada",
            "El vendedor lee la nota"
          ],
          correctIndex: 1,
          explanation: "Sin compra entregada no hay qué calificar. El error típico es poner como condición algo que ocurre durante el caso.",
          concept: "antes-despues",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-4-e2",
          prompt: "Caso: \"transferir plata\". ¿Qué debería garantizarse si se corta la luz a la mitad?",
          options: [
            "Que la transferencia se repita sola tres veces",
            "Que la persona pueda elegir otro monto",
            "Que el sistema vuelva en un segundo",
            "Que no salga de una cuenta sin entrar en la otra"
          ],
          correctIndex: 3,
          explanation: "A mitad de camino es el peor lugar para quedar. El error típico es describir solo el final feliz.",
          concept: "antes-despues",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-4-e3",
          prompt: "¿Para qué sirve la postcondición?",
          options: [
            "Para comprobar que el objetivo se logró",
            "Para saber quién puede empezar",
            "Para numerar los pasos",
            "Para elegir el nombre del actor"
          ],
          correctIndex: 0,
          explanation: "Dice cómo tiene que quedar todo. El error típico es confundirla con lo que hace falta antes de empezar.",
          concept: "antes-despues",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-casos-4-e4",
          prompt: "Caso: \"alquilar un auto\". Completá la postcondición:",
          codeTemplate: ["Antes: el auto está libre", "Después: el auto ___"],
          blanks: [
            {
              options: ["sigue libre", "está en venta", "figura alquilado"],
              correctIndex: 2
            }
          ],
          explanation: "Dice cómo queda todo si salió bien. El error típico es repetir la situación de antes.",
          concept: "antes-despues",
          requires: []
        }
      ]
    },
    {
      id: "req-casos-5",
      title: "Del caso a las pruebas",
      summary: "Cada camino del caso de uso se convierte en al menos una prueba.",
      cards: [
        {
          title: "Ya está medio hecho",
          text: "Si escribiste los caminos, tenés la lista de pruebas: una para el principal y una para cada alternativo.",
          visual: "test-cases",
          teaches: ["caso-a-prueba"]
        },
        {
          title: "Con datos concretos",
          text: "\"Clave mal\" se vuelve \"clave 1234, cuando la correcta es 9876\". Entrada, acción y resultado esperado.",
          teaches: ["caso-a-prueba"]
        },
        {
          title: "Si no se puede probar",
          text: "Cuando un paso no se deja convertir en prueba, casi siempre está mal escrito. Es una alarma temprana y barata.",
          teaches: ["caso-a-prueba"]
        }
      ],
      soundscape: "engine",
      difficulty: 425,
      exercises: [
        {
          kind: "mc",
          id: "req-casos-5-e1",
          prompt: "Un caso tiene un camino principal y 3 alternativos. ¿Cuántas pruebas necesitás como mínimo?",
          options: ["1", "3", "4", "12"],
          correctIndex: 2,
          explanation: "Una por cada camino. El error típico es probar solo el principal, que es el que casi nunca falla.",
          concept: "caso-a-prueba",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-casos-5-e2",
          prompt: "Camino: \"no hay saldo suficiente\". Completá la prueba:",
          codeTemplate: [
            "Dado un saldo de 200",
            "Cuando quiere retirar ___",
            "Entonces el cajero avisa que no alcanza"
          ],
          blanks: [
            {
              options: ["500", "100", "200"],
              correctIndex: 0
            }
          ],
          explanation: "Tiene que pedir más de lo que hay. El error típico es usar 200, que alcanza justo y prueba otra cosa.",
          concept: "caso-a-prueba",
          requires: []
        },
        {
          kind: "mc",
          id: "req-casos-5-e3",
          prompt: "Un paso dice \"el sistema trata bien al cliente\" y no se te ocurre cómo probarlo. ¿Qué hacés?",
          options: [
            "Dejarlo y probar todos los demás",
            "Probarlo preguntándole al programador",
            "Borrar todo el caso de uso",
            "Reescribir el paso para que se pueda comprobar"
          ],
          correctIndex: 3,
          explanation: "La dificultad para probarlo muestra que está vago. El error típico es saltearlo y descubrir la duda al final.",
          concept: "caso-a-prueba",
          requires: []
        }
      ]
    }
  ]
};
