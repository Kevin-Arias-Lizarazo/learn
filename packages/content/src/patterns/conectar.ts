import type { Topic } from "@learn/shared";

/** Adaptador y fachada */
export const patConectar: Topic = {
  id: "pat-conectar",
  title: "Adaptador y fachada",
  description: "Hacer encajar piezas y simplificar su uso.",
  lessons: [
    {
      id: "pat-conectar-1",
      title: "Piezas que no encajan",
      summary: "Un adaptador traduce entre dos partes que hablan distinto.",
      cards: [
        {
          title: "El enchufe de viaje",
          text: "Tu cargador anda y el enchufe del hotel también. Lo que falta es una pieza en el medio. En inglés, Adapter.",
          visual: "adapter-plug",
          teaches: ["adaptador"]
        },
        {
          title: "Sin tocar ninguno",
          text: "Una de las dos partes suele ser de otros: no la podés cambiar. Y la tuya no querés cambiarla. El adaptador va en el medio.",
          teaches: ["adaptador"]
        },
        {
          title: "Solo traduce",
          text: "Cambia nombres, orden de datos o unidades. Si empieza a decidir descuentos, dejó de ser un adaptador.",
          teaches: ["adaptador"]
        }
      ],
      soundscape: "machine",
      difficulty: 371,
      exercises: [
        {
          kind: "mc",
          id: "pat-conectar-1-e1",
          prompt: "Tu programa pide kilos y una balanza comprada responde en libras. ¿Qué hace el adaptador?",
          options: [
            "Recibe libras y entrega kilos",
            "Cambia el programa para usar libras",
            "Cambia la balanza por dentro",
            "Guarda los pesos en una lista"
          ],
          correctIndex: 0,
          explanation: "Traduce, sin tocar a ninguno de los dos. El error típico es llenar el programa de conversiones.",
          concept: "adaptador",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-conectar-1-e2",
          prompt: "¿Qué trabajo NO le corresponde a un adaptador?",
          options: [
            "Cambiar el nombre de una acción",
            "Decidir a quién se le hace descuento",
            "Pasar de metros a kilómetros",
            "Dar vuelta el orden de dos datos"
          ],
          correctIndex: 1,
          explanation: "Es una regla del negocio. El error típico es aprovechar que está en el medio y meterle decisiones.",
          concept: "adaptador",
          requires: ["operadores-logicos"]
        },
        {
          kind: "fill_blank",
          id: "pat-conectar-1-e3",
          prompt: "Completá la pieza del medio:",
          codeTemplate: [
            "Mi programa pide: guardar(texto)",
            "El servicio ofrece: upload(file), subir un archivo",
            "En el medio: ___"
          ],
          blanks: [
            {
              options: ["una fábrica", "una lista", "un adaptador"],
              correctIndex: 2
            }
          ],
          explanation: "Convierte un pedido en el otro. El error típico es usar upload directo en todo el programa.",
          concept: "adaptador",
          requires: []
        }
      ]
    },
    {
      id: "pat-conectar-2",
      title: "En código",
      summary: "El adaptador ofrece lo que pide tu programa y por dentro llama al otro.",
      cards: [
        {
          title: "Dos caras",
          text: "Hacia tu programa muestra cobrar(). Hacia el servicio usa pay(). La traducción queda escondida adentro.",
          visual: "adapter-plug",
          teaches: ["adaptador-codigo"]
        },
        {
          title: "Las tres clases",
          text: "Banco es de otra empresa y no se toca. Su acción pay (pagar, en inglés) espera centavos. Adaptador recibe pesos, los pasa a centavos y llama a pay.",
          code: [
            "CLASE Banco",
            "  ACCION pay(cents)",
            "    RETORNAR \"paid \" + cents",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Adaptador",
            "  banco",
            "  CONSTRUIR(b)",
            "    banco <- b",
            "  FIN CONSTRUIR",
            "  ACCION cobrar(pesos)",
            "    RETORNAR banco.pay(pesos * 100)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  caja <- NUEVO Adaptador(NUEVO Banco())",
            "  ESCRIBIR caja.cobrar(5)",
            "FIN"
          ],
          output: ["paid 500"],
          teaches: ["adaptador-codigo"]
        },
        {
          title: "Si cambia el banco",
          text: "Se escribe otro adaptador con la misma acción cobrar. El resto del programa ni se entera.",
          teaches: ["adaptador-codigo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 372,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-conectar-2-e1",
          prompt: "El termómetro responde en décimas de grado. ¿Qué muestra?",
          code: [
            "CLASE Termometro",
            "  ACCION read()",
            "    RETORNAR 365",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Adaptador",
            "  t",
            "  CONSTRUIR(x)",
            "    t <- x",
            "  FIN CONSTRUIR",
            "  ACCION grados()",
            "    RETORNAR t.read() / 10",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Adaptador(NUEVO Termometro())",
            "  ESCRIBIR a.grados()",
            "FIN"
          ],
          acceptedOutputs: ["36.5"],
          explanation: "El adaptador divide por 10. El error típico es responder 365, que es lo que dice el aparato sin traducir.",
          concept: "adaptador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "pat-conectar-2-e2",
          prompt: "Completá para que saludar use la acción del otro:",
          codeTemplate: [
            "CLASE Robot",
            "  ACCION sayHi()",
            "    RETORNAR \"hi\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Adaptador",
            "  robot",
            "  CONSTRUIR(r)",
            "    robot <- r",
            "  FIN CONSTRUIR",
            "  ACCION saludar()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Adaptador(NUEVO Robot())",
            "  ESCRIBIR a.saludar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["robot.saludar()", "robot.sayHi()", "\"hola\""],
              correctIndex: 1
            }
          ],
          explanation: "Por dentro llama con el nombre que el otro entiende. El error típico es pedirle saludar(), que no existe ahí.",
          concept: "adaptador-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "pat-conectar-2-e3",
          prompt: "La empresa le cambia el nombre a una acción de su servicio. ¿Qué tocás si tenés un adaptador?",
          options: [
            "Todas las pantallas que cobran",
            "El código de la empresa",
            "La base de datos",
            "Solo el adaptador"
          ],
          correctIndex: 3,
          explanation: "Es el único que conocía ese nombre. El error típico es haberlo usado también \"solo una vez\" en otro lado.",
          concept: "adaptador-codigo",
          requires: []
        }
      ]
    },
    {
      id: "pat-conectar-3",
      title: "Una sola puerta",
      summary: "Una fachada ofrece algo simple y por dentro maneja muchas piezas.",
      cards: [
        {
          title: "El botón de la peli",
          text: "Prender el equipo, bajar la luz, cargar el video. O un botón que lo haga todo. Esa es la fachada. En inglés, Facade.",
          visual: "facade-door",
          teaches: ["fachada"]
        },
        {
          title: "Para lo común",
          text: "Resuelve el caso de todos los días. Quien necesite algo raro puede seguir usando las piezas directamente.",
          teaches: ["fachada"]
        },
        {
          title: "Menos hilos",
          text: "Sin fachada, veinte pantallas conocen cinco clases. Con ella, conocen una. Si cambia el orden de los pasos, cambia un lugar.",
          teaches: ["fachada"]
        }
      ],
      soundscape: "network",
      difficulty: 373,
      exercises: [
        {
          kind: "mc",
          id: "pat-conectar-3-e1",
          prompt: "Para mandar un paquete hay que pesar, calcular, imprimir y avisar. Lo hacen diez pantallas. ¿Qué ayuda?",
          options: [
            "Una clase con la acción enviar(paquete)",
            "Copiar los cuatro pasos en cada pantalla",
            "Una pantalla con los cuatro botones",
            "Un comentario que explique los pasos"
          ],
          correctIndex: 0,
          explanation: "Las pantallas piden una cosa y la fachada hace las cuatro. El error típico es copiar los pasos y que en una falte alguno.",
          concept: "fachada",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-conectar-3-e2",
          prompt: "Una fachada pesa, calcula, imprime y avisa para enviar un paquete. Alguien necesita solo pesarlo. ¿Qué pasa?",
          options: [
            "Tiene que enviarlo igual",
            "La fachada se lo prohíbe",
            "Puede usar la balanza directamente",
            "Hay que borrar la fachada"
          ],
          correctIndex: 2,
          explanation: "Simplifica lo común, no cierra lo demás. El error típico es meterle una acción por cada caso raro hasta que deja de ser simple.",
          concept: "fachada",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-conectar-3-e3",
          prompt: "Completá lo que ve quien usa la fachada:",
          codeTemplate: ["Adentro: prender, bajar luces, cargar video", "Afuera: ___"],
          blanks: [
            {
              options: ["verPelicula()", "prender() y cargar()", "los tres aparatos"],
              correctIndex: 0
            }
          ],
          explanation: "Una acción con nombre de lo que la persona quiere. El error típico es mostrar otra vez los pasos.",
          concept: "fachada",
          requires: []
        }
      ]
    },
    {
      id: "pat-conectar-4",
      title: "La fachada por dentro",
      summary: "La fachada crea o recibe las piezas y las llama en orden.",
      cards: [
        {
          title: "El orden queda escrito una vez",
          text: "Si el equipo se prende después del video, no se ve nada. Ese detalle vive en la fachada, y nadie más tiene que saberlo.",
          visual: "facade-door",
          teaches: ["fachada-codigo"]
        },
        {
          title: "Un ejemplo",
          text: "Viaje usa dos clases. Afuera hay una sola acción.",
          code: [
            "CLASE Vuelo",
            "  ACCION precio()",
            "    RETORNAR 300",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Hotel",
            "  ACCION precio(noches)",
            "    RETORNAR noches * 50",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Viaje",
            "  vuelo <- NUEVO Vuelo()",
            "  hotel <- NUEVO Hotel()",
            "  ACCION total(noches)",
            "    RETORNAR vuelo.precio() + hotel.precio(noches)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  v <- NUEVO Viaje()",
            "  ESCRIBIR v.total(2)",
            "FIN"
          ],
          output: ["400"],
          teaches: ["fachada-codigo"]
        },
        {
          title: "Que no crezca sin fin",
          text: "Una fachada con sesenta acciones ya no simplifica. Si pasa eso, conviene una por tema.",
          teaches: ["fachada-codigo"]
        }
      ],
      soundscape: "engine",
      difficulty: 374,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-conectar-4-e1",
          prompt: "La fachada llama a las dos piezas en orden. ¿Qué muestra?",
          code: [
            "CLASE Agua",
            "  ACCION calentar()",
            "    RETORNAR \"agua\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Yerba",
            "  ACCION poner()",
            "    RETORNAR \"yerba\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Matero",
            "  agua <- NUEVO Agua()",
            "  yerba <- NUEVO Yerba()",
            "  ACCION cebar()",
            "    RETORNAR yerba.poner() + \" y \" + agua.calentar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Matero()",
            "  ESCRIBIR m.cebar()",
            "FIN"
          ],
          acceptedOutputs: ["yerba y agua"],
          explanation: "El orden es el de la acción cebar. El error típico es seguir el orden en que están escritas las clases.",
          concept: "fachada-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "pat-conectar-4-e2",
          prompt: "Una fachada tiene 60 acciones. ¿Qué conviene?",
          options: [
            "Agregarle un buscador de acciones",
            "Sacarle los nombres a las acciones",
            "Pasar las 60 a cada pantalla",
            "Partirla en varias, por tema"
          ],
          correctIndex: 3,
          explanation: "Volvió a ser difícil de usar. El error típico es agregarle siempre una más porque \"ya está ahí\".",
          concept: "fachada-codigo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-conectar-4-e3",
          prompt: "Completá para que la fachada use la pieza que falta:",
          codeTemplate: [
            "CLASE Luz",
            "  ACCION bajar()",
            "    RETORNAR \"luz baja\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Video",
            "  ACCION cargar()",
            "    RETORNAR \"video listo\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cine",
            "  luz <- NUEVO Luz()",
            "  video <- NUEVO Video()",
            "  ACCION empezar()",
            "    RETORNAR luz.bajar() + \", \" + ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  c <- NUEVO Cine()",
            "  ESCRIBIR c.empezar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["luz.cargar()", "video", "video.cargar()"],
              correctIndex: 2
            }
          ],
          explanation: "Le pide a la pieza que sabe hacerlo. El error típico es pedirle el video a la luz.",
          concept: "fachada-codigo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "pat-conectar-5",
      title: "¿Cuál de las dos?",
      summary: "El adaptador hace encajar; la fachada hace simple.",
      cards: [
        {
          title: "Preguntá qué te molesta",
          text: "\"No encaja\": adaptador. \"Es un lío de usar\": fachada. Las dos se ponen en el medio, pero por motivos distintos.",
          visual: "adapter-plug",
          teaches: ["adaptador-o-fachada"]
        },
        {
          title: "Una mirada rápida",
          text: "El adaptador tiene enfrente una pieza y conserva lo que tu programa ya pedía. La fachada tiene varias y ofrece algo nuevo y más corto.",
          teaches: ["adaptador-o-fachada"]
        },
        {
          title: "Pueden ir juntas",
          text: "Una fachada de pagos puede usar por dentro un adaptador para cada banco.",
          teaches: ["adaptador-o-fachada"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 375,
      exercises: [
        {
          kind: "mc",
          id: "pat-conectar-5-e1",
          prompt: "El programa ya pide enviarSms(). El servicio nuevo tiene la acción send(). ¿Qué usás?",
          options: ["Una fachada", "Un adaptador", "Una fábrica", "Un observador"],
          correctIndex: 1,
          explanation: "Hace lo mismo con otro nombre: no encaja. El error típico es elegir fachada porque también va en el medio.",
          concept: "adaptador-o-fachada",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-conectar-5-e2",
          prompt: "Para crear una cuenta hay que usar seis clases en un orden exacto. ¿Qué usás?",
          options: ["Un adaptador", "Una estrategia", "Una fachada", "Un observador"],
          correctIndex: 2,
          explanation: "Todo encaja, pero es complicado. El error típico es adaptar cada clase por separado y dejar el lío igual.",
          concept: "adaptador-o-fachada",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-conectar-5-e3",
          prompt: "Completá qué patrón responde a cada queja:",
          codeTemplate: ["\"No encaja\": adaptador", "\"Es un lío de usar\": ___"],
          blanks: [
            {
              options: ["adaptador", "fachada", "fábrica"],
              correctIndex: 1
            }
          ],
          explanation: "Ofrece una entrada simple. El error típico es usar los dos nombres como si fueran lo mismo.",
          concept: "adaptador-o-fachada",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-conectar-5-e4",
          prompt: "Viejo guarda en gramos con guardarGramos(g). Escribí Adaptador, que recibe uno y ofrece guardar(kilos), pasándolos a gramos.",
          starter: [
            "CLASE Viejo",
            "  ACCION guardarGramos(g)",
            "    RETORNAR g + \" gramos\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER k",
            "  a <- NUEVO Adaptador(NUEVO Viejo())",
            "  ESCRIBIR a.guardar(k)",
            "FIN"
          ],
          mustUse: ["CONSTRUIR"],
          tests: [
            { inputs: ["2"], output: ["2000 gramos"] },
            { inputs: ["5"], output: ["5000 gramos"] }
          ],
          solution: [
            "CLASE Viejo",
            "  ACCION guardarGramos(g)",
            "    RETORNAR g + \" gramos\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Adaptador",
            "  viejo",
            "  CONSTRUIR(v)",
            "    viejo <- v",
            "  FIN CONSTRUIR",
            "  ACCION guardar(kilos)",
            "    RETORNAR viejo.guardarGramos(kilos * 1000)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER k",
            "  a <- NUEVO Adaptador(NUEVO Viejo())",
            "  ESCRIBIR a.guardar(k)",
            "FIN"
          ],
          explanation: "Hacia afuera habla en kilos, y por dentro traduce. El error típico es cambiar la clase Viejo, que puede no ser tuya.",
          concept: "adaptador-codigo",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "parentesis-precedencia", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
