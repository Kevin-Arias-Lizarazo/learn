import type { Topic } from "@learn/shared";

/** Guardar datos */
export const datosArq: Topic = {
  id: "arq-datos",
  title: "Guardar datos",
  description: "Que lo importante no se pierda ni se contradiga.",
  lessons: [
    {
      id: "arq-datos-1",
      title: "Memoria que dura",
      summary: "Una base de datos guarda información aunque el programa se apague.",
      cards: [
        {
          title: "La libreta y la cabeza",
          text: "Lo que está en la memoria del programa se va cuando se apaga. La base de datos es la libreta: queda escrito.",
          visual: "black-box",
          teaches: ["base-datos"]
        },
        {
          title: "No es solo un archivo",
          text: "Deja que muchos lean y escriban a la vez, busca rápido entre millones y cuida que los datos cumplan reglas.",
          teaches: ["base-datos"]
        },
        {
          title: "Qué va ahí",
          text: "Lo que no te podés permitir perder: clientes, ventas, turnos. Lo que se puede volver a calcular, como un total, muchas veces no hace falta guardarlo.",
          teaches: ["base-datos"]
        }
      ],
      soundscape: "memory",
      difficulty: 426,
      exercises: [
        {
          kind: "mc",
          id: "arq-datos-1-e1",
          prompt: "Los turnos están en una lista dentro del programa. Se corta la luz. ¿Qué pasa con ellos?",
          options: [
            "Quedan en la lista",
            "Pasan a otra máquina",
            "Se mandan por correo",
            "Se pierden"
          ],
          correctIndex: 3,
          explanation: "La memoria del programa se vacía al apagarse. El error típico es creer que una variable guarda algo para siempre.",
          concept: "base-datos",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-datos-1-e2",
          prompt: "¿Qué da una base de datos que un archivo de texto común no da?",
          options: [
            "Que muchos escriban a la vez sin pisarse",
            "Que los datos ocupen lugar",
            "Que se pueda leer más tarde",
            "Que lo escrito siga ahí mañana"
          ],
          correctIndex: 0,
          explanation: "Está hecha para eso. El error típico es creer que la única diferencia es el tamaño: el archivo también dura.",
          concept: "base-datos",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-datos-1-e3",
          prompt: "Completá lo que NO hace falta guardar porque se puede calcular:",
          codeTemplate: ["Guardar: precio y cantidad", "Calcular: ___"],
          blanks: [
            {
              options: ["la fecha de la venta", "el cliente", "el total"],
              correctIndex: 2
            }
          ],
          explanation: "Sale de multiplicar los otros dos. El error típico es guardar todo y que un día el total no coincida.",
          concept: "base-datos",
          requires: ["operadores-logicos"]
        }
      ]
    },
    {
      id: "arq-datos-2",
      title: "Tablas y números únicos",
      summary: "Una clave primaria identifica cada fila; otra tabla la usa para señalarla.",
      cards: [
        {
          title: "El número de documento",
          text: "Dos personas se pueden llamar igual, pero no tienen el mismo número. En una tabla, esa columna que no se repite es la clave primaria.",
          visual: "keys-link",
          teaches: ["clave-primaria", "clave-foranea"]
        },
        {
          title: "Señalar sin copiar",
          text: "El pedido guarda el número del cliente, no su nombre ni su dirección. Esa columna que señala a otra tabla es una clave foránea.",
          code: [
            "clientes            pedidos",
            "nro  nombre         nro  cliente",
            "7    Ana            101  7",
            "8    Leo            102  7"
          ],
          teaches: ["clave-foranea"]
        },
        {
          title: "Por qué no copiar",
          text: "Si Ana se muda, se cambia en un lugar. Con su dirección copiada en 40 pedidos, alguna copia va a quedar vieja.",
          teaches: ["clave-foranea"]
        }
      ],
      soundscape: "network",
      difficulty: 427,
      exercises: [
        {
          kind: "mc",
          id: "arq-datos-2-e1",
          prompt: "Una tabla de alumnos de un país entero. ¿Qué columna sirve como clave primaria?",
          options: [
            "El nombre y el apellido juntos",
            "La fecha de nacimiento",
            "El número de legajo, único para cada uno",
            "El curso al que va"
          ],
          correctIndex: 2,
          explanation: "Tiene que ser distinta en cada fila. El error típico es usar el nombre: en un país hay muchos repetidos.",
          concept: "clave-primaria",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-datos-2-e2",
          prompt: "Cada libro guarda el número de su autor. ¿Qué es ese número en la tabla de libros?",
          options: [
            "La clave primaria del libro",
            "El nombre del autor",
            "La cantidad de autores",
            "Una clave foránea"
          ],
          correctIndex: 3,
          explanation: "Señala una fila de otra tabla. El error típico es confundirla con la clave que identifica al propio libro.",
          concept: "clave-foranea",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-datos-2-e3",
          prompt: "Se busca el nombre del cliente del pedido 102. ¿Qué muestra?",
          code: [
            "INICIO",
            "  clientes <- MAPA()",
            "  PONER(clientes, 7, \"Ana\")",
            "  PONER(clientes, 8, \"Leo\")",
            "  pedidos <- MAPA()",
            "  PONER(pedidos, 101, 7)",
            "  PONER(pedidos, 102, 8)",
            "  ESCRIBIR OBTENER(clientes, OBTENER(pedidos, 102))",
            "FIN"
          ],
          acceptedOutputs: ["Leo"],
          explanation: "El pedido 102 lleva al cliente 8, y el 8 es Leo. El error típico es mostrar el número y olvidar el segundo salto.",
          concept: "clave-foranea",
          requires: ["mapa", "estructura-algoritmo", "escribir-salida", "asignacion"]
        }
      ]
    },
    {
      id: "arq-datos-3",
      title: "Todo o nada",
      summary: "Una transacción agrupa pasos que se cumplen juntos o no se cumple ninguno.",
      cards: [
        {
          title: "Una transferencia",
          text: "Sacar de una cuenta y poner en otra son dos pasos. Si se corta en el medio, la plata desaparece. Tienen que ir juntos.",
          visual: "transaction-undo",
          teaches: ["transaccion"]
        },
        {
          title: "Cómo funciona",
          text: "Se abre la transacción, se hacen los pasos y al final se confirma. Si algo falla antes, la base deshace todo y queda como estaba.",
          teaches: ["transaccion"]
        },
        {
          title: "Con medida",
          text: "Mientras dura, puede hacer esperar a otros. Por eso se hace corta: solo los pasos que tienen que ir juntos.",
          teaches: ["transaccion"]
        }
      ],
      soundscape: "machine",
      difficulty: 428,
      exercises: [
        {
          kind: "mc",
          id: "arq-datos-3-e1",
          prompt: "¿Qué pasos tienen que ir en una misma transacción?",
          options: [
            "Mostrar el menú y elegir un plato",
            "Crear la venta y descontar el stock",
            "Abrir la app y mirar una foto",
            "Buscar un libro y leer el resumen"
          ],
          correctIndex: 1,
          explanation: "Si se hace uno solo, los números no cierran. El error típico es agrupar pasos que solo leen: no dejan nada a medias.",
          concept: "transaccion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-datos-3-e2",
          prompt: "El segundo paso falla y se vuelve al valor guardado. ¿Qué muestra?",
          code: [
            "INICIO",
            "  cuenta <- 100",
            "  antes <- cuenta",
            "  cuenta <- cuenta - 40",
            "  fallo <- verdadero",
            "  SI fallo == verdadero ENTONCES",
            "    cuenta <- antes",
            "  FIN SI",
            "  ESCRIBIR cuenta",
            "FIN"
          ],
          acceptedOutputs: ["100"],
          explanation: "Se deshace la resta y queda como al principio. El error típico es responder 60, que es dejar el trabajo por la mitad.",
          concept: "transaccion",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "arq-datos-3-e3",
          prompt: "Ordená una transacción que sale bien:",
          steps: [
            "Abrir la transacción",
            "Restar de la cuenta A",
            "Sumar a la cuenta B lo que salió de A",
            "Confirmar"
          ],
          explanation: "Los pasos quedan entre abrir y confirmar. El error típico es confirmar después del primero y perder la protección.",
          concept: "transaccion",
          requires: []
        }
      ]
    },
    {
      id: "arq-datos-4",
      title: "Copias de seguridad",
      summary: "Una réplica ayuda si se cae una máquina; un respaldo, si se borró algo.",
      cards: [
        {
          title: "Dos copias distintas",
          text: "Una réplica es otra máquina con los mismos datos al momento. Un respaldo es una foto de cómo estaba todo ayer.",
          visual: "quality-tradeoff",
          teaches: ["replica-respaldo"]
        },
        {
          title: "No se reemplazan",
          text: "Si alguien borra una tabla por error, la réplica también la borra, enseguida. Ahí te salva el respaldo.",
          teaches: ["replica-respaldo"]
        },
        {
          title: "Probar que vuelve",
          text: "Un respaldo que nunca se probó es una esperanza. Cada tanto se restaura en otra máquina para ver si sirve.",
          teaches: ["replica-respaldo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 429,
      exercises: [
        {
          kind: "mc",
          id: "arq-datos-4-e1",
          prompt: "Alguien borró sin querer las ventas de marzo. ¿Qué ayuda?",
          options: [
            "La réplica de la base",
            "Reiniciar el servidor",
            "El respaldo de ayer",
            "Agregar otra réplica"
          ],
          correctIndex: 2,
          explanation: "La réplica ya copió el borrado. El error típico es creer que con réplicas no hacen falta respaldos.",
          concept: "replica-respaldo",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-datos-4-e2",
          prompt: "La máquina de la base se quemó y hay que seguir vendiendo ya. ¿Qué ayuda más?",
          options: [
            "Una réplica al día",
            "El respaldo del mes pasado",
            "Una copia de la pantalla",
            "Un informe de ventas"
          ],
          correctIndex: 0,
          explanation: "Toma su lugar con los datos de hace un momento. El error típico es contar solo con el respaldo: hay que restaurarlo y le falta lo último.",
          concept: "replica-respaldo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-datos-4-e3",
          prompt: "Completá el paso que casi siempre se olvida:",
          codeTemplate: [
            "1. Hacer un respaldo cada noche",
            "2. Guardarlo en otro lugar",
            "3. ___"
          ],
          blanks: [
            {
              options: [
                "Borrar el de la noche anterior",
                "Probar que se puede restaurar",
                "Avisar que ya se hizo"
              ],
              correctIndex: 1
            }
          ],
          explanation: "Si no se puede volver, no es un respaldo. El error típico es descubrir que estaba vacío el día que hace falta.",
          concept: "replica-respaldo",
          requires: []
        }
      ]
    },
    {
      id: "arq-datos-5",
      title: "Recordar para no preguntar",
      summary: "Una caché guarda respuestas para no volver a buscarlas.",
      cards: [
        {
          title: "El imán de la heladera",
          text: "Tenés el teléfono de la pizzería en la heladera para no buscarlo cada vez. Una caché es eso: una copia cerca y rápida.",
          visual: "cache-hit",
          teaches: ["cache"]
        },
        {
          title: "Mirar primero ahí",
          text: "Si la clave está, se responde. Si no, se busca en la base y se guarda para la próxima.",
          code: [
            "CLASE Servicio",
            "  cache <- MAPA()",
            "  viajes <- 0",
            "  ACCION precio(cod)",
            "    SI TIENE(cache, cod) == falso ENTONCES",
            "      viajes <- viajes + 1",
            "      PONER(cache, cod, 250)",
            "    FIN SI",
            "    RETORNAR OBTENER(cache, cod)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  s <- NUEVO Servicio()",
            "  a <- s.precio(\"A1\")",
            "  b <- s.precio(\"A1\")",
            "  ESCRIBIR b, \" con \", s.viajes, \" viaje\"",
            "FIN"
          ],
          output: ["250 con 1 viaje"],
          teaches: ["cache"]
        },
        {
          title: "El problema de lo viejo",
          text: "Si el precio cambia, la copia queda vieja. Se le pone un vencimiento o se borra al cambiar. Lo que no puede estar viejo, como un saldo, no se guarda así nomás.",
          teaches: ["cache"]
        }
      ],
      soundscape: "engine",
      difficulty: 430,
      exercises: [
        {
          kind: "predict_output",
          id: "arq-datos-5-e1",
          prompt: "Se piden cuatro precios y se cuentan los viajes a la base. ¿Qué muestra?",
          code: [
            "INICIO",
            "  cache <- MAPA()",
            "  viajes <- 0",
            "  pedidos <- [\"A\", \"B\", \"A\", \"A\"]",
            "  PARA i <- 1 HASTA 4 HACER",
            "    SI TIENE(cache, pedidos[i]) == falso ENTONCES",
            "      viajes <- viajes + 1",
            "      PONER(cache, pedidos[i], 1)",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR viajes",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Uno por A y otro por B; las dos A que siguen salen de la caché. El error típico es contar un viaje por pedido.",
          concept: "cache",
          requires: [
            "mapa",
            "clave-ausente",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "arq-datos-5-e2",
          prompt: "¿Para qué dato conviene más una caché?",
          options: [
            "El saldo antes de una transferencia",
            "La lista de países, que casi no cambia",
            "Los asientos libres al confirmar",
            "La clave que alguien acaba de cambiar"
          ],
          correctIndex: 1,
          explanation: "Se pide mucho y es difícil que quede vieja. El error típico es guardar así algo que tiene que estar al segundo.",
          concept: "cache",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-datos-5-e3",
          prompt: "Cambiaste un precio en la base y la página sigue mostrando el anterior. ¿Qué es lo más probable?",
          options: [
            "La base no guardó el cambio",
            "La página se apagó",
            "El precio nuevo es incorrecto",
            "La caché tiene la copia vieja"
          ],
          correctIndex: 3,
          explanation: "La página no fue hasta la base. El error típico es volver a cambiar el precio una y otra vez en vez de renovar la caché.",
          concept: "cache",
          requires: []
        }
      ]
    }
  ]
};
