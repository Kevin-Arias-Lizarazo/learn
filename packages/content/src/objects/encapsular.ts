import type { Topic } from "@learn/shared";

/** Encapsulamiento */
export const encapsular: Topic = {
  id: "obj-encapsular",
  title: "Encapsulamiento",
  description: "Proteger los datos y mostrar solo lo necesario.",
  lessons: [
    {
      id: "obj-encapsular-1",
      title: "Datos privados",
      summary: "Un dato privado solo se usa desde adentro del objeto.",
      cards: [
        {
          title: "Cualquiera puede tocar",
          text: "Hasta ahora, cualquier parte del programa podía escribir cuenta.saldo <- -50. Nadie revisaba nada.",
          teaches: ["dato-privado"]
        },
        {
          title: "Ponerle una pared",
          text: "Con PRIVADO, el dato solo se puede usar desde las acciones del objeto. De afuera, ni leerlo ni cambiarlo.",
          visual: "capsule-guard",
          teaches: ["dato-privado"]
        },
        {
          title: "Entrar por la puerta",
          text: "El programa no toca el saldo: pide retirar. La acción decide si corresponde y después responde cuánto queda.",
          code: [
            "CLASE Cuenta",
            "  PRIVADO saldo <- 100",
            "  ACCION retirar(monto)",
            "    SI monto <= saldo ENTONCES",
            "      saldo <- saldo - monto",
            "    FIN SI",
            "    RETORNAR saldo",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  cuenta <- NUEVO Cuenta()",
            "  ESCRIBIR cuenta.retirar(30)",
            "FIN"
          ],
          output: ["70"],
          teaches: ["dato-privado"]
        },
        {
          title: "Se llama encapsular",
          text: "Juntar los datos con sus acciones y esconder los detalles es encapsular. Es una de las ideas centrales de los objetos.",
          visual: "capsule-guard",
          teaches: ["dato-privado"]
        }
      ],
      soundscape: "memory",
      difficulty: 271,
      exercises: [
        {
          kind: "mc",
          id: "obj-encapsular-1-e1",
          prompt: "saldo es PRIVADO y el programa escribe cuenta.saldo <- 1000. ¿Qué pasa?",
          options: [
            "El saldo pasa a valer 1000",
            "Se guarda 1000 en una copia",
            "El programa pide permiso y sigue",
            "Da error: de afuera no se puede tocar"
          ],
          correctIndex: 3,
          explanation: "Un dato privado solo se cambia desde las acciones del objeto. El error típico es creer que PRIVADO es solo un aviso.",
          concept: "dato-privado",
          requires: ["mensaje", "asignacion"]
        },
        {
          kind: "mc",
          id: "obj-encapsular-1-e2",
          prompt: "En un cajero, ¿qué sería lo privado?",
          options: [
            "El botón para extraer",
            "El dinero guardado y cómo se cuenta",
            "La pantalla con las opciones",
            "La ranura donde salen los billetes"
          ],
          correctIndex: 1,
          explanation: "Lo usás por los botones, sin meter la mano adentro. El error típico es pensar que lo privado es lo que no existe.",
          concept: "dato-privado",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-encapsular-1-e3",
          prompt: "El segundo pedido no alcanza. ¿Qué muestra?",
          code: [
            "CLASE Alcancia",
            "  PRIVADO monedas <- 10",
            "  ACCION sacar(cuantas)",
            "    SI cuantas <= monedas ENTONCES",
            "      monedas <- monedas - cuantas",
            "    FIN SI",
            "  FIN ACCION",
            "  ACCION contar()",
            "    RETORNAR monedas",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  chancho <- NUEVO Alcancia()",
            "  chancho.sacar(7)",
            "  chancho.sacar(5)",
            "  ESCRIBIR chancho.contar()",
            "FIN"
          ],
          acceptedOutputs: ["3"],
          explanation: "Se sacan 7 y quedan 3; pedir 5 no se puede. El error típico es restar igual y responder -2.",
          concept: "dato-privado",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-encapsular-2",
      title: "Una puerta para cada cosa",
      summary: "Las acciones públicas deciden qué se puede ver y qué se puede cambiar.",
      cards: [
        {
          title: "Mirar sin tocar",
          text: "Si querés que se pueda ver un dato privado, escribí una acción que lo devuelva. Que se vea no quiere decir que se pueda cambiar.",
          visual: "capsule-guard",
          teaches: ["puerta-publica"]
        },
        {
          title: "Solo lo que hace falta",
          text: "La clave se puede probar, pero no leer. La acción responde si coincide y nunca muestra el dato.",
          code: [
            "CLASE Caja",
            "  PRIVADO clave <- \"1810\"",
            "  ACCION probar(intento)",
            "    RETORNAR intento == clave",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  fuerte <- NUEVO Caja()",
            "  ESCRIBIR fuerte.probar(\"1234\")",
            "  ESCRIBIR fuerte.probar(\"1810\")",
            "FIN"
          ],
          output: ["falso", "verdadero"],
          teaches: ["puerta-publica"]
        },
        {
          title: "Público y privado",
          text: "Lo que se puede usar desde afuera se llama público. Es una promesa: otros van a contar con eso, así que conviene que sea poco.",
          teaches: ["puerta-publica"]
        }
      ],
      soundscape: "network",
      difficulty: 272,
      exercises: [
        {
          kind: "mc",
          id: "obj-encapsular-2-e1",
          prompt: "Una clase Usuario guarda una contraseña. ¿Qué acción conviene ofrecer?",
          options: [
            "verContrasena(), que la devuelve",
            "contrasena, como dato público",
            "coincide(texto), que responde sí o no",
            "copiarContrasena(otro), que la pasa a otro"
          ],
          correctIndex: 2,
          explanation: "Alcanza con saber si coincide. El error típico es abrir una puerta que muestra más de lo necesario.",
          concept: "puerta-publica",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-encapsular-2-e2",
          prompt: "Completá para que se pueda ver la temperatura sin poder cambiarla:",
          codeTemplate: [
            "CLASE Sensor",
            "  PRIVADO temperatura <- 21",
            "  ACCION leer()",
            "    ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  taller <- NUEVO Sensor()",
            "  ESCRIBIR \"Hace \", taller.leer()",
            "FIN"
          ],
          blanks: [
            {
              options: ["temperatura <- 0", "RETORNAR leer", "RETORNAR temperatura"],
              correctIndex: 2
            }
          ],
          explanation: "La acción devuelve el valor y no ofrece cambiarlo. El error típico es modificar algo adentro de una acción que solo mira.",
          concept: "puerta-publica",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "obj-encapsular-2-e3",
          prompt: "¿Por qué conviene que lo público sea poco?",
          options: [
            "Porque otros dependen de eso y cuesta cambiarlo",
            "Porque el programa acepta pocas acciones",
            "Porque lo privado se ejecuta más rápido",
            "Porque las acciones públicas gastan memoria"
          ],
          correctIndex: 0,
          explanation: "Cada cosa pública es una promesa que hay que mantener. El error típico es hacer todo público por comodidad.",
          concept: "puerta-publica",
          requires: []
        }
      ]
    },
    {
      id: "obj-encapsular-3",
      title: "Reglas que se cumplen siempre",
      summary: "Si los cambios pasan por el objeto, sus reglas no se rompen.",
      cards: [
        {
          title: "Algo que nunca puede fallar",
          text: "\"El saldo no es negativo.\" \"La fila no tiene más de diez personas.\" Son reglas que el objeto tiene que cumplir en todo momento.",
          visual: "capsule-guard",
          teaches: ["regla-interna"]
        },
        {
          title: "El objeto las defiende",
          text: "Hay tres lugares. Aunque se intente cuatro veces, la regla se cumple porque el único camino es subir().",
          code: [
            "CLASE Bote",
            "  PRIVADO personas <- 0",
            "  ACCION subir()",
            "    SI personas < 3 ENTONCES",
            "      personas <- personas + 1",
            "      RETORNAR \"Subió\"",
            "    FIN SI",
            "    RETORNAR \"Lleno\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  rio <- NUEVO Bote()",
            "  PARA vuelta <- 1 HASTA 4 HACER",
            "    ESCRIBIR rio.subir()",
            "  FIN PARA",
            "FIN"
          ],
          output: ["Subió", "Subió", "Subió", "Lleno"],
          teaches: ["regla-interna"]
        },
        {
          title: "Un solo lugar para buscar",
          text: "Si alguna vez hay cuatro personas en el bote, el error está en la clase Bote. No hace falta revisar todo el programa.",
          teaches: ["regla-interna"]
        }
      ],
      soundscape: "machine",
      difficulty: 273,
      exercises: [
        {
          kind: "mc",
          id: "obj-encapsular-3-e1",
          prompt: "Una clase Reloj guarda minutos. ¿Qué regla debería cumplir siempre?",
          options: [
            "Que los minutos sean un número par",
            "Que los minutos estén entre 0 y 59",
            "Que los minutos no cambien nunca",
            "Que los minutos sean públicos"
          ],
          correctIndex: 1,
          explanation: "Fuera de ese rango la hora no existe. El error típico es confundir una regla con impedir todo cambio.",
          concept: "regla-interna",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-encapsular-3-e2",
          prompt: "El reloj da la vuelta al llegar a 60. ¿Qué muestra?",
          code: [
            "CLASE Reloj",
            "  PRIVADO minutos <- 55",
            "  ACCION pasar(cuantos)",
            "    minutos <- (minutos + cuantos) MOD 60",
            "  FIN ACCION",
            "  ACCION ver()",
            "    RETORNAR minutos",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  cocina <- NUEVO Reloj()",
            "  cocina.pasar(10)",
            "  ESCRIBIR cocina.ver()",
            "FIN"
          ],
          acceptedOutputs: ["5"],
          explanation: "55 más 10 es 65, y el resto de dividir por 60 es 5. El error típico es responder 65, que rompe la regla.",
          concept: "regla-interna",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "operador-mod",
            "retornar",
            "parentesis-precedencia",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-encapsular-3-e3",
          prompt: "El brillo nunca pasa de 100. Completá la regla:",
          codeTemplate: [
            "CLASE Pantalla",
            "  PRIVADO brillo <- 90",
            "  ACCION subir(cuanto)",
            "    brillo <- brillo + cuanto",
            "    SI ___ ENTONCES",
            "      brillo <- 100",
            "    FIN SI",
            "    RETORNAR brillo",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  notebook <- NUEVO Pantalla()",
            "  ESCRIBIR notebook.subir(5), \" \", notebook.subir(30)",
            "FIN"
          ],
          blanks: [
            {
              options: ["brillo < 100", "brillo > 100", "cuanto > 100"],
              correctIndex: 1
            }
          ],
          explanation: "Solo se corrige si se pasó: 95 y después 100. El error típico es invertir la comparación y saltar a 100 siempre.",
          concept: "regla-interna",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "retornar",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-encapsular-4",
      title: "Cambiar por dentro",
      summary: "Si los detalles son privados, se pueden cambiar sin romper al resto.",
      cards: [
        {
          title: "Lo de adentro es tuyo",
          text: "Si nadie de afuera usa un dato privado, podés cambiar cómo lo guardás. Lo importante es que las acciones sigan respondiendo lo mismo.",
          teaches: ["cambiar-por-dentro"]
        },
        {
          title: "Primera versión",
          text: "Esta distancia se guarda en metros y responde en kilómetros.",
          code: [
            "CLASE Viaje",
            "  PRIVADO metros <- 0",
            "  ACCION andar(km)",
            "    metros <- metros + km * 1000",
            "  FIN ACCION",
            "  ACCION kilometros()",
            "    RETORNAR metros / 1000",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ruta <- NUEVO Viaje()",
            "  ruta.andar(12)",
            "  ESCRIBIR ruta.kilometros()",
            "FIN"
          ],
          output: ["12"],
          teaches: ["cambiar-por-dentro"]
        },
        {
          title: "Segunda versión",
          text: "Ahora guarda kilómetros directamente. El programa de abajo es idéntico y muestra lo mismo: no se enteró del cambio.",
          code: [
            "CLASE Viaje",
            "  PRIVADO total <- 0",
            "  ACCION andar(km)",
            "    total <- total + km",
            "  FIN ACCION",
            "  ACCION kilometros()",
            "    RETORNAR total",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ruta <- NUEVO Viaje()",
            "  ruta.andar(12)",
            "  ESCRIBIR ruta.kilometros()",
            "FIN"
          ],
          output: ["12"],
          teaches: ["cambiar-por-dentro"]
        },
        {
          title: "Como el enchufe",
          text: "Vos usás el enchufe sin saber si la luz viene del viento o de un río. Mientras el enchufe no cambie, lo de atrás puede cambiar.",
          visual: "black-box",
          teaches: ["cambiar-por-dentro"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 274,
      exercises: [
        {
          kind: "mc",
          id: "obj-encapsular-4-e1",
          prompt: "Cambiaste cómo se guarda un dato privado. ¿Qué parte del programa tenés que revisar?",
          options: [
            "Todas las partes que usan el objeto",
            "Las clases que se le parecen",
            "El programa principal completo",
            "Solo la clase que lo guarda"
          ],
          correctIndex: 3,
          explanation: "Nadie más podía usar ese dato. El error típico es temerle al cambio como si el dato fuera público.",
          concept: "cambiar-por-dentro",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-encapsular-4-e2",
          prompt: "Si metros fuera público y diez partes lo usaran, ¿qué pasaría al cambiarlo por kilómetros?",
          options: [
            "Habría que corregir las diez",
            "Se actualizarían solas",
            "Solo fallaría la primera",
            "No cambiaría nada, es la misma distancia"
          ],
          correctIndex: 0,
          explanation: "Todas contaban con ese dato en metros. El error típico es pensar que el cambio de unidad es un detalle.",
          concept: "cambiar-por-dentro",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-encapsular-4-e3",
          prompt: "Esta clase guarda segundos por dentro. ¿Qué responde?",
          code: [
            "CLASE Cocion",
            "  PRIVADO segundos <- 0",
            "  ACCION agregarMinutos(cuantos)",
            "    segundos <- segundos + cuantos * 60",
            "  FIN ACCION",
            "  ACCION minutos()",
            "    RETORNAR segundos / 60",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  huevo <- NUEVO Cocion()",
            "  huevo.agregarMinutos(3)",
            "  huevo.agregarMinutos(4)",
            "  ESCRIBIR huevo.minutos()",
            "FIN"
          ],
          acceptedOutputs: ["7"],
          explanation: "Por dentro hay 420 segundos, pero responde en minutos: 7. El error típico es responder con el dato interno.",
          concept: "cambiar-por-dentro",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
            "mensaje",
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
      id: "obj-encapsular-5",
      title: "No todo necesita puerta",
      summary: "Ofrecer una acción para cambiar cada dato es casi lo mismo que no proteger nada.",
      cards: [
        {
          title: "La puerta que no protege",
          text: "cambiarSaldo(x) guarda cualquier cosa. El dato es privado, pero la puerta deja pasar todo: no ganaste nada.",
          teaches: ["puertas-de-mas"]
        },
        {
          title: "Acciones con intención",
          text: "En vez de \"cambiar el saldo\", ofrecé lo que pasa de verdad: depositar, retirar. Cada una puede tener su regla.",
          visual: "capsule-guard",
          teaches: ["puertas-de-mas"]
        },
        {
          title: "Se lee mejor también",
          text: "El programa cuenta una historia: se jugó y se ganó. No hace falta saber qué números cambiaron adentro.",
          code: [
            "CLASE Campania",
            "  PRIVADO jugados <- 0",
            "  PRIVADO puntos <- 0",
            "  ACCION ganar()",
            "    jugados <- jugados + 1",
            "    puntos <- puntos + 3",
            "  FIN ACCION",
            "  ACCION empatar()",
            "    jugados <- jugados + 1",
            "    puntos <- puntos + 1",
            "  FIN ACCION",
            "  ACCION resumen()",
            "    RETORNAR puntos + \" puntos en \" + jugados",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  club <- NUEVO Campania()",
            "  club.ganar()",
            "  club.empatar()",
            "  club.ganar()",
            "  ESCRIBIR club.resumen()",
            "FIN"
          ],
          output: ["7 puntos en 3"],
          teaches: ["puertas-de-mas"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 275,
      exercises: [
        {
          kind: "mc",
          id: "obj-encapsular-5-e1",
          prompt: "Para una clase Pedido, ¿qué acción es mejor?",
          options: [
            "cambiarEstado(texto)",
            "ponerEstado(numero)",
            "entregar()",
            "estado, como dato público"
          ],
          correctIndex: 2,
          explanation: "Dice qué pasa y no deja poner cualquier estado. El error típico es ofrecer una puerta que acepta todo.",
          concept: "puertas-de-mas",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-encapsular-5-e2",
          prompt: "Una clase tiene diez datos privados y veinte acciones: una para leer y otra para cambiar cada uno. ¿Qué pensás?",
          options: [
            "Que está perfectamente protegida",
            "Que le faltan más acciones para cambiar",
            "Que los datos deberían ser más de diez",
            "Que los datos quedaron casi tan expuestos como antes"
          ],
          correctIndex: 3,
          explanation: "Con puertas para todo, no hay reglas que se cumplan. El error típico es creer que con PRIVADO alcanza.",
          concept: "puertas-de-mas",
          requires: ["dato-privado"]
        },
        {
          kind: "predict_output",
          id: "obj-encapsular-5-e3",
          prompt: "¿Qué muestra este ahorro?",
          code: [
            "CLASE Ahorro",
            "  PRIVADO meses <- 0",
            "  PRIVADO total <- 0",
            "  ACCION guardarMes(monto)",
            "    meses <- meses + 1",
            "    total <- total + monto",
            "  FIN ACCION",
            "  ACCION promedio()",
            "    RETORNAR total / meses",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  viaje <- NUEVO Ahorro()",
            "  viaje.guardarMes(100)",
            "  viaje.guardarMes(300)",
            "  ESCRIBIR viaje.promedio()",
            "FIN"
          ],
          acceptedOutputs: ["200"],
          explanation: "Son 400 en dos meses: 200 por mes. El error típico es responder con el último mes.",
          concept: "puertas-de-mas",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "dato-privado",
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
          id: "obj-encapsular-5-e4",
          prompt: "Escribí la clase Tarjeta con un saldo privado que empieza en 0. cargar(m) solo suma si m es mayor que 0, y ver() devuelve el saldo.",
          starter: [
            "INICIO",
            "  t <- NUEVO Tarjeta()",
            "  LEER monto",
            "  t.cargar(50)",
            "  t.cargar(monto)",
            "  ESCRIBIR t.ver()",
            "FIN"
          ],
          mustUse: ["CLASE", "PRIVADO"],
          tests: [
            { inputs: ["20"], output: ["70"] },
            { inputs: ["-30"], output: ["50"] },
            { inputs: ["0"], output: ["50"] }
          ],
          solution: [
            "CLASE Tarjeta",
            "  PRIVADO saldo <- 0",
            "  ACCION cargar(m)",
            "    SI m > 0 ENTONCES",
            "      saldo <- saldo + m",
            "    FIN SI",
            "  FIN ACCION",
            "  ACCION ver()",
            "    RETORNAR saldo",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  t <- NUEVO Tarjeta()",
            "  LEER monto",
            "  t.cargar(50)",
            "  t.cargar(monto)",
            "  ESCRIBIR t.ver()",
            "FIN"
          ],
          explanation: "La regla está adentro, así que nadie puede saltarla. El error típico es revisar el monto afuera y olvidarlo en otro lugar.",
          concept: "regla-interna",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "retornar", "comparaciones", "expresiones-aritmeticas", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
