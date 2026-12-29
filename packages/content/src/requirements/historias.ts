import type { Topic } from "@learn/shared";

/** Historias de usuario */
export const reqHistorias: Topic = {
  id: "req-historias",
  title: "Historias de usuario",
  description: "Contar cada necesidad en una tarjeta corta.",
  lessons: [
    {
      id: "req-historias-1",
      title: "Quién, qué y para qué",
      summary: "Una historia de usuario cuenta una necesidad desde la persona.",
      cards: [
        {
          title: "Una tarjeta",
          text: "Tiene tres partes: Como (quién), quiero (qué), para (por qué). Entra en una tarjeta y alcanza para empezar a conversar.",
          visual: "story-card",
          teaches: ["historia-usuario"]
        },
        {
          title: "Un ejemplo",
          text: "El \"para\" es la parte más valiosa: si cambia el motivo, puede cambiar todo lo demás.",
          code: [
            "Como paciente",
            "quiero cancelar un turno desde el teléfono",
            "para que lo pueda usar otra persona"
          ],
          teaches: ["historia-usuario"]
        },
        {
          title: "No reemplaza la charla",
          text: "Es un recordatorio para hablar, no un contrato. Los detalles se conversan cuando se está por construir.",
          teaches: ["historia-usuario"]
        }
      ],
      soundscape: "terminal",
      difficulty: 366,
      exercises: [
        {
          kind: "fill_blank",
          id: "req-historias-1-e1",
          prompt: "Completá la parte que explica el motivo:",
          codeTemplate: [
            "Como vecina",
            "quiero saber cuándo pasa el camión",
            "___ no dejar la basura en la calle"
          ],
          blanks: [
            {
              options: ["para", "como", "cuando"],
              correctIndex: 0
            }
          ],
          explanation: "\"Para\" dice por qué le importa. El error típico es olvidar esa parte y quedarse solo con el pedido.",
          concept: "historia-usuario",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-1-e2",
          prompt: "\"Como usuario quiero un botón para usar el botón.\" ¿Qué está mal?",
          options: [
            "El motivo no explica nada",
            "Falta decir de qué color es el botón",
            "Es demasiado corta para una historia",
            "Debería empezar con \"quiero\""
          ],
          correctIndex: 0,
          explanation: "No sabemos qué gana la persona. El error típico es completar el molde sin pensar en la necesidad.",
          concept: "historia-usuario",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-historias-1-e3",
          prompt: "Ordená las partes de la historia:",
          steps: [
            "Como dueña de un perro",
            "quiero ver qué vacunas le faltan",
            "para llevarlo a tiempo al veterinario"
          ],
          explanation: "Primero quién, después qué y al final para qué. El error típico es empezar por el pedido y olvidar a la persona.",
          concept: "historia-usuario",
          requires: []
        }
      ]
    },
    {
      id: "req-historias-2",
      title: "¿Cuándo está lista?",
      summary: "Los criterios de aceptación dicen qué tiene que cumplirse para darla por terminada.",
      cards: [
        {
          title: "El final escrito antes",
          text: "\"Está casi listo\" no dice nada. Un criterio de aceptación es una condición que se cumple o no se cumple.",
          visual: "vague-to-clear",
          teaches: ["criterio-aceptacion"]
        },
        {
          title: "Para la historia del turno",
          text: "Son pocos, concretos y los entiende cualquiera. Si aparecen quince, la historia probablemente es demasiado grande.",
          code: [
            "- Se puede cancelar hasta 2 horas antes",
            "- El turno queda libre para otra persona",
            "- Llega un mensaje que confirma"
          ],
          teaches: ["criterio-aceptacion"]
        },
        {
          title: "Se acuerdan entre todos",
          text: "Quien pide, quien programa y quien prueba los miran juntos antes de empezar. Ahí aparecen las preguntas que nadie había hecho.",
          teaches: ["criterio-aceptacion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 367,
      exercises: [
        {
          kind: "mc",
          id: "req-historias-2-e1",
          prompt: "¿Cuál es un buen criterio de aceptación para \"buscar un libro\"?",
          options: [
            "La búsqueda tiene que quedar linda",
            "Si no hay resultados, aparece un aviso",
            "El código tiene que ser prolijo",
            "La programadora está conforme"
          ],
          correctIndex: 1,
          explanation: "Se comprueba buscando algo que no existe. El error típico es escribir opiniones, que no se pueden probar.",
          concept: "criterio-aceptacion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-2-e2",
          prompt: "¿Cuándo conviene escribir los criterios?",
          options: [
            "Cuando ya está todo programado",
            "Cuando alguien encuentra un error",
            "El día que se entrega",
            "Antes de empezar a construir"
          ],
          correctIndex: 3,
          explanation: "Así todos saben a qué apuntan. El error típico es escribirlos al final, describiendo lo que salió.",
          concept: "criterio-aceptacion",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-2-e3",
          prompt: "Una historia tiene 18 criterios. ¿Qué te está diciendo?",
          options: [
            "Que conviene partirla en varias",
            "Que está muy bien explicada",
            "Que faltan criterios todavía",
            "Que hay que empezar por el 18"
          ],
          correctIndex: 0,
          explanation: "Tanta condición junta es mucha historia. El error típico es leer la cantidad como señal de calidad.",
          concept: "criterio-aceptacion",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-historias-2-e4",
          prompt: "Historia: \"quiero recuperar mi clave\". Completá un criterio que se pueda comprobar:",
          codeTemplate: ["- El enlace llega al correo", "- El enlace vence ___"],
          blanks: [
            {
              options: ["en algún momento", "cuando corresponda", "a las 2 horas"],
              correctIndex: 2
            }
          ],
          explanation: "Con 2 horas se puede probar. El error típico es dejar una condición abierta que nadie sabe cuándo se cumple.",
          concept: "criterio-aceptacion",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "req-historias-3",
      title: "Dado, cuando, entonces",
      summary: "Un ejemplo con tres partes se puede leer y también probar.",
      cards: [
        {
          title: "Una pequeña escena",
          text: "Dado: la situación inicial. Cuando: lo que pasa. Entonces: lo que se espera. Es un ejemplo concreto, con valores.",
          visual: "given-when-then",
          teaches: ["dado-cuando-entonces"]
        },
        {
          title: "Con valores de verdad",
          text: "\"Un saldo de 100\" es mejor que \"un saldo\". Con números, dos personas no pueden imaginar cosas distintas.",
          code: [
            "Dado un carrito con 2 remeras de 50",
            "Cuando agrego un cupón de 10",
            "Entonces el total es 90"
          ],
          teaches: ["dado-cuando-entonces"]
        },
        {
          title: "Una acción por escena",
          text: "Si hay dos \"cuando\", son dos escenas. Y el \"entonces\" cuenta algo que se ve desde afuera, no lo que pasa por dentro.",
          teaches: ["dado-cuando-entonces"]
        }
      ],
      soundscape: "machine",
      difficulty: 368,
      exercises: [
        {
          kind: "order_steps",
          id: "req-historias-3-e1",
          prompt: "Ordená la escena:",
          steps: [
            "Dado un estacionamiento con 1 lugar libre",
            "Cuando entra un auto",
            "Entonces el cartel dice \"completo\""
          ],
          explanation: "Situación, acción y resultado. El error típico es empezar por el resultado sin decir de dónde se partía.",
          concept: "dado-cuando-entonces",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-historias-3-e2",
          prompt: "Completá con el resultado esperado:",
          codeTemplate: ["Dado un libro con 3 copias", "Cuando prestan 1", "Entonces ___"],
          blanks: [
            {
              options: ["se prestó 1 copia", "había 3 copias", "quedan 2 copias"],
              correctIndex: 2
            }
          ],
          explanation: "El resultado es lo nuevo que se puede ver. El error típico es repetir la acción o la situación inicial.",
          concept: "dado-cuando-entonces",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-3-e3",
          prompt: "¿Qué está mal en \"Entonces la variable x vale 1\"?",
          options: [
            "El número debería ser más grande",
            "Falta decir el nombre del programa",
            "Cuenta algo que no se ve desde afuera",
            "Tendría que ir antes del \"cuando\""
          ],
          correctIndex: 2,
          explanation: "A quien pide el sistema no le dice nada. El error típico es describir el código en vez de lo que la persona nota.",
          concept: "dado-cuando-entonces",
          requires: []
        }
      ]
    },
    {
      id: "req-historias-4",
      title: "Historias demasiado grandes",
      summary: "Una historia grande se parte en otras que sirven por separado.",
      cards: [
        {
          title: "Cortar la torta",
          text: "Una torta se corta en porciones que tienen de todo, no en capas. Una buena parte permite hacer algo completo, aunque sea chico.",
          visual: "problem-breakdown",
          teaches: ["partir-historia"]
        },
        {
          title: "Porciones, no capas",
          text: "\"Hacer la base de datos\" no le sirve a nadie todavía. \"Pagar solo en efectivo\" ya sirve, y después se agrega la tarjeta.",
          teaches: ["partir-historia"]
        },
        {
          title: "Por dónde cortar",
          text: "Por casos: primero el más común. Por reglas: primero sin descuentos. Por personas: primero los socios. Cada corte se puede usar.",
          teaches: ["partir-historia"]
        }
      ],
      soundscape: "engine",
      difficulty: 369,
      exercises: [
        {
          kind: "mc",
          id: "req-historias-4-e1",
          prompt: "\"Comprar entradas\" es muy grande. ¿Cuál es una buena primera parte?",
          options: [
            "Diseñar todas las pantallas",
            "Crear todas las tablas de datos",
            "Programar los descuentos solamente",
            "Comprar una entrada con precio único"
          ],
          correctIndex: 3,
          explanation: "Alguien ya puede comprar algo de punta a punta. El error típico es cortar por capas y no tener nada que usar hasta el final.",
          concept: "partir-historia",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-4-e2",
          prompt: "¿Cómo sabés que una parte está bien cortada?",
          options: [
            "Tiene la misma cantidad de código que otra",
            "Alguien puede usarla aunque falte el resto",
            "La hace una sola persona del equipo",
            "Usa todas las pantallas del sistema"
          ],
          correctIndex: 1,
          explanation: "Lo que importa es que ya sirva. El error típico es repartir por cantidad de trabajo y no por utilidad.",
          concept: "partir-historia",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-historias-4-e3",
          prompt: "Ordená estas partes de \"pedir comida\", de la primera que sirve sola a la que menos urge:",
          steps: [
            "Pedir un plato y pagar al recibir",
            "Pagar con tarjeta, que piden casi todos",
            "Repetir el último pedido, que piden pocos"
          ],
          explanation: "Primero lo que permite pedir, después otra forma de pago y al final una comodidad. El error típico es empezar por lo más vistoso.",
          concept: "partir-historia",
          requires: []
        }
      ]
    },
    {
      id: "req-historias-5",
      title: "¿Y si...?",
      summary: "Los casos raros también son parte de la historia.",
      cards: [
        {
          title: "Lo que nadie cuenta",
          text: "Casi siempre te cuentan el caso normal. Preguntá: ¿y si no hay?, ¿y si son muchos?, ¿y si se corta?, ¿y si lo hacen dos veces?",
          visual: "test-cases",
          teaches: ["borde-historia"]
        },
        {
          title: "Para reservar una mesa",
          text: "¿Y si no quedan? ¿Si son 25 personas? ¿Si piden para ayer? ¿Si tocan reservar dos veces? Cada respuesta es un criterio nuevo.",
          teaches: ["borde-historia"]
        },
        {
          title: "No todos se resuelven igual",
          text: "Algunos se resuelven con un mensaje, otros con una regla y otros se atienden por teléfono. Lo importante es decidirlo, no programar todo.",
          teaches: ["borde-historia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 370,
      exercises: [
        {
          kind: "mc",
          id: "req-historias-5-e1",
          prompt: "Historia: \"subir una foto de perfil\". ¿Cuál es un caso raro que hay que decidir?",
          options: [
            "La persona sube una foto suya",
            "La foto se ve en el perfil",
            "El archivo es un video, no una foto",
            "La persona cambia de foto otro día"
          ],
          correctIndex: 2,
          explanation: "Es una entrada que no se esperaba. El error típico es repetir variantes del caso normal.",
          concept: "borde-historia",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-5-e2",
          prompt: "Alguien toca \"pagar\" dos veces porque tardó. ¿Qué hay que decidir?",
          options: [
            "Que no se cobre dos veces",
            "Que el botón sea más grande",
            "Que la persona espere más",
            "Que pague la segunda vez"
          ],
          correctIndex: 0,
          explanation: "Es algo que va a pasar y cuesta plata. El error típico es decir que la gente no debería hacerlo.",
          concept: "borde-historia",
          requires: []
        },
        {
          kind: "mc",
          id: "req-historias-5-e3",
          prompt: "Un caso rarísimo pasa una vez por año. ¿Qué es razonable?",
          options: [
            "Programarlo antes que lo común",
            "Decidir que se atiende a mano",
            "Ignorarlo y no contárselo a nadie",
            "Cancelar toda la historia"
          ],
          correctIndex: 1,
          explanation: "Está decidido y es barato. El error típico es creer que decidir un caso siempre es programarlo.",
          concept: "borde-historia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-historias-5-e4",
          prompt: "Historia: \"subir una planilla con alumnos\". Completá un caso raro:",
          codeTemplate: ["¿Y si la planilla", "___?"],
          blanks: [
            {
              options: ["tiene 20 alumnos", "está vacía", "se sube bien"],
              correctIndex: 1
            }
          ],
          explanation: "Es una situación rara que hay que decidir. El error típico es anotar lo que pasa siempre.",
          concept: "borde-historia",
          requires: ["operadores-logicos"]
        }
      ]
    }
  ]
};
