import type { Topic } from "@learn/shared";

/** Listas que crecen */
export const listasDinamicas: Topic = {
  id: "estr-listas",
  title: "Listas que crecen",
  description: "Agregar y quitar sin decidir antes cuántos datos hay.",
  lessons: [
    {
      id: "estr-listas-1",
      title: "Agregar al final",
      summary: "Una lista puede crecer mientras el programa corre.",
      cards: [
        {
          title: "No siempre sabés cuántos",
          text: "¿Cuántos mensajes va a tener un chat? No se sabe. Hace falta una lista que crezca: se llama lista dinámica.",
          visual: "list-boxes",
          teaches: ["lista-dinamica", "agregar-dato"]
        },
        {
          title: "AGREGAR",
          text: "AGREGAR(lista, valor) pone el valor al final y la lista queda con uno más. Los demás no se mueven.",
          code: [
            "INICIO",
            "  compras <- [\"pan\"]",
            "  AGREGAR(compras, \"leche\")",
            "  AGREGAR(compras, \"fruta\")",
            "  ESCRIBIR LONGITUD(compras)",
            "  ESCRIBIR compras[3]",
            "FIN"
          ],
          output: ["3", "fruta"],
          teaches: ["lista-dinamica", "agregar-dato"]
        },
        {
          title: "Empezar de cero",
          text: "[] es una lista vacía: no tiene ningún valor y su longitud es 0. Es el punto de partida más común.",
          teaches: ["lista-dinamica", "agregar-dato"]
        }
      ],
      soundscape: "machine",
      difficulty: 161,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-listas-1-e1",
          prompt: "Llegan dos mensajes a un chat vacío. ¿Qué muestra?",
          code: [
            "INICIO",
            "  chat <- []",
            "  AGREGAR(chat, \"hola\")",
            "  AGREGAR(chat, \"¿vamos?\")",
            "  ESCRIBIR LONGITUD(chat), \" \", chat[1]",
            "FIN"
          ],
          acceptedOutputs: ["2 hola"],
          explanation: "Cada mensaje queda después del anterior, así que el primero sigue siendo hola. El error típico es creer que el nuevo entra adelante.",
          concept: "lista-dinamica",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-listas-1-e2",
          prompt: "Completá para anotar al invitado al final de la lista:",
          codeTemplate: [
            "INICIO",
            "  invitados <- [\"Lara\", \"Nico\"]",
            "  ___",
            "  ESCRIBIR invitados[3]",
            "FIN"
          ],
          blanks: [
            {
              options: [
                "AGREGAR(invitados, \"Pía\")",
                "invitados[3] <- \"Pía\"",
                "invitados <- \"Pía\""
              ],
              correctIndex: 0
            }
          ],
          explanation: "AGREGAR crea el lugar nuevo y lo llena. El error típico es escribir en la posición 3, que todavía no existe.",
          concept: "lista-dinamica",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "mc",
          id: "estr-listas-1-e3",
          prompt: "¿Qué diferencia a una lista dinámica de un vector?",
          options: [
            "Puede cambiar de tamaño",
            "No tiene posiciones",
            "Solo guarda textos",
            "No se puede recorrer"
          ],
          correctIndex: 0,
          explanation: "Los dos tienen posiciones y se recorren igual, pero solo la lista crece. El error típico es pensar que por crecer pierde el acceso por posición.",
          concept: "lista-dinamica",
          requires: []
        }
      ]
    },
    {
      id: "estr-listas-2",
      title: "Insertar y quitar",
      summary: "INSERTAR abre un lugar y QUITAR lo cierra.",
      cards: [
        {
          title: "INSERTAR en el medio",
          text: "INSERTAR(lista, posición, valor) corre a los de atrás y pone el valor ahí. El trabajo de correr lo hace la lista, pero igual cuesta.",
          visual: "vector-shift",
          teaches: ["insertar-quitar"]
        },
        {
          title: "QUITAR",
          text: "QUITAR(lista, posición) saca un valor y lo devuelve. Los de atrás avanzan un lugar, así que no queda un hueco.",
          code: [
            "INICIO",
            "  playa <- [\"agua\", \"libro\", \"gorra\"]",
            "  sacado <- QUITAR(playa, 1)",
            "  ESCRIBIR sacado",
            "  ESCRIBIR playa[1]",
            "FIN"
          ],
          output: ["agua", "libro"],
          teaches: ["insertar-quitar"]
        },
        {
          title: "Las posiciones cambian",
          text: "Después de insertar o quitar, los que estaban atrás tienen otro número. No confíes en una posición que anotaste antes.",
          teaches: ["insertar-quitar"]
        }
      ],
      soundscape: "machine",
      difficulty: 162,
      exercises: [
        {
          kind: "predict_output",
          id: "estr-listas-2-e1",
          prompt: "Un colectivo suma una parada. ¿Qué muestra?",
          code: [
            "INICIO",
            "  paradas <- [\"plaza\", \"puerto\"]",
            "  INSERTAR(paradas, 2, \"museo\")",
            "  ESCRIBIR paradas[3]",
            "FIN"
          ],
          acceptedOutputs: ["puerto"],
          explanation: "museo ocupa el lugar 2 y puerto pasa al 3. El error típico es creer que puerto se perdió o que sigue en el 2.",
          concept: "insertar-quitar",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "predict_output",
          id: "estr-listas-2-e2",
          prompt: "Se bajan los dos primeros de una lista. ¿Qué muestra?",
          code: [
            "INICIO",
            "  fila <- [10, 20, 30, 40]",
            "  a <- QUITAR(fila, 1)",
            "  b <- QUITAR(fila, 1)",
            "  ESCRIBIR a + b, \" \", LONGITUD(fila)",
            "FIN"
          ],
          acceptedOutputs: ["30 2"],
          explanation: "Al quitar el 10, el 20 pasa al lugar 1 y sale después. El error típico es creer que se quita dos veces el mismo valor.",
          concept: "insertar-quitar",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "listas",
            "longitud-lista",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-listas-2-e3",
          prompt: "Hay que sacar a \"Teo\" de la lista. Completá:",
          codeTemplate: [
            "INICIO",
            "  equipo <- [\"Ana\", \"Teo\", \"Sol\"]",
            "  fuera <- ___",
            "  ESCRIBIR fuera",
            "FIN"
          ],
          blanks: [
            {
              options: ["QUITAR(equipo, 1)", "QUITAR(equipo, 3)", "QUITAR(equipo, 2)"],
              correctIndex: 2
            }
          ],
          explanation: "Teo está en la posición 2. El error típico es contar desde 0 y sacar a otra persona.",
          concept: "insertar-quitar",
          requires: ["estructura-algoritmo", "escribir-salida", "asignacion", "listas"]
        }
      ]
    },
    {
      id: "estr-listas-3",
      title: "Cómo crece por dentro",
      summary: "Cuando se queda sin lugar, la lista se muda a un espacio con más casilleros.",
      cards: [
        {
          title: "Lugar de sobra",
          text: "Por dentro usa casilleros fijos. Cuando se llenan, pide el doble, copia todo y sigue. La capacidad es cuántos entran antes de mudarse.",
          visual: "array-grow",
          teaches: ["capacidad"]
        },
        {
          title: "¿No es carísimo?",
          text: "Mudar cuatro cuesta cuatro copias, pero después entran cuatro más sin mudanza. Las mudanzas son cada vez más espaciadas.",
          teaches: ["capacidad"]
        },
        {
          title: "En promedio, barato",
          text: "Repartido entre todos los agregados, cada uno cuesta muy poco. Por eso se dice que agregar al final es O(1) en promedio.",
          teaches: ["capacidad"]
        }
      ],
      soundscape: "engine",
      difficulty: 163,
      exercises: [
        {
          kind: "mc",
          id: "estr-listas-3-e1",
          prompt: "Una lista con capacidad para 8 tiene 8 valores y llega otro. ¿Qué pasa?",
          options: [
            "El nuevo reemplaza al último",
            "El valor nuevo se pierde",
            "Pide más lugar y copia los 8",
            "Se borra el primero para hacer lugar"
          ],
          correctIndex: 2,
          explanation: "Se muda a un espacio más grande con todo lo que tenía. El error típico es pensar que algún dato se pierde.",
          concept: "capacidad",
          requires: []
        },
        {
          kind: "mc",
          id: "estr-listas-3-e2",
          prompt: "¿Por qué pide el doble y no un casillero más?",
          options: [
            "Porque la memoria solo se pide de a pares",
            "Para que la lista quede ordenada",
            "Porque los datos ocupan el doble al copiarse",
            "Para no copiar todo en cada agregado"
          ],
          correctIndex: 3,
          explanation: "Con uno solo de más, cada agregado volvería a copiar todo. El error típico es ver el lugar que sobra como un descuido.",
          concept: "capacidad",
          requires: []
        },
        {
          kind: "predict_output",
          id: "estr-listas-3-e3",
          prompt: "La capacidad empieza en 2 y se duplica al llenarse. Entran 9 valores. ¿Cuál es la capacidad final?",
          code: [
            "INICIO",
            "  capacidad <- 2",
            "  MIENTRAS capacidad < 9 HACER",
            "    capacidad <- capacidad * 2",
            "  FIN MIENTRAS",
            "  ESCRIBIR capacidad",
            "FIN"
          ],
          acceptedOutputs: ["16"],
          explanation: "Pasa por 2, 4, 8 y recién en 16 entran los 9. El error típico es responder 9, como si se pidiera justo lo necesario.",
          concept: "capacidad",
          requires: [
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "mientras-bucle",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    },
    {
      id: "estr-listas-4",
      title: "Armar una lista nueva",
      summary: "Recorrer una lista y agregar en otra es la forma más común de elegir datos.",
      cards: [
        {
          title: "Una entra, otra sale",
          text: "Muchas veces querés una lista nueva con algunos valores de otra: los pedidos pendientes, los alumnos aprobados.",
          visual: "list-traverse",
          teaches: ["construir-lista"]
        },
        {
          title: "Vacía, recorrer, agregar",
          text: "Se empieza con una lista vacía. El bucle mira cada valor y, si cumple, lo agrega. La original queda como estaba.",
          code: [
            "INICIO",
            "  notas <- [4, 8, 6]",
            "  buenas <- []",
            "  PARA i <- 1 HASTA LONGITUD(notas) HACER",
            "    SI notas[i] >= 6 ENTONCES",
            "      AGREGAR(buenas, notas[i])",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(buenas)",
            "FIN"
          ],
          output: ["2"],
          teaches: ["construir-lista"]
        },
        {
          title: "También para cambiar",
          text: "Sin la condición, y agregando el valor cambiado, armás otra lista del mismo tamaño: por ejemplo, todos los precios con descuento.",
          teaches: ["construir-lista"]
        }
      ],
      soundscape: "network",
      difficulty: 164,
      exercises: [
        {
          kind: "order_steps",
          id: "estr-listas-4-e1",
          prompt: "Ordená para juntar en una lista los pisos del 1 al 9 que están arriba del 6 y contar cuántos son:",
          steps: [
            "INICIO",
            "altos <- []",
            "PARA i <- 1 HASTA 9 HACER",
            "SI i > 6 ENTONCES",
            "AGREGAR(altos, i)",
            "FIN SI",
            "FIN PARA",
            "ESCRIBIR LONGITUD(altos)",
            "FIN"
          ],
          explanation: "Primero la lista vacía, después el recorrido con su pregunta y al final el resultado. El error típico es crear la lista vacía adentro del bucle y borrarla en cada vuelta.",
          concept: "construir-lista",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "predict_output",
          id: "estr-listas-4-e2",
          prompt: "Se arma una lista con los precios a mitad de precio. ¿Qué muestra?",
          code: [
            "INICIO",
            "  precios <- [100, 60]",
            "  oferta <- []",
            "  PARA i <- 1 HASTA 2 HACER",
            "    AGREGAR(oferta, precios[i] / 2)",
            "  FIN PARA",
            "  ESCRIBIR oferta[2], \" \", precios[2]",
            "FIN"
          ],
          acceptedOutputs: ["30 60"],
          explanation: "La oferta vale 30 y la lista original no cambió. El error típico es creer que los precios de la primera lista también bajan.",
          concept: "construir-lista",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "parentesis-precedencia",
            "listas",
            "posicion-lista"
          ]
        },
        {
          kind: "fill_blank",
          id: "estr-listas-4-e3",
          prompt: "Queremos solo los turnos de la tarde, desde las 14. Completá:",
          codeTemplate: [
            "INICIO",
            "  turnos <- [9, 14, 17]",
            "  tarde <- []",
            "  PARA i <- 1 HASTA 3 HACER",
            "    SI turnos[i] >= 14 ENTONCES",
            "      ___",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(tarde)",
            "FIN"
          ],
          blanks: [
            {
              options: ["AGREGAR(turnos, 14)", "AGREGAR(tarde, turnos[i])", "tarde <- []"],
              correctIndex: 1
            }
          ],
          explanation: "El turno elegido se agrega en la lista nueva. El error típico es agregar en la lista que estás recorriendo.",
          concept: "construir-lista",
          requires: [
            "agregar-dato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones"
          ]
        }
      ]
    },
    {
      id: "estr-listas-5",
      title: "Quitar mientras recorrés",
      summary: "Si quitás hacia adelante, te salteás valores.",
      cards: [
        {
          title: "Una trampa clásica",
          text: "Vas por la posición 2 y quitás ese valor. El que estaba en la 3 pasa a la 2, y vos seguís con la 3: te lo salteaste.",
          teaches: ["quitar-recorriendo"]
        },
        {
          title: "La salida simple",
          text: "Armar una lista nueva con los que se quedan. Es lo que hiciste en la fase anterior y no tiene trampas.",
          visual: "list-traverse",
          teaches: ["quitar-recorriendo"]
        },
        {
          title: "La otra salida",
          text: "Si no quitaste, avanzás. Si quitaste, te quedás en el mismo lugar, porque ahí llegó otro valor sin revisar.",
          code: [
            "INICIO",
            "  l <- [5, 0, 0, 7]",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(l) HACER",
            "    SI l[i] == 0 ENTONCES",
            "      x <- QUITAR(l, i)",
            "    SI NO",
            "      i <- i + 1",
            "    FIN SI",
            "  FIN MIENTRAS",
            "  ESCRIBIR LONGITUD(l)",
            "FIN"
          ],
          output: ["2"],
          teaches: ["quitar-recorriendo"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 165,
      exercises: [
        {
          kind: "mc",
          id: "estr-listas-5-e1",
          prompt: "En [1, 9, 9, 2] se quita la posición 2 y se sigue con la 3. ¿Qué valor queda sin revisar?",
          options: ["El 1", "El segundo 9", "El 2", "Ninguno"],
          correctIndex: 1,
          explanation: "El segundo 9 pasó a la posición 2, que ya se dejó atrás. El error típico es olvidar que quitar mueve a los que siguen.",
          concept: "quitar-recorriendo",
          requires: ["listas"]
        },
        {
          kind: "predict_output",
          id: "estr-listas-5-e2",
          prompt: "Avanza siempre, también cuando quita. ¿Cuántos ceros quedan?",
          code: [
            "INICIO",
            "  l <- [0, 0, 3]",
            "  i <- 1",
            "  MIENTRAS i <= LONGITUD(l) HACER",
            "    SI l[i] == 0 ENTONCES",
            "      x <- QUITAR(l, i)",
            "    FIN SI",
            "    i <- i + 1",
            "  FIN MIENTRAS",
            "  ESCRIBIR LONGITUD(l) - 1",
            "FIN"
          ],
          acceptedOutputs: ["1"],
          explanation: "Al quitar el primero, el segundo cero ocupa su lugar y se saltea. El error típico es responder 0, confiando en que revisó todo.",
          concept: "quitar-recorriendo",
          requires: [
            "insertar-quitar",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "mientras-bucle",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "estr-listas-5-e3",
          prompt: "¿Cuál es la forma más tranquila de sacar los vencidos de una lista de productos?",
          options: [
            "Quitarlos mientras avanza el bucle",
            "Poner un 0 en cada vencido y dejarlo",
            "Armar otra con los que no vencieron",
            "Recorrer la lista dos veces, por las dudas"
          ],
          correctIndex: 2,
          explanation: "Una lista nueva no mueve posiciones mientras recorrés. El error típico es quitar hacia adelante y saltearse alguno.",
          concept: "quitar-recorriendo",
          requires: []
        },
        {
          kind: "write_code",
          id: "estr-listas-5-e4",
          prompt: "Leé cuántos números vienen y después cada uno. Guardá en una lista solo los mayores que 10 y mostrá cuántos quedaron.",
          mustUse: ["AGREGAR"],
          tests: [
            { inputs: ["4", "5", "20", "11", "10"], output: ["2"] },
            { inputs: ["2", "1", "2"], output: ["0"] },
            { inputs: ["3", "30", "40", "50"], output: ["3"] }
          ],
          solution: [
            "INICIO",
            "  grandes <- []",
            "  LEER cantidad",
            "  PARA i <- 1 HASTA cantidad HACER",
            "    LEER n",
            "    SI n > 10 ENTONCES",
            "      AGREGAR(grandes, n)",
            "    FIN SI",
            "  FIN PARA",
            "  ESCRIBIR LONGITUD(grandes)",
            "FIN"
          ],
          explanation: "La lista arranca vacía y crece solo cuando el número cumple. El error típico es crearla adentro del bucle y vaciarla en cada vuelta.",
          concept: "construir-lista",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "listas", "longitud-lista", "comparaciones"]
        }
      ]
    }
  ]
};
