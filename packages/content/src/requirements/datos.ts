import type { Topic } from "@learn/shared";

/** Datos y reglas */
export const reqDatos: Topic = {
  id: "req-datos",
  title: "Datos y reglas",
  description: "Qué hay que recordar y qué está permitido.",
  lessons: [
    {
      id: "req-datos-1",
      title: "Las reglas de la casa",
      summary: "Una regla de negocio dice qué está permitido o cómo se calcula algo.",
      cards: [
        {
          title: "Existen sin el sistema",
          text: "\"Los menores entran con un adulto\", \"el envío es gratis desde 100\". Valían antes del programa y van a seguir valiendo.",
          visual: "boundary-environment",
          teaches: ["regla-negocio"]
        },
        {
          title: "Juntarlas en un lugar",
          text: "Si la regla está repetida en cinco requerimientos, un día se cambia en cuatro. Escribila una vez, con número, y mencionala.",
          teaches: ["regla-negocio"]
        },
        {
          title: "Preguntar por las excepciones",
          text: "\"¿Siempre es así?\" es una gran pregunta. Casi toda regla tiene un \"salvo que...\", y ahí están las sorpresas.",
          teaches: ["regla-negocio"]
        }
      ],
      soundscape: "memory",
      difficulty: 386,
      exercises: [
        {
          kind: "mc",
          id: "req-datos-1-e1",
          prompt: "¿Cuál es una regla de negocio?",
          options: [
            "La lista de libros es azul",
            "El programa tiene 12 pantallas",
            "Un socio puede llevar hasta 3 libros",
            "La biblioteca abrió en 1950"
          ],
          correctIndex: 2,
          explanation: "Limita lo que está permitido. El error típico es confundirla con un detalle de la pantalla o un dato suelto.",
          concept: "regla-negocio",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-1-e2",
          prompt: "Te dicen: \"no se aceptan devoluciones\". ¿Qué preguntás?",
          options: [
            "¿Hay algún caso en que sí?",
            "¿Quién inventó esa regla?",
            "¿La escribo en mayúsculas?",
            "¿Puedo sacarla del sistema?"
          ],
          correctIndex: 0,
          explanation: "Suele haber excepciones, como un producto roto. El error típico es anotar la frase tal cual y enterarte después.",
          concept: "regla-negocio",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-1-e3",
          prompt: "La misma regla de descuento está escrita en seis lugares. ¿Qué problema trae?",
          options: [
            "Ocupa demasiadas hojas",
            "Al cambiar, alguno queda viejo",
            "Se vuelve más importante",
            "El descuento se aplica seis veces"
          ],
          correctIndex: 1,
          explanation: "Dos versiones de una regla son una contradicción esperando. El error típico es copiar y pegar para que \"quede claro\".",
          concept: "regla-negocio",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-datos-1-e4",
          prompt: "Completá la regla con su excepción:",
          codeTemplate: ["Regla 4: el envío se cobra", "salvo que ___"],
          blanks: [
            {
              options: [
                "el cliente sea bueno",
                "la compra pase los 100",
                "sea un día especial"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Es una condición clara que cambia lo que se cobra. El error típico es dejar excepciones que nadie puede comprobar.",
          concept: "regla-negocio",
          requires: []
        }
      ]
    },
    {
      id: "req-datos-2",
      title: "¿De qué hablamos?",
      summary: "Una entidad es algo de lo que el sistema tiene que recordar datos.",
      cards: [
        {
          title: "Los sustantivos",
          text: "En lo que cuenta la gente hay sustantivos que se repiten: cliente, pedido, producto. Muchos son entidades: cosas que hay que recordar.",
          visual: "parts-to-system",
          teaches: ["entidad"]
        },
        {
          title: "Con sus datos",
          text: "De un libro interesa el título, el autor y el código. El peso, no, salvo que haya que enviarlo. Depende de para qué se usa.",
          code: ["Libro", "- código", "- título", "- autor"],
          teaches: ["entidad"]
        },
        {
          title: "Una palabra, un significado",
          text: "Si ventas le dice \"cliente\" al que pregunta y contabilidad al que pagó, hay dos cosas con el mismo nombre. Aclaralo en un pequeño glosario.",
          teaches: ["entidad"]
        }
      ],
      soundscape: "network",
      difficulty: 387,
      exercises: [
        {
          kind: "mc",
          id: "req-datos-2-e1",
          prompt: "En una clínica veterinaria, ¿cuál es una entidad?",
          options: ["Vacunar", "Urgente", "Atender", "Mascota"],
          correctIndex: 3,
          explanation: "Es algo de lo que hay que recordar datos. El error típico es elegir una acción o una cualidad.",
          concept: "entidad",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-2-e2",
          prompt: "Para una app que presta bicicletas, ¿qué dato del usuario NO hace falta?",
          options: [
            "Su plato favorito",
            "Su teléfono",
            "Su medio de pago",
            "Si tiene una prestada"
          ],
          correctIndex: 0,
          explanation: "No sirve para prestar ni para cobrar. El error típico es pedir datos \"por las dudas\": después hay que cuidarlos.",
          concept: "entidad",
          requires: ["operadores-logicos"]
        },
        {
          kind: "mc",
          id: "req-datos-2-e3",
          prompt: "Dos áreas usan la palabra \"activo\" con distinto significado. ¿Qué conviene?",
          options: [
            "Usarla igual, ya se va a entender",
            "Elegir la del área más grande",
            "Acordar qué quiere decir y escribirlo",
            "No usar nunca más esa palabra"
          ],
          correctIndex: 2,
          explanation: "Una palabra con dos sentidos es un requerimiento ambiguo. El error típico es descubrirlo cuando los números no cierran.",
          concept: "entidad",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-datos-2-e4",
          prompt: "Un sistema para un gimnasio. Completá la entidad:",
          codeTemplate: ["___", "- número", "- nombre", "- fecha en que vence la cuota"],
          blanks: [
            {
              options: ["Socio", "Pagar", "Vencida"],
              correctIndex: 0
            }
          ],
          explanation: "Es de quien se recuerdan esos datos. El error típico es ponerle el nombre de una acción.",
          concept: "entidad",
          requires: ["expresiones-aritmeticas"]
        }
      ]
    },
    {
      id: "req-datos-3",
      title: "Cómo se unen",
      summary: "Las entidades se relacionan: uno con uno, uno con muchos o muchos con muchos.",
      cards: [
        {
          title: "Uno y muchos",
          text: "Una clienta puede tener muchos pedidos. Un pedido es de una sola clienta. Las dos frases juntas describen la relación.",
          visual: "one-to-many",
          teaches: ["relacion-datos", "entidad"]
        },
        {
          title: "Preguntar en los dos sentidos",
          text: "¿Un alumno puede estar en varios cursos? Sí. ¿Un curso puede tener varios alumnos? También. Entonces es muchos con muchos.",
          teaches: ["relacion-datos"]
        },
        {
          title: "Preguntar por el cero",
          text: "¿Puede haber un cliente sin pedidos? ¿Un pedido sin cliente? La respuesta cambia qué datos son obligatorios.",
          teaches: ["relacion-datos"]
        }
      ],
      soundscape: "network",
      difficulty: 388,
      exercises: [
        {
          kind: "mc",
          id: "req-datos-3-e1",
          prompt: "Cada socio tiene un solo carnet, y cada carnet es de un solo socio. ¿Qué relación es?",
          options: [
            "Uno con muchos",
            "Muchos con muchos",
            "No tienen relación",
            "Uno con uno"
          ],
          correctIndex: 3,
          explanation: "En los dos sentidos hay uno solo. El error típico es mirar un solo sentido y contestar apurado.",
          concept: "relacion-datos",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-3-e2",
          prompt: "Una canción está en varias listas, y una lista tiene varias canciones. ¿Qué relación es?",
          options: [
            "Uno con uno",
            "Muchos con muchos",
            "Uno con muchos",
            "Uno con ninguno"
          ],
          correctIndex: 1,
          explanation: "Las dos preguntas dan \"varias\". El error típico es quedarse con la primera y contestar uno con muchos.",
          concept: "relacion-datos",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-datos-3-e3",
          prompt: "Completá la frase que falta:",
          codeTemplate: [
            "Un edificio tiene muchos departamentos",
            "Un departamento está en",
            "___"
          ],
          blanks: [
            {
              options: ["un solo edificio", "muchos edificios", "ningún edificio"],
              correctIndex: 0
            }
          ],
          explanation: "La relación se lee en los dos sentidos. El error típico es dar vuelta la primera frase y repetir \"muchos\".",
          concept: "relacion-datos",
          requires: []
        }
      ]
    },
    {
      id: "req-datos-4",
      title: "Todas las combinaciones",
      summary: "Una tabla de decisión muestra qué hacer en cada combinación de condiciones.",
      cards: [
        {
          title: "Cuando los \"si\" se enredan",
          text: "\"Si es socio, salvo feriados, a menos que...\" En una frase así se pierde alguien. En una tabla se ven todas las combinaciones.",
          visual: "logic-gates",
          teaches: ["tabla-decision"]
        },
        {
          title: "Dos condiciones, cuatro casos",
          text: "Cada condición de sí o no tiene dos respuestas. Con dos hay 2 por 2: cuatro filas. Con tres condiciones, ocho.",
          code: [
            "socio  feriado  descuento",
            "sí     sí       10",
            "sí     no       20",
            "no     sí       0",
            "no     no       5"
          ],
          teaches: ["tabla-decision"]
        },
        {
          title: "La fila que falta",
          text: "Si al llenar la tabla nadie sabe qué va en una fila, encontraste algo que nunca se había decidido. Preguntalo.",
          teaches: ["tabla-decision"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 389,
      exercises: [
        {
          kind: "mc",
          id: "req-datos-4-e1",
          prompt: "Hay tres condiciones de sí o no. ¿Cuántas filas tiene la tabla completa?",
          options: ["3", "6", "8", "9"],
          correctIndex: 2,
          explanation: "2 por 2 por 2 son 8. El error típico es multiplicar 3 por 2, que cuenta respuestas y no combinaciones.",
          concept: "tabla-decision",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "req-datos-4-e2",
          prompt: "Regla: entra gratis solo si es menor y viene con un adulto. Completá la fila:",
          codeTemplate: [
            "menor  con adulto  gratis",
            "sí     sí          sí",
            "sí     no          ___"
          ],
          blanks: [
            {
              options: ["sí", "a veces", "no"],
              correctIndex: 2
            }
          ],
          explanation: "Hacen falta las dos cosas. El error típico es mirar solo la primera columna.",
          concept: "tabla-decision",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-4-e3",
          prompt: "Al llenar la tabla, dos personas dan respuestas distintas para la misma fila. ¿Qué significa?",
          options: [
            "La regla no estaba decidida",
            "La tabla está mal dibujada",
            "Una de las dos miente",
            "Sobra una columna"
          ],
          correctIndex: 0,
          explanation: "Cada uno trabajaba a su manera sin saberlo. El error típico es elegir una y seguir sin contarlo.",
          concept: "tabla-decision",
          requires: []
        }
      ]
    },
    {
      id: "req-datos-5",
      title: "La vida de un pedido",
      summary: "Un diagrama de estados dice en qué situación está algo y qué cambios se permiten.",
      cards: [
        {
          title: "Siempre en uno",
          text: "Un pedido está creado, pagado o enviado, nunca en dos a la vez. Las flechas dicen qué cambios existen.",
          visual: "order-states",
          teaches: ["estados"]
        },
        {
          title: "Lo que no está dibujado",
          text: "Si no hay flecha de enviado a cancelado, no se puede. Esa ausencia es una regla: conviene confirmarla.",
          teaches: ["estados"]
        },
        {
          title: "Qué lo hace cambiar",
          text: "Cada flecha lleva su causa: \"entra el pago\", \"sale el camión\". Preguntá también quién puede hacerlo.",
          teaches: ["estados"]
        }
      ],
      soundscape: "engine",
      difficulty: 390,
      exercises: [
        {
          kind: "mc",
          id: "req-datos-5-e1",
          prompt: "Un pedido va de creado a pagado y a enviado. Alguien quiere pasarlo de creado a enviado. ¿Qué dice el diagrama?",
          options: [
            "Que se puede si es urgente",
            "Que no se puede: no hay flecha",
            "Que hay que crear otro pedido",
            "Que ya está pagado"
          ],
          correctIndex: 1,
          explanation: "Los cambios permitidos son las flechas. El error típico es suponer que lo que no está dicho se puede.",
          concept: "estados",
          requires: []
        },
        {
          kind: "order_steps",
          id: "req-datos-5-e2",
          prompt: "Ordená los estados de un reclamo que se resuelve:",
          steps: ["Recibido", "En revisión", "Resuelto", "Cerrado por el cliente"],
          explanation: "Llega, se mira, se resuelve y el cliente lo confirma. El error típico es cerrarlo antes de que quien reclamó esté de acuerdo.",
          concept: "estados",
          requires: []
        },
        {
          kind: "mc",
          id: "req-datos-5-e3",
          prompt: "En una biblioteca, ¿cuál es el estado de un libro y no una acción?",
          options: ["Prestar", "Devolver", "Avisar", "Prestado"],
          correctIndex: 3,
          explanation: "Dice cómo está el libro. El error típico es confundir lo que se hace con cómo queda.",
          concept: "estados",
          requires: []
        }
      ]
    }
  ]
};
