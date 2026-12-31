import type { Topic } from "@learn/shared";

/** Observador */
export const patObservador: Topic = {
  id: "pat-observador",
  title: "Observador",
  description: "Avisar a los interesados cuando algo cambia.",
  lessons: [
    {
      id: "pat-observador-1",
      title: "Avisame cuando...",
      summary: "Unos objetos se anotan y otro les avisa cuando algo cambia.",
      cards: [
        {
          title: "No llames cada cinco minutos",
          text: "Pedís que te avisen cuando llegue el libro, en vez de llamar todos los días. El que avisa es el observado; vos, un observador.",
          visual: "observer-notify",
          teaches: ["observador"]
        },
        {
          title: "Quién sabe qué",
          text: "El observado tiene una lista de interesados y no sabe qué hace cada uno. Solo sabe avisarles. En inglés, Observer.",
          teaches: ["observador"]
        },
        {
          title: "Lo usás todo el tiempo",
          text: "Un botón avisa cuando lo tocan. Una celda avisa cuando cambia, y el gráfico se redibuja.",
          teaches: ["observador"]
        }
      ],
      soundscape: "network",
      difficulty: 366,
      exercises: [
        {
          kind: "mc",
          id: "pat-observador-1-e1",
          prompt: "Un juego muestra la vida en pantalla y suena una alarma si baja. ¿Quién es el observado?",
          options: [
            "El personaje que tiene la vida",
            "La pantalla que la muestra",
            "La alarma que suena",
            "El jugador que mira"
          ],
          correctIndex: 0,
          explanation: "Es quien cambia y avisa. El error típico es elegir la pantalla porque es lo que se ve cambiar.",
          concept: "observador",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-observador-1-e2",
          prompt: "¿Qué sabe el observado de cada observador?",
          options: [
            "Qué hace con el aviso",
            "Que le puede avisar",
            "Cuándo se creó",
            "Todos sus datos"
          ],
          correctIndex: 1,
          explanation: "Con eso alcanza para no atarse. El error típico es que le diga a cada uno qué tiene que hacer.",
          concept: "observador",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-observador-1-e3",
          prompt: "Completá quién hace cada cosa:",
          codeTemplate: ["Se anota: el observador", "Avisa: ___"],
          blanks: [
            {
              options: ["el observado", "el observador", "nadie"],
              correctIndex: 0
            }
          ],
          explanation: "El que cambia avisa a los anotados. El error típico es dar vuelta los papeles por el nombre.",
          concept: "observador",
          requires: []
        }
      ]
    },
    {
      id: "pat-observador-2",
      title: "En código",
      summary: "El observado guarda una lista y la recorre para avisar.",
      cards: [
        {
          title: "Una lista y un bucle",
          text: "Anotarse es entrar a la lista. Avisar es recorrerla y mandarle a cada uno el mismo mensaje.",
          visual: "observer-notify",
          teaches: ["observador-codigo"]
        },
        {
          title: "Las piezas",
          text: "Sensor no nombra a Pantalla: solo pide que sepa enterarse.",
          code: [
            "CLASE Pantalla",
            "  ACCION enterarse(v)",
            "    ESCRIBIR \"pantalla: \", v",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Sensor",
            "  anotados <- []",
            "  ACCION anotar(o)",
            "    AGREGAR(anotados, o)",
            "  FIN ACCION",
            "  ACCION medir(v)",
            "    PARA i <- 1 HASTA LONGITUD(anotados) HACER",
            "      anotados[i].enterarse(v)",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  s <- NUEVO Sensor()",
            "  s.anotar(NUEVO Pantalla())",
            "  s.medir(30)",
            "FIN"
          ],
          output: ["pantalla: 30"],
          teaches: ["observador-codigo"]
        },
        {
          title: "Si nadie se anotó",
          text: "La lista está vacía, el bucle no da ninguna vuelta y no pasa nada. No es un error: a nadie le interesaba.",
          teaches: ["observador-codigo"]
        }
      ],
      soundscape: "machine",
      difficulty: 367,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-observador-2-e1",
          prompt: "Hay dos anotados. ¿Cuántos avisos se cuentan?",
          code: [
            "CLASE Vecino",
            "  avisos <- 0",
            "  ACCION enterarse()",
            "    avisos <- avisos + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cartero",
            "  lista <- []",
            "  ACCION anotar(v)",
            "    AGREGAR(lista, v)",
            "  FIN ACCION",
            "  ACCION llegar()",
            "    PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "      lista[i].enterarse()",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Vecino()",
            "  b <- NUEVO Vecino()",
            "  c <- NUEVO Cartero()",
            "  c.anotar(a)",
            "  c.anotar(b)",
            "  c.llegar()",
            "  ESCRIBIR a.avisos + b.avisos",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Cada anotado recibe uno. El error típico es creer que solo se avisa al último que se anotó.",
          concept: "observador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-observador-2-e2",
          prompt: "Completá para avisar a cada anotado:",
          codeTemplate: [
            "CLASE Luz",
            "  ACCION enterarse()",
            "    ESCRIBIR \"prendida\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Boton",
            "  lista <- []",
            "  ACCION anotar(o)",
            "    AGREGAR(lista, o)",
            "  FIN ACCION",
            "  ACCION tocar()",
            "    PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "      ___",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  b <- NUEVO Boton()",
            "  b.anotar(NUEVO Luz())",
            "  b.tocar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["ESCRIBIR \"tocado\"", "AGREGAR(lista, i)", "lista[i].enterarse()"],
              correctIndex: 2
            }
          ],
          explanation: "Le manda el mensaje a cada uno. El error típico es que el botón haga el trabajo de la luz.",
          concept: "observador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        },
        {
          kind: "mc",
          id: "pat-observador-2-e3",
          prompt: "Nadie se anotó y el sensor mide. ¿Qué pasa?",
          options: [
            "Falla por la lista vacía",
            "Avisa a la pantalla igual",
            "Se anota él mismo",
            "Nada: no hay a quién avisar"
          ],
          correctIndex: 3,
          explanation: "El bucle no da ninguna vuelta. El error típico es agregar un control especial que no hace falta.",
          concept: "observador-codigo",
          requires: []
        }
      ]
    },
    {
      id: "pat-observador-3",
      title: "Darse de baja",
      summary: "Quien se anota también tiene que poder irse.",
      cards: [
        {
          title: "El correo que nadie lee",
          text: "Si cerrás una pantalla y sigue anotada, le van a seguir avisando. Gasta trabajo y a veces falla. Hay que sacarla de la lista.",
          visual: "observer-notify",
          teaches: ["observador-baja"]
        },
        {
          title: "Salir de la lista",
          text: "Se guarda a los anotados en un conjunto y se borra al que se va.",
          code: [
            "CLASE Revista",
            "  anotados <- CONJUNTO()",
            "  ACCION anotar(quien)",
            "    AGREGAR(anotados, quien)",
            "  FIN ACCION",
            "  ACCION bajar(quien)",
            "    BORRAR(anotados, quien)",
            "  FIN ACCION",
            "  ACCION cuantos()",
            "    RETORNAR LONGITUD(anotados)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  r <- NUEVO Revista()",
            "  r.anotar(\"Ana\")",
            "  r.anotar(\"Leo\")",
            "  r.bajar(\"Ana\")",
            "  ESCRIBIR r.cuantos()",
            "FIN"
          ],
          output: ["1"],
          teaches: ["observador-baja"]
        },
        {
          title: "Un olvido común",
          text: "Como nada se rompe enseguida, el olvido se nota tarde: el programa ocupa cada vez más memoria y hace trabajo de más.",
          teaches: ["observador-baja"]
        }
      ],
      soundscape: "terminal",
      difficulty: 368,
      exercises: [
        {
          kind: "mc",
          id: "pat-observador-3-e1",
          prompt: "Se abre y se cierra una ventana 100 veces, y nunca se da de baja. ¿Qué pasa con cada aviso?",
          options: [
            "Llega a las 100 ventanas cerradas",
            "Llega solo a la última",
            "No llega a ninguna",
            "Se cierra la ventana que queda"
          ],
          correctIndex: 0,
          explanation: "Siguen todas en la lista. El error típico es creer que al cerrar algo sale solo de donde estaba anotado.",
          concept: "observador-baja",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-observador-3-e2",
          prompt: "Se da de baja a uno antes del aviso. ¿Qué muestra?",
          code: [
            "INICIO",
            "  anotados <- [\"Ana\", \"Leo\", \"Sol\"]",
            "  bajas <- CONJUNTO()",
            "  AGREGAR(bajas, \"Leo\")",
            "  avisados <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI TIENE(bajas, anotados[i]) == falso ENTONCES",
            "      avisados <- avisados + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR avisados",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Leo ya no recibe avisos. El error típico es contar a los tres que alguna vez se anotaron.",
          concept: "observador-baja",
          requires: [
            "agregar-dato",
            "clave-ausente",
            "conjunto",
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
          kind: "fill_blank",
          id: "pat-observador-3-e3",
          prompt: "Completá lo que corresponde al cerrar:",
          codeTemplate: ["Al abrir la pantalla: anotarse", "Al cerrar la pantalla: ___"],
          blanks: [
            {
              options: ["anotarse otra vez", "darse de baja", "no hacer nada"],
              correctIndex: 1
            }
          ],
          explanation: "Lo que se abre, se cierra. El error típico es olvidarlo porque el programa sigue andando.",
          concept: "observador-baja",
          requires: []
        }
      ]
    },
    {
      id: "pat-observador-4",
      title: "Cuidado con las cascadas",
      summary: "Un aviso puede provocar otro, y otro, y volver al principio.",
      cards: [
        {
          title: "Fichas de dominó",
          text: "A avisa a B, B cambia y avisa a C, C cambia y avisa a A. Sin un freno, no termina nunca.",
          visual: "feedback-loop",
          teaches: ["observador-cuidados"]
        },
        {
          title: "Avisar solo si cambió",
          text: "Si el valor nuevo es igual al que había, no se avisa. Ese control corta casi todas las vueltas.",
          code: [
            "CLASE Celda",
            "  valor <- 0",
            "  avisos <- 0",
            "  ACCION poner(v)",
            "    SI v != valor ENTONCES",
            "      valor <- v",
            "      avisos <- avisos + 1",
            "    FIN SI",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Celda()",
            "  c.poner(5)",
            "  c.poner(5)",
            "  c.poner(8)",
            "  ESCRIBIR c.avisos",
            "FIN"
          ],
          output: ["2"],
          teaches: ["observador-cuidados"]
        },
        {
          title: "No cuentes con el orden",
          text: "Quién se entera primero no debería importar. Si uno necesita que otro ya haya terminado, eso no es un observador: es una llamada directa.",
          teaches: ["observador-cuidados"]
        }
      ],
      soundscape: "engine",
      difficulty: 369,
      exercises: [
        {
          kind: "mc",
          id: "pat-observador-4-e1",
          prompt: "Dos celdas se copian entre sí y el programa se cuelga. ¿Qué lo corta?",
          options: [
            "Anotar a las dos más veces",
            "Avisar siempre dos veces",
            "Avisar solo cuando el valor cambia",
            "Agregar una tercera celda"
          ],
          correctIndex: 2,
          explanation: "Cuando las dos valen lo mismo, nadie avisa más. El error típico es buscar un límite de vueltas en vez del motivo.",
          concept: "observador-cuidados",
          requires: []
        },
        {
          kind: "predict_output",
          id: "pat-observador-4-e2",
          prompt: "Solo se avisa si cambia. ¿Cuántos avisos hay?",
          code: [
            "INICIO",
            "  llegan <- [20, 20, 21, 20]",
            "  actual <- 20",
            "  avisos <- 0",
            "  PARA i <- 1 HASTA 4 HACER",
            "    SI llegan[i] != actual ENTONCES",
            "      actual <- llegan[i]",
            "      avisos <- avisos + 1",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR avisos",
            "FIN"
          ],
          acceptedOutputs: ["2"],
          explanation: "Cambia a 21 y después vuelve a 20. El error típico es comparar siempre con el primer valor y contar uno.",
          concept: "observador-cuidados",
          requires: [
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
          id: "pat-observador-4-e3",
          prompt: "El informe necesita que el stock ya esté descontado, y los dos observan la misma venta. ¿Cuál es el problema?",
          options: [
            "Hay demasiados observadores",
            "La venta avisa demasiado tarde",
            "El informe es más lento que el stock",
            "Depende del orden de los avisos"
          ],
          correctIndex: 3,
          explanation: "El orden no está prometido. El error típico es que ande hoy por casualidad y falle cuando alguien se anote antes.",
          concept: "observador-cuidados",
          requires: []
        }
      ]
    },
    {
      id: "pat-observador-5",
      title: "Observador o canal",
      summary: "El observador vive dentro de un programa; un canal une programas distintos.",
      cards: [
        {
          title: "Primos hermanos",
          text: "Un canal es alguien en el medio: ventas le deja un aviso y él lo reparte entre los suscriptos. Quien avisa y quien escucha ni siquiera se conocen.",
          visual: "publish-subscribe",
          teaches: ["observador-canal", "publicar-suscribir"]
        },
        {
          title: "Diferencias",
          text: "Observador: el observado tiene la lista y avisa en el momento. Canal: otro recibe los mensajes y puede guardarlos, y quien escucha puede estar en otra máquina.",
          teaches: ["observador-canal"]
        },
        {
          title: "Cuál usar",
          text: "Una pantalla que se actualiza con un dato: observador. Avisarle una venta al sistema de envíos: un canal.",
          teaches: ["observador-canal"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 370,
      exercises: [
        {
          kind: "mc",
          id: "pat-observador-5-e1",
          prompt: "Un gráfico se redibuja cuando cambia una lista del mismo programa. ¿Qué alcanza?",
          options: [
            "Una cola entre dos programas",
            "Un observador",
            "Un canal en otra máquina",
            "Un respaldo cada noche"
          ],
          correctIndex: 1,
          explanation: "Todo pasa en el mismo lugar y al instante. El error típico es traer una pieza que une programas distintos para algo de adentro.",
          concept: "observador-canal",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-observador-5-e2",
          prompt: "¿Quién guarda la lista de interesados en un observador?",
          options: [
            "Un programa aparte",
            "Cada observador",
            "El objeto observado",
            "La pantalla"
          ],
          correctIndex: 2,
          explanation: "Por eso les avisa directo. El error típico es confundirlo con el canal, donde la guarda alguien del medio.",
          concept: "observador-canal",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-observador-5-e3",
          prompt: "Completá según el caso:",
          codeTemplate: [
            "Avisar dentro del programa: observador",
            "Avisar a otro sistema, aunque esté apagado: ___"
          ],
          blanks: [
            {
              options: ["canal con mensajes guardados", "observador", "una variable"],
              correctIndex: 0
            }
          ],
          explanation: "El mensaje tiene que esperar en algún lado. El error típico es usar un observador, que solo avisa a quien está ahí en ese momento.",
          concept: "observador-canal",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-observador-5-e4",
          prompt: "Escribí la clase Canal: lista vacía, seguir(o) lo agrega a la lista y publicar(t) llama a enterarse(t) de cada uno.",
          starter: [
            "CLASE Fan",
            "  ACCION enterarse(t)",
            "    ESCRIBIR \"vi \", t",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Canal()",
            "  c.seguir(NUEVO Fan())",
            "  c.seguir(NUEVO Fan())",
            "  LEER t",
            "  c.publicar(t)",
            "FIN"
          ],
          mustUse: ["AGREGAR", "PARA"],
          tests: [
            { inputs: ["gol"], output: ["vi gol", "vi gol"] },
            { inputs: ["foto"], output: ["vi foto", "vi foto"] }
          ],
          solution: [
            "CLASE Fan",
            "  ACCION enterarse(t)",
            "    ESCRIBIR \"vi \", t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Canal",
            "  lista <- []",
            "  ACCION seguir(o)",
            "    AGREGAR(lista, o)",
            "  FIN ACCION",
            "  ACCION publicar(t)",
            "    PARA i <- 1 HASTA LONGITUD(lista) HACER",
            "      lista[i].enterarse(t)",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Canal()",
            "  c.seguir(NUEVO Fan())",
            "  c.seguir(NUEVO Fan())",
            "  LEER t",
            "  c.publicar(t)",
            "FIN"
          ],
          explanation: "El canal solo sabe que cada uno puede enterarse. El error típico es avisar al agregarlo, y no cuando hay algo nuevo.",
          concept: "observador-codigo",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "listas", "posicion-lista", "longitud-lista", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
