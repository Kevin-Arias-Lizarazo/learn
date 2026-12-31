import type { Topic } from "@learn/shared";

/** Comando */
export const patComando: Topic = {
  id: "pat-comando",
  title: "Comando",
  description: "Guardar una acción como si fuera una cosa.",
  lessons: [
    {
      id: "pat-comando-1",
      title: "Una orden escrita",
      summary: "Un comando es un objeto que guarda qué hay que hacer.",
      cards: [
        {
          title: "La comanda",
          text: "El mozo no cocina: escribe un papel. Ese papel se puede poner en fila, tirar o repetir. Una acción escrita es una cosa. En inglés, Command.",
          teaches: ["comando"]
        },
        {
          title: "Todos iguales por fuera",
          text: "Cada comando tiene la acción hacer(). Quien los ejecuta no sabe si imprime, suma o apaga la luz.",
          code: [
            "CLASE Apagar",
            "  ACCION hacer()",
            "    RETORNAR \"luz apagada\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cerrar",
            "  ACCION hacer()",
            "    RETORNAR \"puerta cerrada\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ordenes <- [NUEVO Apagar(), NUEVO Cerrar()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR ordenes[i].hacer()",
            "  FIN PARA",
            "FIN"
          ],
          output: ["luz apagada", "puerta cerrada"],
          teaches: ["comando"]
        },
        {
          title: "Qué permite",
          text: "Guardarla para después, mandarla a otro lado, contar cuántas hubo, repetirla o deshacerla. Con una llamada común, ya pasó y no queda nada.",
          visual: "command-undo",
          teaches: ["comando"]
        }
      ],
      soundscape: "memory",
      difficulty: 381,
      exercises: [
        {
          kind: "mc",
          id: "pat-comando-1-e1",
          prompt: "¿Qué se puede hacer con una acción guardada como objeto y no con una llamada común?",
          options: [
            "Ponerla en una lista y hacerla más tarde",
            "Que devuelva un resultado",
            "Que reciba datos",
            "Que cambie el estado de otro objeto"
          ],
          correctIndex: 0,
          explanation: "Las otras tres ya las hacía una llamada. El error típico es no ver la diferencia: el comando queda, la llamada se va.",
          concept: "comando",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-comando-1-e2",
          prompt: "Completá para ejecutar todas las órdenes, en el orden de la lista:",
          codeTemplate: [
            "CLASE Saludar",
            "  ACCION hacer()",
            "    RETORNAR \"hola\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Despedir",
            "  ACCION hacer()",
            "    RETORNAR \"chau\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  l <- [NUEVO Saludar(), NUEVO Despedir()]",
            "  ESCRIBIR ___",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "l[1].hacer()",
                "l[2].hacer(), \" \", l[1].hacer()",
                "l[1].hacer(), \" \", l[2].hacer()"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Se ejecutan las dos, en el orden de la lista. El error típico es ejecutar una y olvidar el resto.",
          concept: "comando",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "mc",
          id: "pat-comando-1-e3",
          prompt: "Un botón ejecuta el comando que tenga asignado. ¿Qué sabe el botón?",
          options: [
            "Todo lo que hace el comando",
            "Que el comando tiene hacer()",
            "A qué clase pertenece",
            "Qué comandos hay en los otros botones"
          ],
          correctIndex: 1,
          explanation: "Por eso se le puede cambiar. El error típico es escribir la tarea adentro del botón.",
          concept: "comando",
          requires: []
        }
      ]
    },
    {
      id: "pat-comando-2",
      title: "Deshacer",
      summary: "Si un comando sabe hacerse, también puede saber deshacerse.",
      cards: [
        {
          title: "Ida y vuelta",
          text: "Sumar 5 se deshace restando 5. El comando recuerda cuánto sumó, y por eso sabe volver.",
          visual: "command-undo",
          teaches: ["comando-deshacer"]
        },
        {
          title: "Con una pila",
          text: "Lo que se hace se apila. Deshacer saca el último y le pide que vuelva atrás.",
          code: [
            "CLASE Sumar",
            "  n",
            "  CONSTRUIR(x)",
            "    n <- x",
            "  FIN CONSTRUIR",
            "  ACCION hacer(t)",
            "    RETORNAR t + n",
            "  FIN ACCION",
            "  ACCION deshacer(t)",
            "    RETORNAR t - n",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  historia <- PILA()",
            "  o <- NUEVO Sumar(5)",
            "  total <- o.hacer(10)",
            "  APILAR(historia, o)",
            "  u <- DESAPILAR(historia)",
            "  ESCRIBIR total, \" \", u.deshacer(total)",
            "FIN"
          ],
          output: ["15 10"],
          teaches: ["comando-deshacer"]
        },
        {
          title: "No todo vuelve",
          text: "Un correo enviado no se puede desenviar. En esos casos se pide confirmación antes, o se manda otro que corrija.",
          teaches: ["comando-deshacer"]
        }
      ],
      soundscape: "engine",
      difficulty: 382,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-comando-2-e1",
          prompt: "Se hacen dos y se deshace una. ¿Cuánto queda?",
          code: [
            "CLASE Sumar",
            "  n",
            "  CONSTRUIR(x)",
            "    n <- x",
            "  FIN CONSTRUIR",
            "  ACCION deshacer(t)",
            "    RETORNAR t - n",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  total <- 0",
            "  h <- PILA()",
            "  PARA i <- 1 HASTA 2 HACER",
            "    total <- total + i * 10",
            "    APILAR(h, NUEVO Sumar(i * 10))",
            "  FIN PARA",
            "  u <- DESAPILAR(h)",
            "  ESCRIBIR u.deshacer(total)",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation: "Sumó 10 y 20, y deshace la última, la de 20. El error típico es deshacer la primera y responder 20.",
          concept: "comando-deshacer",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "pila",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "parentesis-precedencia",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "pat-comando-2-e2",
          prompt: "¿Qué tiene que guardar un comando \"cambiar color\" para poder deshacerse?",
          options: [
            "El color nuevo solamente",
            "La hora del cambio",
            "La lista de colores posibles",
            "El color que había antes"
          ],
          correctIndex: 3,
          explanation: "Volver es poner el anterior. El error típico es guardar solo el nuevo: con eso se puede repetir, pero no volver.",
          concept: "comando-deshacer",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-comando-2-e3",
          prompt: "¿Cuál de estas acciones no se puede deshacer de verdad?",
          options: [
            "Mandar un mensaje a otra persona",
            "Mover una figura en un dibujo",
            "Cambiar el tamaño de una letra",
            "Agregar un renglón a una lista"
          ],
          correctIndex: 0,
          explanation: "La otra persona ya pudo leerlo. El error típico es prometer un deshacer que solo cambia tu pantalla.",
          concept: "comando-deshacer",
          requires: []
        }
      ]
    },
    {
      id: "pat-comando-3",
      title: "Una fila de órdenes",
      summary: "Los comandos pueden esperar en una cola y hacerse después.",
      cards: [
        {
          title: "Guardar para cuando haya señal",
          text: "Sin internet, la app anota \"mandar foto\" y \"borrar nota\". Cuando vuelve la señal, las hace en orden.",
          visual: "offline-commands",
          teaches: ["comando-cola"]
        },
        {
          title: "Cola de comandos",
          text: "Quien vacía la cola no sabe qué hace cada uno. Solo les pide hacer().",
          code: [
            "CLASE Orden",
            "  texto",
            "  CONSTRUIR(t)",
            "    texto <- t",
            "  FIN CONSTRUIR",
            "  ACCION hacer()",
            "    ESCRIBIR texto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  cola <- COLA()",
            "  ENCOLAR(cola, NUEVO Orden(\"subir foto\"))",
            "  ENCOLAR(cola, NUEVO Orden(\"borrar nota\"))",
            "  MIENTRAS NO VACIA(cola) HACER",
            "    o <- DESENCOLAR(cola)",
            "    o.hacer()",
            "  FIN MIENTRAS",
            "FIN"
          ],
          output: ["subir foto", "borrar nota"],
          teaches: ["comando-cola"]
        },
        {
          title: "Que lleven sus datos",
          text: "Como se hacen más tarde, cada comando guarda todo lo que necesita. Si confía en una variable que después cambió, hará otra cosa.",
          teaches: ["comando-cola"]
        }
      ],
      soundscape: "machine",
      difficulty: 383,
      exercises: [
        {
          kind: "mc",
          id: "pat-comando-3-e1",
          prompt: "¿Por qué cada comando de una cola tiene que llevar sus propios datos?",
          options: [
            "Porque así ocupa menos lugar",
            "Porque la cola borra los datos",
            "Porque se ejecuta más tarde",
            "Porque los demás los necesitan"
          ],
          correctIndex: 2,
          explanation: "Cuando le toque, lo de afuera pudo cambiar. El error típico es leer \"la foto actual\" y mandar otra.",
          concept: "comando-cola",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-comando-3-e2",
          prompt: "Hay tres órdenes y se corta después de dos. ¿Cuántas quedan?",
          code: [
            "INICIO",
            "  cola <- COLA()",
            "  PARA i <- 1 HASTA 3 HACER",
            "    ENCOLAR(cola, i)",
            "  FIN PARA",
            "  hechas <- 0",
            "  MIENTRAS hechas < 2 HACER",
            "    x <- DESENCOLAR(cola)",
            "    hechas <- hechas + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR LONGITUD(cola)",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation: "La que no se hizo sigue esperando. El error típico es creer que al cortar se pierde todo lo pendiente.",
          concept: "comando-cola",
          requires: [
            "cola",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "para-bucle",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-comando-3-e3",
          prompt: "Completá para sacar de la cola la orden que entró primero:",
          codeTemplate: [
            "INICIO",
            "  ordenes <- COLA()",
            "  ENCOLAR(ordenes, \"abrir\")",
            "  ENCOLAR(ordenes, \"leer\")",
            "  primera <- ___",
            "  ESCRIBIR primera, LONGITUD(ordenes)",
            "FIN"
          ],
          blanks: [
            {
              options: ["\"leer\"", "DESENCOLAR(ordenes)", "FRENTE(ordenes)"],
              correctIndex: 1
            }
          ],
          explanation: "Sale la que entró primero, y deja de estar en la cola. El error típico es solo mirarla: se haría dos veces.",
          concept: "comando-cola",
          requires: [
            "cola",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "pat-comando-4",
      title: "Muchas en una",
      summary: "Un comando puede tener otros comandos adentro.",
      cards: [
        {
          title: "\"Buenas noches\"",
          text: "Decís una frase y se apagan las luces, baja la persiana y se pone la alarma. Es un comando hecho de comandos: una macro.",
          teaches: ["comando-macro"]
        },
        {
          title: "Por fuera es uno más",
          text: "También tiene hacer(). Quien lo ejecuta no nota que adentro hay otros.",
          code: [
            "CLASE Paso",
            "  t",
            "  CONSTRUIR(x)",
            "    t <- x",
            "  FIN CONSTRUIR",
            "  ACCION hacer()",
            "    ESCRIBIR t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Macro",
            "  pasos",
            "  CONSTRUIR(p)",
            "    pasos <- p",
            "  FIN CONSTRUIR",
            "  ACCION hacer()",
            "    PARA i <- 1 HASTA LONGITUD(pasos) HACER",
            "      pasos[i].hacer()",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Macro([NUEVO Paso(\"luz\"), NUEVO Paso(\"alarma\")])",
            "  m.hacer()",
            "FIN"
          ],
          output: ["luz", "alarma"],
          teaches: ["comando-macro"]
        },
        {
          title: "Deshacer una macro",
          text: "Se deshacen sus pasos en orden contrario. Si te pusiste medias y zapatos, te sacás primero los zapatos.",
          visual: "command-undo",
          teaches: ["comando-macro"]
        }
      ],
      soundscape: "network",
      difficulty: 384,
      exercises: [
        {
          kind: "mc",
          id: "pat-comando-4-e1",
          prompt: "Una macro hizo A, B y C. ¿Cómo se deshace?",
          options: [
            "A, después B, después C",
            "B, después C, después A",
            "C, después A, después B",
            "C, después B, después A"
          ],
          correctIndex: 3,
          explanation: "El último que se hizo es el primero que se deshace. El error típico es repetir el orden de ida.",
          concept: "comando-macro",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-comando-4-e2",
          prompt: "Una macro tiene otra adentro. ¿Cuántos pasos se hacen?",
          code: [
            "CLASE Paso",
            "  ACCION cuantos()",
            "    RETORNAR 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Macro",
            "  pasos",
            "  CONSTRUIR(p)",
            "    pasos <- p",
            "  FIN CONSTRUIR",
            "  ACCION cuantos()",
            "    t <- 0",
            "    PARA i <- 1 HASTA LONGITUD(pasos) HACER",
            "      t <- t + pasos[i].cuantos()",
            "    FIN PARA",
            "    RETORNAR t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  chica <- NUEVO Macro([NUEVO Paso(), NUEVO Paso()])",
            "  grande <- NUEVO Macro([NUEVO Paso(), chica])",
            "  ESCRIBIR grande.cuantos()",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Un paso suelto y los dos de la macro chica. El error típico es contar la macro de adentro como uno solo.",
          concept: "comando-macro",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "order_steps",
          id: "pat-comando-4-e3",
          prompt: "Ordená para deshacer \"poner medias, poner zapatos, atar cordones\":",
          steps: ["Desatar los cordones", "Sacar los zapatos", "Sacar las medias"],
          explanation: "Se vuelve por el último paso. El error típico es empezar por las medias.",
          concept: "comando-macro",
          requires: []
        }
      ]
    },
    {
      id: "pat-comando-5",
      title: "Cuándo usarlo",
      summary: "Comando sirve cuando la acción tiene que esperar, viajar o volver atrás.",
      cards: [
        {
          title: "Señales",
          text: "\"Quiero deshacer\", \"que se haga después\", \"guardar un registro de lo hecho\", \"que el usuario arme sus propios botones\". Cualquiera alcanza.",
          visual: "command-undo",
          teaches: ["comando-cuando"]
        },
        {
          title: "Si no hay ninguna",
          text: "Llamar a la acción directamente es más corto y más claro. Convertir cada llamada en un objeto solo agrega clases.",
          teaches: ["comando-cuando"]
        },
        {
          title: "Un registro de yapa",
          text: "Si todo pasa por comandos y cada uno anota quién y cuándo, guardarlos cuenta la historia. Sirve para buscar errores.",
          teaches: ["comando-cuando"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 385,
      exercises: [
        {
          kind: "mc",
          id: "pat-comando-5-e1",
          prompt: "¿En cuál caso comando es demasiado?",
          options: [
            "Un editor con deshacer y rehacer",
            "Un botón que solo muestra la hora",
            "Tareas que se hacen sin conexión, más tarde",
            "Atajos que arma cada usuario"
          ],
          correctIndex: 1,
          explanation: "No hay nada que guardar ni deshacer. El error típico es aplicarlo a todos los botones por costumbre.",
          concept: "comando-cuando",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-comando-5-e2",
          prompt: "Un sistema de stock guarda cada comando ejecutado. ¿Qué ganás cuando un número no cierra?",
          options: [
            "Que el número se corrija solo",
            "Que no se puedan cometer errores",
            "Ver paso a paso cómo se llegó ahí",
            "Que haga falta menos memoria"
          ],
          correctIndex: 2,
          explanation: "La historia muestra dónde se torció. El error típico es guardar solo el resultado final.",
          concept: "comando-cuando",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-comando-5-e3",
          prompt: "Completá la señal que pide un comando:",
          codeTemplate: ["\"La persona quiere ___\""],
          blanks: [
            {
              options: [
                "volver atrás lo que hizo",
                "leer la hora en pantalla",
                "agrandar la letra del texto"
              ],
              correctIndex: 0
            }
          ],
          explanation: "Para volver atrás hay que haber guardado la acción. El error típico es pensarlo al final, cuando nada quedó anotado.",
          concept: "comando-cuando",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-comando-5-e4",
          prompt: "Escribí el comando Sumar: recibe la cuenta y un número. hacer() lo suma al valor de la cuenta y deshacer() lo resta.",
          starter: [
            "CLASE Cuenta",
            "  valor <- 10",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Cuenta()",
            "  LEER n",
            "  s <- NUEVO Sumar(c, n)",
            "  s.hacer()",
            "  ESCRIBIR c.valor",
            "  s.deshacer()",
            "  ESCRIBIR c.valor",
            "FIN"
          ],
          mustUse: ["ACCION", "CONSTRUIR"],
          tests: [
            { inputs: ["5"], output: ["15", "10"] },
            { inputs: ["7"], output: ["17", "10"] }
          ],
          solution: [
            "CLASE Cuenta",
            "  valor <- 10",
            "FIN CLASE",
            "CLASE Sumar",
            "  cuenta",
            "  n",
            "  CONSTRUIR(c, x)",
            "    cuenta <- c",
            "    n <- x",
            "  FIN CONSTRUIR",
            "  ACCION hacer()",
            "    cuenta.valor <- cuenta.valor + n",
            "  FIN ACCION",
            "  ACCION deshacer()",
            "    cuenta.valor <- cuenta.valor - n",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Cuenta()",
            "  LEER n",
            "  s <- NUEVO Sumar(c, n)",
            "  s.hacer()",
            "  ESCRIBIR c.valor",
            "  s.deshacer()",
            "  ESCRIBIR c.valor",
            "FIN"
          ],
          explanation: "El comando guarda lo necesario para hacer y para volver atrás. El error típico es no guardar el número y no saber cuánto restar.",
          concept: "comando-deshacer",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
