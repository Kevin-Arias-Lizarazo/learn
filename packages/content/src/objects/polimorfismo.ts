import type { Topic } from "@learn/shared";

/** Polimorfismo */
export const polimorfismo: Topic = {
  id: "obj-polimorfismo",
  title: "Polimorfismo",
  description: "Un mismo mensaje, muchas respuestas.",
  lessons: [
    {
      id: "obj-polimorfismo-1",
      title: "El mismo mensaje",
      summary: "Objetos distintos pueden responder al mismo mensaje cada uno a su manera.",
      cards: [
        {
          title: "¡Sonar!",
          text: "Le pedís \"sonar\" al timbre, a la alarma y al celular. Los tres entienden, y cada uno suena distinto. Eso es polimorfismo.",
          visual: "same-message",
          teaches: ["polimorfismo"]
        },
        {
          title: "Muchas formas",
          text: "La palabra quiere decir \"muchas formas\". El mensaje es uno; la forma de cumplirlo depende de quién lo recibe.",
          code: [
            "CLASE Timbre",
            "  ACCION sonar()",
            "    RETORNAR \"ding\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Celular",
            "  ACCION sonar()",
            "    RETORNAR \"trin\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  aparatos <- [NUEVO Timbre(), NUEVO Celular()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR aparatos[i].sonar()",
            "  FIN PARA",
            "FIN"
          ],
          output: ["ding", "trin"],
          teaches: ["polimorfismo"]
        },
        {
          title: "No hace falta preguntar",
          text: "El bucle no pregunta qué aparato es. Manda el mensaje y confía en que cada uno sabe qué hacer.",
          visual: "same-message",
          teaches: ["polimorfismo"]
        }
      ],
      soundscape: "network",
      difficulty: 286,
      exercises: [
        {
          kind: "mc",
          id: "obj-polimorfismo-1-e1",
          prompt: "Decís \"a comer\" en una casa: el bebé va a la mamadera y el perro a su plato. ¿Qué idea muestra?",
          options: [
            "Dos mensajes distintos para cada uno",
            "Un solo objeto que hace todo",
            "Una clase que hereda de otra",
            "Un mismo mensaje con respuestas distintas"
          ],
          correctIndex: 3,
          explanation: "El pedido es igual y cada uno lo cumple a su manera. El error típico es pensar que hizo falta un pedido para cada uno.",
          concept: "polimorfismo",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-polimorfismo-1-e2",
          prompt: "¿Qué muestra el programa al sumar las respuestas?",
          code: [
            "CLASE Cuadrado",
            "  ACCION area()",
            "    RETORNAR 3 * 3",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Tira",
            "  ACCION area()",
            "    RETORNAR 10 * 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  figuras <- [NUEVO Cuadrado(), NUEVO Tira()]",
            "  ESCRIBIR figuras[1].area() + figuras[2].area()",
            "FIN"
          ],
          acceptedOutputs: ["19"],
          explanation: "Cada figura calcula su área a su modo: 9 y 10. El error típico es usar la misma cuenta para las dos.",
          concept: "polimorfismo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-polimorfismo-1-e3",
          prompt: "¿Qué necesita un objeto para entrar en la lista de aparatos?",
          options: [
            "Ser de la clase Timbre",
            "Saber responder a sonar()",
            "Tener el atributo \"ding\"",
            "Haber sido creado primero"
          ],
          correctIndex: 1,
          explanation: "Al bucle solo le importa que entienda el mensaje. El error típico es creer que todos tienen que ser de la misma clase.",
          concept: "polimorfismo",
          requires: []
        }
      ]
    },
    {
      id: "obj-polimorfismo-2",
      title: "Una familia que responde",
      summary: "La herencia permite dar una respuesta común y cambiarla donde haga falta.",
      cards: [
        {
          title: "Una respuesta por defecto",
          text: "La madre puede dar una respuesta que sirva para casi todas. Las hijas que necesitan otra, la reemplazan.",
          visual: "override-action",
          teaches: ["polimorfismo-herencia"]
        },
        {
          title: "Descuentos",
          text: "Cliente no tiene descuento. Socio reemplaza la acción. El programa trata a los dos igual.",
          code: [
            "CLASE Cliente",
            "  ACCION pagar(monto)",
            "    RETORNAR monto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Socio HEREDA Cliente",
            "  ACCION pagar(monto)",
            "    RETORNAR monto * 80 / 100",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  fila <- [NUEVO Cliente(), NUEVO Socio()]",
            "  PARA i <- 1 HASTA LONGITUD(fila) HACER",
            "    ESCRIBIR fila[i].pagar(500)",
            "  FIN PARA",
            "FIN"
          ],
          output: ["500", "400"],
          teaches: ["polimorfismo-herencia"]
        },
        {
          title: "La madre también lo usa",
          text: "Si la madre llama a ESTE.pagar(), se ejecuta la versión de la hija. ESTE es el objeto real, no la clase donde está escrita la línea.",
          teaches: ["polimorfismo-herencia"]
        }
      ],
      soundscape: "network",
      difficulty: 287,
      exercises: [
        {
          kind: "predict_output",
          id: "obj-polimorfismo-2-e1",
          prompt: "La acción de la madre usa ESTE. ¿Qué muestra?",
          code: [
            "CLASE Mascota",
            "  ACCION ruido()",
            "    RETORNAR \"...\"",
            "  FIN ACCION",
            "  ACCION presentarse()",
            "    RETORNAR \"Hago \" + ESTE.ruido()",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Loro HEREDA Mascota",
            "  ACCION ruido()",
            "    RETORNAR \"hola hola\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Loro().presentarse()",
            "FIN"
          ],
          acceptedOutputs: ["Hago hola hola"],
          explanation: "ESTE es el loro, así que responde con su ruido. El error típico es usar el de Mascota porque la línea está escrita ahí.",
          concept: "polimorfismo-herencia",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "retornar"
          ]
        },
        {
          kind: "mc",
          id: "obj-polimorfismo-2-e2",
          prompt: "De diez tipos de cliente, ocho pagan el precio normal. ¿Dónde va esa respuesta?",
          options: [
            "Copiada en las diez clases",
            "En las ocho clases que la usan",
            "En la madre, y la reemplazan las otras dos",
            "En el programa principal"
          ],
          correctIndex: 2,
          explanation: "Lo común se escribe una vez y se cambia donde hace falta. El error típico es copiarla en cada clase.",
          concept: "polimorfismo-herencia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-polimorfismo-2-e3",
          prompt: "El reloj digital reemplaza la acción de la madre. Completá para que muestre 14:30:",
          codeTemplate: [
            "CLASE Reloj",
            "  ACCION hora()",
            "    RETORNAR \"dos y media\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE RelojDigital HEREDA Reloj",
            "  ACCION hora()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  relojes <- [NUEVO RelojDigital()]",
            "  ESCRIBIR relojes[1].hora()",
            "FIN"
          ],
          blanks: [
            {
              options: ["ESTE.hora()", "\"dos y media\"", "\"14:30\""],
              correctIndex: 2
            }
          ],
          explanation: "La hija da su propia forma de decir la hora. El error típico es escribir ESTE.hora(), que se llama a sí misma sin parar.",
          concept: "polimorfismo-herencia",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar",
            "listas",
            "posicion-lista"
          ]
        }
      ]
    },
    {
      id: "obj-polimorfismo-3",
      title: "Adiós a los SI repetidos",
      summary: "El polimorfismo reemplaza las decisiones sobre el tipo de cada cosa.",
      cards: [
        {
          title: "Preguntar de qué tipo es",
          text: "Si por cada figura escribís SI es círculo, SI es cuadrado, SI es triángulo, esa cadena se va a repetir en todo el programa.",
          visual: "same-message",
          teaches: ["sin-preguntar-tipo"]
        },
        {
          title: "La versión con preguntas",
          text: "Funciona, pero el programa tiene que conocer todos los tipos. Y este es solo uno de los lugares donde se pregunta.",
          code: [
            "FUNCION sueldo(tipo, horas)",
            "  SI tipo == \"jefa\" ENTONCES",
            "    RETORNAR horas * 200",
            "  FIN SI",
            "  RETORNAR horas * 120",
            "FIN FUNCION",
            "INICIO",
            "  ESCRIBIR sueldo(\"jefa\", 10)",
            "  ESCRIBIR sueldo(\"cajero\", 10)",
            "FIN"
          ],
          output: ["2000", "1200"],
          teaches: ["sin-preguntar-tipo"]
        },
        {
          title: "La versión con objetos",
          text: "Cada clase sabe cuánto cobra. El programa manda el mensaje y se terminaron las preguntas.",
          code: [
            "CLASE Jefa",
            "  ACCION sueldo(horas)",
            "    RETORNAR horas * 200",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cajero",
            "  ACCION sueldo(horas)",
            "    RETORNAR horas * 120",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  personal <- [NUEVO Jefa(), NUEVO Cajero()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR personal[i].sueldo(10)",
            "  FIN PARA",
            "FIN"
          ],
          output: ["2000", "1200"],
          teaches: ["sin-preguntar-tipo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 288,
      exercises: [
        {
          kind: "mc",
          id: "obj-polimorfismo-3-e1",
          prompt: "¿Qué señal te dice que conviene polimorfismo?",
          options: [
            "La misma cadena de SI por tipo en varios lugares",
            "Un solo SI que compara dos números",
            "Un bucle que recorre una lista de números",
            "Una función que no recibe datos"
          ],
          correctIndex: 0,
          explanation: "Preguntar de qué tipo es algo una y otra vez es la pista. El error típico es querer eliminar todos los SI, aun los que no son por tipo.",
          concept: "sin-preguntar-tipo",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "obj-polimorfismo-3-e2",
          prompt: "¿Está mal usar SI en un programa con objetos?",
          options: [
            "Sí: los objetos reemplazan toda decisión",
            "No: sirve para decidir por valores, como un saldo",
            "Sí: un SI rompe el encapsulamiento",
            "No, pero solo en el programa principal"
          ],
          correctIndex: 1,
          explanation: "Lo que se evita es preguntar el tipo a cada rato. El error típico es convertir una buena idea en una prohibición.",
          concept: "sin-preguntar-tipo",
          requires: ["condicion-si"]
        },
        {
          kind: "predict_output",
          id: "obj-polimorfismo-3-e3",
          prompt: "Nadie pregunta de qué tipo es. ¿Qué total muestra?",
          code: [
            "CLASE Nafta",
            "  ACCION costo(km)",
            "    RETORNAR km * 8",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Electrico",
            "  ACCION costo(km)",
            "    RETORNAR km * 2",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  flota <- [NUEVO Nafta(), NUEVO Electrico(), NUEVO Electrico()]",
            "  gasto <- 0",
            "  PARA i <- 1 HASTA 3 HACER",
            "    gasto <- gasto + flota[i].costo(10)",
            "  FIN PARA",
            "  ESCRIBIR gasto",
            "FIN"
          ],
          acceptedOutputs: ["120"],
          explanation: "Son 80, 20 y 20. El error típico es calcular los tres con el costo del primero.",
          concept: "sin-preguntar-tipo",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "obj-polimorfismo-4",
      title: "Agregar sin tocar",
      summary: "Un tipo nuevo entra sin cambiar el código que ya funcionaba.",
      cards: [
        {
          title: "Uno más en la fila",
          text: "Mañana aparece un reloj que también sabe sonar. El bucle que manda el mensaje no cambia ni una letra.",
          visual: "same-message",
          teaches: ["agregar-sin-tocar"]
        },
        {
          title: "El bucle es siempre el mismo",
          text: "Mail ya estaba. Se agregó Paloma, y la función enviarTodo quedó como estaba.",
          code: [
            "CLASE Mail",
            "  ACCION enviar()",
            "    RETORNAR \"enter\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Paloma",
            "  ACCION enviar()",
            "    RETORNAR \"vuela\"",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION enviarTodo(mensajeros)",
            "  PARA i <- 1 HASTA LONGITUD(mensajeros) HACER",
            "    ESCRIBIR mensajeros[i].enviar()",
            "  FIN PARA",
            "  RETORNAR LONGITUD(mensajeros)",
            "FIN FUNCION",
            "INICIO",
            "  cantidad <- enviarTodo([NUEVO Mail(), NUEVO Paloma()])",
            "FIN"
          ],
          output: ["enter", "vuela"],
          teaches: ["agregar-sin-tocar"]
        },
        {
          title: "Menos miedo a cambiar",
          text: "Lo que ya andaba no se toca, así que es más difícil romperlo. Hay que probar sobre todo la clase nueva.",
          teaches: ["agregar-sin-tocar"]
        }
      ],
      soundscape: "machine",
      difficulty: 289,
      exercises: [
        {
          kind: "mc",
          id: "obj-polimorfismo-4-e1",
          prompt: "Agregás una forma de pago nueva y tuviste que tocar ocho funciones. ¿Qué sugiere eso?",
          options: [
            "Que falta una novena función",
            "Que los pagos no pueden ser objetos",
            "Que cada función debería tener más SI",
            "Que las funciones preguntan por el tipo de pago"
          ],
          correctIndex: 3,
          explanation: "Con un mensaje común, alcanzaría con agregar una clase. El error típico es aceptarlo como algo inevitable.",
          concept: "agregar-sin-tocar",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "obj-polimorfismo-4-e2",
          prompt: "Con polimorfismo, ¿qué hay que probar al agregar un tipo nuevo?",
          options: [
            "Sobre todo la clase nueva",
            "Todo el programa desde cero",
            "Solo el programa principal",
            "Nada, porque lo demás ya andaba"
          ],
          correctIndex: 0,
          explanation: "El código viejo no cambió, pero la clase nueva puede tener errores. El error típico es irse a un extremo: probar todo o no probar nada.",
          concept: "agregar-sin-tocar",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-polimorfismo-4-e3",
          prompt: "Se suma un tipo nuevo de aviso. Completá para que entre en la lista:",
          codeTemplate: [
            "CLASE Cartel",
            "  ACCION avisar()",
            "    RETORNAR \"se lee\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Bocina",
            "  ACCION ___",
            "    RETORNAR \"se oye\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  avisos <- [NUEVO Cartel(), NUEVO Bocina()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR avisos[i].avisar()",
            "  FIN PARA",
            "FIN"
          ],
          blanks: [
            {
              options: ["bocinar()", "avisar()", "sonar(fuerte)"],
              correctIndex: 1
            }
          ],
          explanation: "Para entrar tiene que entender el mismo mensaje. El error típico es ponerle un nombre más lindo y que el bucle no la encuentre.",
          concept: "agregar-sin-tocar",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista"
          ]
        }
      ]
    },
    {
      id: "obj-polimorfismo-5",
      title: "Una hija que no cumple",
      summary: "Si una clase hija no puede ocupar el lugar de la madre, la herencia está mal usada.",
      cards: [
        {
          title: "La promesa de la madre",
          text: "Quien usa un Ave espera poder moverla. Si una hija responde algo razonable, todo sigue andando.",
          visual: "override-action",
          teaches: ["sustitucion"]
        },
        {
          title: "Una hija que rompe",
          text: "Se esperaba que retirar bajara el saldo. Plazo fijo hereda de Cuenta, pero no deja retirar: quien confió en Cuenta se lleva una sorpresa.",
          code: [
            "CLASE Cuenta",
            "  saldo <- 100",
            "  ACCION retirar(monto)",
            "    saldo <- saldo - monto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE PlazoFijo HEREDA Cuenta",
            "  ACCION retirar(monto)",
            "    ESCRIBIR \"Todavía no se puede\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ahorro <- NUEVO PlazoFijo()",
            "  ahorro.retirar(40)",
            "  ESCRIBIR ahorro.saldo",
            "FIN"
          ],
          output: ["Todavía no se puede", "100"],
          teaches: ["sustitucion"]
        },
        {
          title: "La prueba",
          text: "Preguntate: ¿puedo poner a la hija en cualquier lugar donde se usa la madre, sin sorpresas? Si no, no debería heredar.",
          teaches: ["sustitucion"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 290,
      exercises: [
        {
          kind: "mc",
          id: "obj-polimorfismo-5-e1",
          prompt: "AveRapaz HEREDA Ave y todo lo que se le pide a un ave, lo cumple. ¿Está bien?",
          options: [
            "No: una hija siempre tiene que cambiar algo",
            "No: debería tener un ave adentro",
            "Sí: puede ocupar el lugar de cualquier ave",
            "Sí, pero solo si no agrega acciones"
          ],
          correctIndex: 2,
          explanation: "Cumple lo que la madre promete. El error típico es pensar que una hija tiene que reemplazar algo para justificarse.",
          concept: "sustitucion",
          requires: ["herencia"]
        },
        {
          kind: "mc",
          id: "obj-polimorfismo-5-e2",
          prompt: "PatoDeGoma HEREDA Pato, y comer() da error. ¿Qué pasa?",
          options: [
            "Que hay que borrar comer() de Pato",
            "Que al pato de goma le falta hambre",
            "Que está bien: es un caso especial",
            "Que no puede reemplazar a un pato de verdad"
          ],
          correctIndex: 3,
          explanation: "Donde se espere un pato que come, va a fallar. El error típico es heredar por el parecido y no por lo que cumple.",
          concept: "sustitucion",
          requires: ["herencia"]
        },
        {
          kind: "predict_output",
          id: "obj-polimorfismo-5-e3",
          prompt: "Esta hija sí cumple: baja el saldo y además cuenta los retiros. ¿Qué muestra?",
          code: [
            "CLASE Caja",
            "  plata <- 100",
            "  ACCION sacar(monto)",
            "    plata <- plata - monto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE CajaConRegistro HEREDA Caja",
            "  retiros <- 0",
            "  ACCION sacar(monto)",
            "    plata <- plata - monto",
            "    retiros <- retiros + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  sucursal <- NUEVO CajaConRegistro()",
            "  sucursal.sacar(20)",
            "  ESCRIBIR sucursal.plata",
            "FIN"
          ],
          acceptedOutputs: ["80"],
          explanation: "La versión de la hija reemplaza a la heredada: descuenta 20 una sola vez. El error típico es aplicar las dos versiones y descontar 40.",
          concept: "sustitucion",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "write_code",
          id: "obj-polimorfismo-5-e4",
          prompt: "Escribí las clases Cuadrado y Rectangulo. Las dos tienen area(): la primera recibe un lado; la segunda, base y altura.",
          starter: [
            "INICIO",
            "  LEER n",
            "  formas <- [NUEVO Cuadrado(n), NUEVO Rectangulo(n, 2)]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR formas[i].area()",
            "  FIN PARA",
            "FIN"
          ],
          mustUse: ["CLASE", "CONSTRUIR"],
          tests: [
            { inputs: ["3"], output: ["9", "6"] },
            { inputs: ["5"], output: ["25", "10"] }
          ],
          solution: [
            "CLASE Cuadrado",
            "  lado",
            "  CONSTRUIR(l)",
            "    lado <- l",
            "  FIN CONSTRUIR",
            "  ACCION area()",
            "    RETORNAR lado * lado",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Rectangulo",
            "  base",
            "  altura",
            "  CONSTRUIR(b, a)",
            "    base <- b",
            "    altura <- a",
            "  FIN CONSTRUIR",
            "  ACCION area()",
            "    RETORNAR base * altura",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER n",
            "  formas <- [NUEVO Cuadrado(n), NUEVO Rectangulo(n, 2)]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR formas[i].area()",
            "  FIN PARA",
            "FIN"
          ],
          explanation: "El bucle pide area() sin preguntar qué forma es. El error típico es ponerles nombres distintos a las acciones.",
          concept: "polimorfismo",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "para-bucle", "retornar", "listas", "posicion-lista", "expresiones-aritmeticas", "clase-molde", "instancia", "constructor"]
        }
      ]
    }
  ]
};
