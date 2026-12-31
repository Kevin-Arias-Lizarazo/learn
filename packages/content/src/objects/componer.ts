import type { Topic } from "@learn/shared";

/** Objetos que tienen objetos */
export const componer: Topic = {
  id: "obj-componer",
  title: "Objetos que tienen objetos",
  description: "Armar cosas grandes con piezas chicas.",
  lessons: [
    {
      id: "obj-componer-1",
      title: "Tiene un",
      summary: "Un objeto puede guardar otros objetos entre sus datos.",
      cards: [
        {
          title: "Un auto tiene un motor",
          text: "El motor no es un número ni un texto: es otro objeto, con su estado y sus acciones. El auto lo guarda como uno de sus datos.",
          visual: "has-a",
          teaches: ["composicion"]
        },
        {
          title: "Armar con piezas",
          text: "Eso se llama composición: un objeto hecho con otros. auto.motor.estado se lee de izquierda a derecha: el motor del auto y, después, su estado.",
          code: [
            "CLASE Motor",
            "  estado <- \"apagado\"",
            "  ACCION encender()",
            "    estado <- \"prendido\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Auto",
            "  motor <- NUEVO Motor()",
            "  ACCION arrancar()",
            "    motor.encender()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  auto <- NUEVO Auto()",
            "  auto.arrancar()",
            "  ESCRIBIR auto.motor.estado",
            "FIN"
          ],
          output: ["prendido"],
          teaches: ["composicion"]
        },
        {
          title: "Se dice \"tiene un\"",
          text: "Para reconocer una composición, probá la frase: \"un auto TIENE UN motor\". Si suena bien, es una pieza.",
          visual: "has-a",
          teaches: ["composicion"]
        }
      ],
      soundscape: "machine",
      difficulty: 276,
      exercises: [
        {
          kind: "mc",
          id: "obj-componer-1-e1",
          prompt: "¿Cuál de estas frases describe una composición?",
          options: [
            "Una cocina es una casa",
            "Una casa tiene una cocina",
            "Una casa es más cara que una cocina",
            "Una casa se llama igual que otra"
          ],
          correctIndex: 1,
          explanation: "La cocina es una parte de la casa. El error típico es confundir \"tiene un\" con \"es un\".",
          concept: "composicion",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-componer-1-e2",
          prompt: "El mensaje va a una pieza del escritorio. ¿Cuánta luz da?",
          code: [
            "CLASE Lampara",
            "  luz <- 0",
            "  ACCION subir()",
            "    luz <- luz + 40",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Escritorio",
            "  lampara <- NUEVO Lampara()",
            "FIN CLASE",
            "INICIO",
            "  estudio <- NUEVO Escritorio()",
            "  estudio.lampara.subir()",
            "  estudio.lampara.subir()",
            "  ESCRIBIR estudio.lampara.luz",
            "FIN"
          ],
          acceptedOutputs: ["80"],
          explanation: "La lámpara del escritorio recibe dos mensajes: 40 y 80. El error típico es buscar la luz en el escritorio.",
          concept: "composicion",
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
        },
        {
          kind: "mc",
          id: "obj-componer-1-e3",
          prompt: "En auto.motor.estado, ¿qué es auto.motor?",
          options: [
            "La clase Motor completa",
            "Un texto que dice \"motor\"",
            "El objeto motor que tiene ese auto",
            "El estado del auto"
          ],
          correctIndex: 2,
          explanation: "El primer punto llega al motor y el segundo, a su estado. El error típico es leerlo como un solo dato del auto.",
          concept: "composicion",
          requires: ["mensaje"]
        }
      ]
    },
    {
      id: "obj-componer-2",
      title: "Pedirle a la pieza",
      summary: "Un objeto cumple su tarea pidiéndole ayuda a sus partes.",
      cards: [
        {
          title: "El jefe no hace todo",
          text: "Cuando el auto recibe arrancar, no sabe encender nada: se lo pide al motor. Eso es delegar.",
          visual: "has-a",
          teaches: ["delegar"]
        },
        {
          title: "Una cafetería",
          text: "La cafetería cobra y le pide el café a la cafetera. Cada una sabe su parte y nada más.",
          code: [
            "CLASE Cafetera",
            "  granos <- 100",
            "  ACCION preparar()",
            "    granos <- granos - 10",
            "    RETORNAR \"café listo\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cafeteria",
            "  caja <- 0",
            "  cafetera <- NUEVO Cafetera()",
            "  ACCION vender()",
            "    caja <- caja + 50",
            "    RETORNAR cafetera.preparar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  esquina <- NUEVO Cafeteria()",
            "  ESCRIBIR esquina.vender()",
            "  ESCRIBIR esquina.caja",
            "FIN"
          ],
          output: ["café listo", "50"],
          teaches: ["delegar"]
        },
        {
          title: "No te metas en la cocina",
          text: "Mejor esquina.vender() que esquina.cafetera.granos <- 90. Si le pedís al de afuera, él se ocupa de lo de adentro.",
          teaches: ["delegar"]
        }
      ],
      soundscape: "network",
      difficulty: 277,
      exercises: [
        {
          kind: "mc",
          id: "obj-componer-2-e1",
          prompt: "El programa necesita vender un café. ¿Qué mensaje conviene?",
          options: [
            "esquina.vender()",
            "esquina.cafetera.preparar()",
            "esquina.cafetera.granos <- 90",
            "esquina.caja <- 50"
          ],
          correctIndex: 0,
          explanation: "La cafetería sabe todo lo que hay que hacer al vender. El error típico es hablarle directo a la pieza y olvidarse de cobrar.",
          concept: "delegar",
          requires: ["mensaje", "asignacion"]
        },
        {
          kind: "predict_output",
          id: "obj-componer-2-e2",
          prompt: "El equipo le pide el dato a su arquero. ¿Qué muestra?",
          code: [
            "CLASE Arquero",
            "  atajadas <- 0",
            "  ACCION atajar()",
            "    atajadas <- atajadas + 1",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Plantel",
            "  arquero <- NUEVO Arquero()",
            "  ACCION defender(tiros)",
            "    PARA t <- 1 HASTA tiros HACER",
            "      arquero.atajar()",
            "    FIN PARA",
            "    RETORNAR arquero.atajadas",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  barrio <- NUEVO Plantel()",
            "  ESCRIBIR barrio.defender(4)",
            "FIN"
          ],
          acceptedOutputs: ["4"],
          explanation: "El plantel recibe un mensaje y le manda cuatro al arquero. El error típico es contar solo el mensaje del programa.",
          concept: "delegar",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle",
            "retornar",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-componer-2-e3",
          prompt: "La alarma le pide a su sirena que suene. Completá:",
          codeTemplate: [
            "CLASE Sirena",
            "  ACCION sonar()",
            "    RETORNAR \"uuuh\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Alarma",
            "  sirena <- NUEVO Sirena()",
            "  ACCION activar()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  casa <- NUEVO Alarma()",
            "  ESCRIBIR casa.activar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["sirena.sonar()", "ESTE.sonar()", "sirena"],
              correctIndex: 0
            }
          ],
          explanation: "La que sabe sonar es la sirena. El error típico es usar ESTE, que le pide a la alarma algo que no sabe hacer.",
          concept: "delegar",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-componer-3",
      title: "Una lista de piezas",
      summary: "Un objeto puede guardar muchos objetos en una lista.",
      cards: [
        {
          title: "Uno tiene muchos",
          text: "Un curso tiene alumnos, una playlist tiene canciones. El objeto grande guarda una lista de objetos chicos.",
          visual: "list-boxes",
          teaches: ["lista-de-partes"]
        },
        {
          title: "El grande recorre a los chicos",
          text: "La playlist suma los minutos de cada canción. total no es un atributo: es una variable que solo existe mientras se ejecuta la acción.",
          code: [
            "CLASE Cancion",
            "  minutos",
            "  CONSTRUIR(cuanto)",
            "    minutos <- cuanto",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE Playlist",
            "  temas",
            "  CONSTRUIR(lista)",
            "    temas <- lista",
            "  FIN CONSTRUIR",
            "  ACCION duracion()",
            "    total <- 0",
            "    PARA i <- 1 HASTA LONGITUD(temas) HACER",
            "      total <- total + temas[i].minutos",
            "    FIN PARA",
            "    RETORNAR total",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  viaje <- NUEVO Playlist([NUEVO Cancion(3), NUEVO Cancion(5)])",
            "  ESCRIBIR viaje.duracion()",
            "FIN"
          ],
          output: ["8"],
          teaches: ["lista-de-partes"]
        },
        {
          title: "Cada chico responde por sí mismo",
          text: "La playlist no sabe de antemano cuánto dura cada tema: se lo pregunta a cada uno y suma.",
          teaches: ["lista-de-partes"]
        }
      ],
      soundscape: "network",
      difficulty: 278,
      exercises: [
        {
          kind: "mc",
          id: "obj-componer-3-e1",
          prompt: "¿Quién debería saber cuántas canciones hay en la playlist?",
          options: [
            "Cada canción, que cuenta a las demás",
            "La playlist, que guarda la lista",
            "El programa principal, con un contador",
            "La primera canción de la lista"
          ],
          correctIndex: 1,
          explanation: "El que tiene la lista es quien puede contarla. El error típico es llevar la cuenta aparte y que deje de coincidir.",
          concept: "lista-de-partes",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-componer-3-e2",
          prompt: "El camión busca su bulto más pesado. ¿Qué muestra?",
          code: [
            "CLASE Bulto",
            "  peso",
            "  CONSTRUIR(kilos)",
            "    peso <- kilos",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "CLASE Camion",
            "  bultos",
            "  CONSTRUIR(carga)",
            "    bultos <- carga",
            "  FIN CONSTRUIR",
            "  ACCION masPesado()",
            "    mayor <- 0",
            "    PARA i <- 1 HASTA LONGITUD(bultos) HACER",
            "      SI bultos[i].peso > mayor ENTONCES",
            "        mayor <- bultos[i].peso",
            "      FIN SI",
            "    FIN PARA",
            "    RETORNAR mayor",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  flete <- NUEVO Camion([NUEVO Bulto(12), NUEVO Bulto(40), NUEVO Bulto(25)])",
            "  ESCRIBIR flete.masPesado()",
            "FIN"
          ],
          acceptedOutputs: ["40"],
          explanation: "La acción busca el mayor de los pesos: 40. El error típico es sumarlos en vez de compararlos.",
          concept: "lista-de-partes",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "condicion-si",
            "para-bucle",
            "retornar",
            "listas",
            "posicion-lista",
            "longitud-lista",
            "comparaciones"
          ]
        },
        {
          kind: "fill_blank",
          id: "obj-componer-3-e3",
          prompt: "El curso cuenta cuántos alumnos tiene. Completá:",
          codeTemplate: [
            "CLASE Alumna",
            "  nombre <- \"sin anotar\"",
            "FIN CLASE",
            "CLASE Curso",
            "  inscriptas",
            "  CONSTRUIR(todas)",
            "    inscriptas <- todas",
            "  FIN CONSTRUIR",
            "  ACCION cuantas()",
            "    RETORNAR ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  yoga <- NUEVO Curso([NUEVO Alumna(), NUEVO Alumna()])",
            "  ESCRIBIR yoga.cuantas()",
            "FIN"
          ],
          blanks: [
            {
              options: ["inscriptas", "inscriptas[2]", "LONGITUD(inscriptas)"],
              correctIndex: 2
            }
          ],
          explanation: "LONGITUD dice cuántos objetos hay en la lista. El error típico es devolver la lista entera.",
          concept: "lista-de-partes",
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
            "listas",
            "posicion-lista",
            "longitud-lista"
          ]
        }
      ]
    },
    {
      id: "obj-componer-4",
      title: "Compartir una pieza",
      summary: "Dos objetos pueden usar la misma pieza, y los cambios se ven desde los dos.",
      cards: [
        {
          title: "La impresora de la oficina",
          text: "Diez escritorios usan una sola impresora. No es una parte de cada uno: es un objeto compartido.",
          teaches: ["compartir-objeto"]
        },
        {
          title: "Un cambio que se ve de los dos lados",
          text: "Las dos personas reciben el mismo pizarrón. Lo que escribe una, lo ve la otra.",
          code: [
            "CLASE Pizarron",
            "  texto <- \"vacío\"",
            "FIN CLASE",
            "CLASE Docente",
            "  pizarron",
            "  CONSTRUIR(cual)",
            "    pizarron <- cual",
            "  FIN CONSTRUIR",
            "FIN CLASE",
            "INICIO",
            "  aula <- NUEVO Pizarron()",
            "  marta <- NUEVO Docente(aula)",
            "  raul <- NUEVO Docente(aula)",
            "  marta.pizarron.texto <- \"Repaso el lunes\"",
            "  ESCRIBIR raul.pizarron.texto",
            "FIN"
          ],
          output: ["Repaso el lunes"],
          teaches: ["compartir-objeto"]
        },
        {
          title: "Propia o compartida",
          text: "Si la pieza se crea adentro con NUEVO, cada objeto tiene la suya. Si llega de afuera, puede que la usen varios.",
          visual: "has-a",
          teaches: ["compartir-objeto"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 279,
      exercises: [
        {
          kind: "mc",
          id: "obj-componer-4-e1",
          prompt: "Dos hermanos comparten una bicicleta. Uno la pincha. ¿Cómo está la del otro?",
          options: [
            "Bien, porque cada uno tiene la suya",
            "Bien, hasta que la use",
            "No se puede saber",
            "Pinchada, porque es la misma"
          ],
          correctIndex: 3,
          explanation: "Hay un solo objeto usado por dos. El error típico es imaginar una copia para cada uno.",
          concept: "compartir-objeto",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-componer-4-e2",
          prompt: "Dos tarjetas usan la misma cuenta. ¿Cuánto queda?",
          code: [
            "CLASE Fondo",
            "  plata <- 100",
            "FIN CLASE",
            "CLASE Plastico",
            "  fondo",
            "  CONSTRUIR(cual)",
            "    fondo <- cual",
            "  FIN CONSTRUIR",
            "  ACCION pagar(monto)",
            "    fondo.plata <- fondo.plata - monto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  comun <- NUEVO Fondo()",
            "  uno <- NUEVO Plastico(comun)",
            "  dos <- NUEVO Plastico(comun)",
            "  uno.pagar(30)",
            "  dos.pagar(50)",
            "  ESCRIBIR comun.plata",
            "FIN"
          ],
          acceptedOutputs: ["20"],
          explanation: "Los dos pagos salen del mismo fondo: 100 menos 80. El error típico es descontar cada pago de un fondo distinto.",
          concept: "compartir-objeto",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "constructor",
            "mensaje",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "obj-componer-4-e3",
          prompt: "Cada auto tiene que tener su propio motor. ¿Dónde lo creás?",
          options: [
            "Adentro de Auto, con NUEVO",
            "Una sola vez, y se lo pasás a todos",
            "En el programa, después de los autos",
            "En la clase Motor, al final"
          ],
          correctIndex: 0,
          explanation: "Así cada auto crea el suyo al nacer. El error típico es pasarle el mismo motor a todos y que enciendan juntos.",
          concept: "compartir-objeto",
          requires: ["instancia"]
        }
      ]
    },
    {
      id: "obj-componer-5",
      title: "Cambiar una pieza",
      summary: "Un objeto puede cambiar lo que hace cambiando una de sus partes.",
      cards: [
        {
          title: "El mismo robot, otras patas",
          text: "El robot no sabe rodar ni caminar: le pide a su pieza que lo mueva. Si cambiás la pieza, cambia lo que hace.",
          visual: "composition-swap",
          teaches: ["composicion-flexible"]
        },
        {
          title: "Enchufar otra",
          text: "El robot es el mismo todo el tiempo. Lo único que cambió es quién lo mueve.",
          code: [
            "CLASE Ruedas",
            "  ACCION mover()",
            "    RETORNAR \"rueda\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Patas",
            "  ACCION mover()",
            "    RETORNAR \"camina\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Robot",
            "  pieza <- NUEVO Ruedas()",
            "  ACCION avanzar()",
            "    RETORNAR \"El robot \" + pieza.mover()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  tito <- NUEVO Robot()",
            "  ESCRIBIR tito.avanzar()",
            "  tito.pieza <- NUEVO Patas()",
            "  ESCRIBIR tito.avanzar()",
            "FIN"
          ],
          output: ["El robot rueda", "El robot camina"],
          teaches: ["composicion-flexible"]
        },
        {
          title: "Las piezas tienen que encajar",
          text: "Funciona porque las dos piezas saben mover(). Una pieza que no sepa hacerlo no sirve, aunque sea muy buena en otra cosa.",
          visual: "composition-swap",
          teaches: ["composicion-flexible"]
        }
      ],
      soundscape: "machine",
      difficulty: 280,
      exercises: [
        {
          kind: "mc",
          id: "obj-componer-5-e1",
          prompt: "¿Por qué el robot puede usar ruedas o patas sin cambiar su código?",
          options: [
            "Porque las dos tienen el mismo peso",
            "Porque el robot pregunta cuál es cuál",
            "Porque las dos saben responder a mover()",
            "Porque Patas es una copia de Ruedas"
          ],
          correctIndex: 2,
          explanation: "Al robot le alcanza con que la pieza sepa moverse. El error típico es creer que tiene que saber cuál le tocó.",
          concept: "composicion-flexible",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-componer-5-e2",
          prompt: "La radio cambia de estación cambiando su pieza. Completá:",
          codeTemplate: [
            "CLASE Tango",
            "  ACCION sonar()",
            "    RETORNAR \"dos por cuatro\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Cumbia",
            "  ACCION sonar()",
            "    RETORNAR \"chaca chaca\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Radio",
            "  musica <- NUEVO Tango()",
            "  ACCION escuchar()",
            "    RETORNAR musica.sonar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  vieja <- NUEVO Radio()",
            "  vieja.musica <- ___",
            "  ESCRIBIR vieja.escuchar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Tango()", "NUEVO Cumbia()", "NUEVO Radio()"],
              correctIndex: 1
            }
          ],
          explanation: "Con otra pieza suena otra cosa: chaca chaca. El error típico es crear otra radio, cuando alcanza con cambiar la parte.",
          concept: "composicion-flexible",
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
          id: "obj-componer-5-e3",
          prompt: "Un juego tiene personajes que cambian de arma en medio de la partida. ¿Qué diseño ayuda?",
          options: [
            "Una clase de personaje por cada arma",
            "Un personaje con una acción distinta por cada arma",
            "Crear otro personaje cada vez que cambia",
            "Que el personaje tenga un arma y se la pueda cambiar"
          ],
          correctIndex: 3,
          explanation: "Se reemplaza una pieza y el personaje sigue siendo el mismo. El error típico es hacer una clase por cada combinación.",
          concept: "composicion-flexible",
          requires: []
        },
        {
          kind: "write_code",
          id: "obj-componer-5-e4",
          prompt: "La clase Motor ya está. Escribí la clase Auto, que recibe un motor al construirse y tiene la acción arrancar(), que devuelve lo que diga su motor.",
          starter: [
            "CLASE Motor",
            "  ruido",
            "  CONSTRUIR(r)",
            "    ruido <- r",
            "  FIN CONSTRUIR",
            "  ACCION encender()",
            "    RETORNAR ruido",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER ruido",
            "  a <- NUEVO Auto(NUEVO Motor(ruido))",
            "  ESCRIBIR a.arrancar()",
            "FIN"
          ],
          mustUse: ["CONSTRUIR"],
          tests: [
            { inputs: ["brum"], output: ["brum"] },
            { inputs: ["zzz"], output: ["zzz"] }
          ],
          solution: [
            "CLASE Motor",
            "  ruido",
            "  CONSTRUIR(r)",
            "    ruido <- r",
            "  FIN CONSTRUIR",
            "  ACCION encender()",
            "    RETORNAR ruido",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Auto",
            "  motor",
            "  CONSTRUIR(m)",
            "    motor <- m",
            "  FIN CONSTRUIR",
            "  ACCION arrancar()",
            "    RETORNAR motor.encender()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER ruido",
            "  a <- NUEVO Auto(NUEVO Motor(ruido))",
            "  ESCRIBIR a.arrancar()",
            "FIN"
          ],
          explanation: "El auto guarda su motor y le pasa el pedido. El error típico es escribir el ruido en Auto: si cambia el motor, el auto no se entera.",
          concept: "delegar",
          requires: ["estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "objeto", "clase-molde", "instancia", "constructor", "mensaje"]
        }
      ]
    }
  ]
};
