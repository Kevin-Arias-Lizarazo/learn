import type { Topic } from "@learn/shared";

/** Acciones */
export const acciones: Topic = {
  id: "obj-acciones",
  title: "Acciones",
  description: "Lo que un objeto sabe hacer: cambiar, calcular y responder.",
  lessons: [
    {
      id: "obj-acciones-1",
      title: "Acciones que cambian",
      summary: "Una acción puede modificar los atributos de su objeto.",
      cards: [
        {
          title: "También se llaman métodos",
          text: "En muchos lenguajes, a las acciones de una clase se las llama métodos. Es la misma idea: una función que vive en el objeto.",
          visual: "function-machine",
          teaches: ["metodo"]
        },
        {
          title: "Trabaja con lo suyo",
          text: "La acción usa los atributos del objeto sin que se los pases. Ya los tiene a mano porque son suyos.",
          code: [
            "CLASE Bateria",
            "  carga <- 50",
            "  ACCION enchufar(minutos)",
            "    carga <- carga + minutos",
            "    SI carga > 100 ENTONCES",
            "      carga <- 100",
            "    FIN SI",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  celu <- NUEVO Bateria()",
            "  celu.enchufar(80)",
            "  ESCRIBIR celu.carga",
            "FIN"
          ],
          output: ["100"],
          teaches: ["metodo"]
        },
        {
          title: "El programa queda corto",
          text: "El programa solo dice enchufar. Que no pase de 100 es un detalle que resuelve la batería, y no hay que recordarlo afuera.",
          teaches: ["metodo"]
        }
      ],
      soundscape: "engine",
      difficulty: 261,
      exercises: [
        {
          kind: "mc",
          id: "obj-acciones-1-e1",
          prompt: "¿Por qué enchufar no recibe la carga actual como dato?",
          options: [
            "Porque el objeto ya la tiene guardada",
            "Porque siempre vale 50",
            "Porque la carga no importa",
            "Porque una acción no puede recibir datos"
          ],
          correctIndex: 0,
          explanation: "La carga es un atributo del mismo objeto. El error típico es pasarle a una acción datos que el objeto ya tiene.",
          concept: "metodo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-acciones-1-e2",
          prompt: "El volumen no baja de 0. ¿Qué muestra?",
          code: [
            "CLASE Parlante",
            "  volumen <- 4",
            "  ACCION bajar(cuanto)",
            "    volumen <- volumen - cuanto",
            "    SI volumen < 0 ENTONCES",
            "      volumen <- 0",
            "    FIN SI",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  living <- NUEVO Parlante()",
            "  living.bajar(3)",
            "  living.bajar(3)",
            "  ESCRIBIR living.volumen",
            "FIN"
          ],
          acceptedOutputs: ["0"],
          explanation: "Queda en 1 y al bajar 3 más pasaría a -2, así que se corrige a 0. El error típico es responder -2 sin mirar la decisión.",
          concept: "metodo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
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
          id: "obj-acciones-1-e3",
          prompt: "Ordená la clase con su acción, el objeto, el mensaje y la salida:",
          steps: [
            "CLASE Vela",
            "altura <- 20",
            "ACCION arder(horas)",
            "altura <- altura - horas",
            "FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "torta <- NUEVO Vela()",
            "torta.arder(2)",
            "ESCRIBIR torta.altura",
            "FIN"
          ],
          explanation: "El molde va completo antes de INICIO, y después se crea, se usa y se mira. El error típico es mostrar antes de mandar el mensaje.",
          concept: "metodo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-acciones-2",
      title: "Acciones que responden",
      summary: "Una acción puede devolver un valor calculado con sus datos.",
      cards: [
        {
          title: "Preguntarle a un objeto",
          text: "Una acción con RETORNAR devuelve un valor. En el dibujo, la entrada sabe su precio y responde cuánto cuestan tres.",
          visual: "method-call",
          teaches: ["accion-devuelve"]
        },
        {
          title: "Usa lo suyo y lo que recibe",
          text: "precio es del objeto; cuantas llega con el mensaje. La respuesta sale de los dos.",
          code: [
            "CLASE Entrada",
            "  precio <- 100",
            "  ACCION total(cuantas)",
            "    RETORNAR precio * cuantas",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  recital <- NUEVO Entrada()",
            "  ESCRIBIR recital.total(3)",
            "FIN"
          ],
          output: ["300"],
          teaches: ["accion-devuelve"]
        },
        {
          title: "No guardes lo que podés calcular",
          text: "El total no es un atributo: se calcula cuando hace falta. Si guardaras las dos cosas, podrían dejar de coincidir.",
          visual: "method-call",
          teaches: ["accion-devuelve"]
        }
      ],
      soundscape: "engine",
      difficulty: 262,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-acciones-2-e1",
          prompt: "¿Qué responde el rectángulo?",
          code: [
            "CLASE Rectangulo",
            "  base <- 4",
            "  altura <- 3",
            "  ACCION area()",
            "    RETORNAR base * altura",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  patio <- NUEVO Rectangulo()",
            "  patio.base <- 5",
            "  ESCRIBIR patio.area()",
            "FIN"
          ],
          acceptedOutputs: ["15"],
          explanation: "La base ya vale 5 cuando se calcula el área. El error típico es usar el valor inicial y responder 12.",
          concept: "accion-devuelve",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-acciones-2-e2",
          prompt: "Un producto tiene precio y descuento. ¿Conviene guardar también el precio final?",
          options: [
            "Sí: así hay más datos disponibles",
            "No: conviene una acción que lo calcule",
            "Sí: una acción no puede hacer cuentas",
            "No: el precio final no se puede saber"
          ],
          correctIndex: 1,
          explanation: "Si cambia el precio, el valor guardado quedaría viejo. El error típico es repetir información que se puede calcular.",
          concept: "accion-devuelve",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-acciones-2-e3",
          prompt: "Completá para que la acción responda si alcanza el dinero:",
          codeTemplate: [
            "CLASE Monedero",
            "  plata <- 60",
            "  ACCION alcanza(precio)",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  bolsillo <- NUEVO Monedero()",
            "  ESCRIBIR bolsillo.alcanza(60)",
            "FIN"
          ],
          blanks: [
            {
              options: ["plata >= precio", "plata > precio", "plata < precio"],
              correctIndex: 0
            }
          ],
          explanation: "Con 60 justos alcanza, así que va >=. El error típico es usar > y responder que no cuando alcanza exacto.",
          concept: "accion-devuelve",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "obj-acciones-3",
      title: "Lo que recibe una acción",
      summary: "Los datos que llegan con el mensaje son distintos de los atributos.",
      cards: [
        {
          title: "De paso o de siempre",
          text: "Un parámetro dura lo que dura la acción. Un atributo se queda en el objeto hasta que alguien lo cambie.",
          visual: "function-parameters",
          teaches: ["parametro-o-atributo"]
        },
        {
          title: "Los dos juntos",
          text: "monto llega y se va; propinas se queda y crece. Después de dos mensajes, el objeto recuerda el total.",
          code: [
            "CLASE Mozo",
            "  propinas <- 0",
            "  ACCION recibir(monto)",
            "    propinas <- propinas + monto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  leo <- NUEVO Mozo()",
            "  leo.recibir(50)",
            "  leo.recibir(20)",
            "  ESCRIBIR leo.propinas",
            "FIN"
          ],
          output: ["70"],
          teaches: ["parametro-o-atributo"]
        },
        {
          title: "Nombres que no se confundan",
          text: "Usá nombres distintos para el parámetro y el atributo. Así, quien lee sabe cuál llegó recién y cuál ya estaba.",
          teaches: ["parametro-o-atributo"]
        }
      ],
      soundscape: "terminal",
      difficulty: 263,
      exercises: [
        {
          kind: "mc",
          id: "obj-acciones-3-e1",
          prompt: "En leo.recibir(50), ¿qué pasa con el 50 cuando termina la acción?",
          options: [
            "Sigue guardado en el parámetro monto",
            "Se pierde y propinas no cambia",
            "Pasa a ser un atributo nuevo del objeto",
            "Queda sumado en propinas, y el parámetro desaparece"
          ],
          correctIndex: 3,
          explanation: "El parámetro solo existe durante la acción. El error típico es creer que se puede leer después desde afuera.",
          concept: "parametro-o-atributo",
          requires: ["mensaje"]
        },
        {
          kind: "mc",
          id: "obj-acciones-3-e2",
          prompt: "Una pileta guarda cuántos litros tiene y recibe cuántos agregar. ¿Cuál es el atributo?",
          options: [
            "Los litros que tiene",
            "Los litros que se agregan",
            "Los dos, porque son litros",
            "Ninguno, porque cambian"
          ],
          correctIndex: 0,
          explanation: "El atributo es lo que el objeto recuerda. El error típico es pensar que un atributo no puede cambiar.",
          concept: "parametro-o-atributo",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-acciones-3-e3",
          prompt: "La acción recibe cuántos escalones subir. Completá:",
          codeTemplate: [
            "CLASE Escalera",
            "  escalon <- 0",
            "  ACCION subir(cuantos)",
            "    escalon <- escalon + ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  torre <- NUEVO Escalera()",
            "  torre.subir(4)",
            "  torre.subir(2)",
            "  ESCRIBIR torre.escalon",
            "FIN"
          ],
          blanks: [
            {
              options: ["escalon", "1", "cuantos"],
              correctIndex: 2
            }
          ],
          explanation: "Se suma lo que llegó: 4 y después 2, total 6. El error típico es sumar siempre 1 e ignorar el dato.",
          concept: "parametro-o-atributo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-acciones-4",
      title: "ESTE",
      summary: "ESTE nombra al objeto que está ejecutando la acción.",
      cards: [
        {
          title: "¿Cómo se nombra a sí mismo?",
          text: "Adentro de una acción, el objeto a veces necesita hablarse a sí mismo. Para eso está ESTE: \"yo, el que recibió el mensaje\".",
          teaches: ["este-objeto"]
        },
        {
          title: "Una acción que usa otra",
          text: "Entre textos, + los une; también une un texto con un número. saludarFuerte aprovecha saludar en vez de copiar su código: ESTE.saludar() es \"que yo mismo salude\".",
          code: [
            "CLASE Vecino",
            "  nombre <- \"Rosa\"",
            "  ACCION saludar()",
            "    RETORNAR \"Hola, soy \" + nombre",
            "  FIN ACCION",
            "  ACCION saludarFuerte()",
            "    RETORNAR ESTE.saludar() + \"!!!\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  rosa <- NUEVO Vecino()",
            "  ESCRIBIR rosa.saludarFuerte()",
            "FIN"
          ],
          output: ["Hola, soy Rosa!!!"],
          teaches: ["este-objeto"]
        },
        {
          title: "Depende de quién recibe",
          text: "La clase se escribe una vez, así que no puede saber qué objeto será. ESTE vale por cada uno cuando le toca.",
          visual: "own-state",
          teaches: ["este-objeto"]
        }
      ],
      soundscape: "machine",
      difficulty: 264,
      exercises: [
        {
          kind: "mc",
          id: "obj-acciones-4-e1",
          prompt: "Si gato1 y gato2 reciben el mismo mensaje, ¿a quién nombra ESTE?",
          options: [
            "Siempre al primero que se creó",
            "A la clase Gato",
            "A cada uno, cuando ejecuta su acción",
            "A los dos al mismo tiempo"
          ],
          correctIndex: 2,
          explanation: "ESTE es el objeto que está ejecutando. El error típico es pensar que nombra a uno fijo.",
          concept: "este-objeto",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-acciones-4-e2",
          prompt: "El doble salto usa dos veces la acción saltar. Completá:",
          codeTemplate: [
            "CLASE Rana",
            "  metros <- 0",
            "  ACCION saltar()",
            "    metros <- metros + 3",
            "  FIN ACCION",
            "  ACCION saltarDoble()",
            "    ___.saltar()",
            "    ESTE.saltar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  verde <- NUEVO Rana()",
            "  verde.saltarDoble()",
            "  ESCRIBIR verde.metros",
            "FIN"
          ],
          blanks: [
            {
              options: ["Rana", "ESTE", "verde"],
              correctIndex: 1
            }
          ],
          explanation: "La clase no conoce a verde: usa ESTE para hablarse a sí misma. El error típico es escribir el nombre de un objeto adentro de la clase.",
          concept: "este-objeto",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "predict_output",
          id: "obj-acciones-4-e3",
          prompt: "Una acción llama a otra. ¿Qué muestra?",
          code: [
            "CLASE Horno",
            "  grados <- 100",
            "  ACCION subir()",
            "    grados <- grados + 20",
            "  FIN ACCION",
            "  ACCION precalentar()",
            "    ESTE.subir()",
            "    ESTE.subir()",
            "    RETORNAR grados",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  pizza <- NUEVO Horno()",
            "  ESCRIBIR pizza.precalentar()",
            "FIN"
          ],
          acceptedOutputs: ["140"],
          explanation: "Sube dos veces 20 y devuelve 140. El error típico es contar una sola subida.",
          concept: "este-objeto",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-acciones-5",
      title: "Preguntar o cambiar",
      summary: "Una acción que pregunta no debería cambiar nada.",
      cards: [
        {
          title: "Dos clases de acciones",
          text: "Algunas acciones responden una pregunta. Otras cambian el objeto y, a veces, avisan cómo les fue. Lo peligroso es una pregunta que cambia algo sin decirlo.",
          visual: "method-call",
          teaches: ["preguntar-o-cambiar"]
        },
        {
          title: "Una pregunta tramposa",
          text: "verTurno parece una pregunta, pero avanza el turno. Mirás dos veces y ves dos cosas distintas.",
          code: [
            "CLASE Fila",
            "  turno <- 0",
            "  ACCION verTurno()",
            "    turno <- turno + 1",
            "    RETORNAR turno",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  banco <- NUEVO Fila()",
            "  ESCRIBIR banco.verTurno()",
            "  ESCRIBIR banco.verTurno()",
            "FIN"
          ],
          output: ["1", "2"],
          teaches: ["preguntar-o-cambiar"]
        },
        {
          title: "Separadas se entienden",
          text: "Mejor dos acciones: una que avance y otra que solo diga cuál es el turno. El nombre de cada una cuenta lo que hace.",
          teaches: ["preguntar-o-cambiar"]
        },
        {
          title: "Casi como una función pura",
          text: "Una acción que solo responde no cambia nada: podés llamarla cuantas veces quieras. No llega a ser función pura: su respuesta depende de cómo esté el objeto.",
          teaches: ["preguntar-o-cambiar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 265,
      exercises: [
        {
          kind: "mc",
          id: "obj-acciones-5-e1",
          prompt: "¿Cuál de estas acciones debería solo responder?",
          options: ["vaciar()", "agregar(cosa)", "cerrar()", "estaVacia()"],
          correctIndex: 3,
          explanation: "Su nombre es una pregunta y no debería cambiar nada. El error típico es esconder un cambio adentro de una pregunta.",
          concept: "preguntar-o-cambiar",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-acciones-5-e2",
          prompt: "saldoActual() descuenta una comisión cada vez que se la llama. ¿Qué problema trae?",
          options: [
            "Que el saldo se muestra sin decimales",
            "Que mirar el saldo lo modifica",
            "Que no se puede llamar dos veces",
            "Que el saldo deja de ser un atributo"
          ],
          correctIndex: 1,
          explanation: "Quien la usa cree que solo está mirando. El error típico es confiar en el nombre sin saber que hay un efecto escondido.",
          concept: "preguntar-o-cambiar",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-acciones-5-e3",
          prompt: "Acá están separadas. ¿Qué muestra?",
          code: [
            "CLASE Turnero",
            "  numero <- 7",
            "  ACCION avanzar()",
            "    numero <- numero + 1",
            "  FIN ACCION",
            "  ACCION actual()",
            "    RETORNAR numero",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  panaderia <- NUEVO Turnero()",
            "  viejo <- panaderia.actual()",
            "  viejo <- panaderia.actual()",
            "  panaderia.avanzar()",
            "  ESCRIBIR panaderia.actual()",
            "FIN"
          ],
          acceptedOutputs: ["8"],
          explanation: "Preguntar no cambia nada; solo avanzar sube de 7 a 8. El error típico es sumar uno por cada vez que se preguntó.",
          concept: "preguntar-o-cambiar",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "obj-acciones-5-e4",
          prompt: "Escribí la clase Termo: litros empieza en 1. La acción cargar(cuanto) suma litros y la acción cuanto() los devuelve.",
          starter: [
            "INICIO",
            "  t <- NUEVO Termo()",
            "  LEER agua",
            "  t.cargar(agua)",
            "  ESCRIBIR t.cuanto()",
            "FIN"
          ],
          mustUse: ["CLASE", "RETORNAR"],
          tests: [
            { inputs: ["2"], output: ["3"] },
            { inputs: ["0"], output: ["1"] }
          ],
          solution: [
            "CLASE Termo",
            "  litros <- 1",
            "  ACCION cargar(cuanto)",
            "    litros <- litros + cuanto",
            "  FIN ACCION",
            "  ACCION cuanto()",
            "    RETORNAR litros",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  t <- NUEVO Termo()",
            "  LEER agua",
            "  t.cargar(agua)",
            "  ESCRIBIR t.cuanto()",
            "FIN"
          ],
          explanation: "Una acción cambia el dato y la otra solo lo cuenta. El error típico es usar ESCRIBIR en cuanto(), que muestra pero no devuelve.",
          concept: "accion-devuelve",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "expresiones-aritmeticas", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
