import type { Topic } from "@learn/shared";

/** What any program needs when something happens to one of its pieces. */
const REACTS = [
  "importar-modulo",
  "pieza-ventana",
  "agregar-pieza",
  "abrir-ventana",
  "asignacion",
  "instancia",
  "mensaje",
  "funcion",
  "fin-funcion",
  "estructura-algoritmo",
  "registrar-funcion",
  "recibir-evento",
  "usa"
];

/** What a class with a list of functions needs. */
const NOTIFIER = [
  "objeto",
  "clase-molde",
  "atributo",
  "metodo",
  "instancia",
  "mensaje",
  "asignacion",
  "listas",
  "posicion-lista",
  "longitud-lista",
  "agregar-dato",
  "para-bucle",
  "funcion",
  "fin-funcion",
  "funcion-valor",
  "estructura-algoritmo",
  "escribir-salida"
];

/** Dejar de responder */
export const dejarDeResponder: Topic = {
  id: "int-olvidar",
  title: "Dejar de responder",
  description: "Registrar varias funciones, y sacarlas cuando ya no hacen falta.",
  lessons: [
    {
      id: "int-olvidar-1",
      title: "Dos quejas por un toque",
      summary: "Un evento puede tener varias funciones registradas, y corren en orden.",
      cards: [
        {
          title: "Dos quejas por un toque",
          text: "Este botón tiene dos funciones registradas para el mismo evento. Antes de tocarlo, decí cuáles van a correr y en qué orden.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Oficina")',
              'boton <- NUEVO pantalla.Boton("Trabajar")',
              "ventana.agregar(boton)",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "Otra vez yo."',
              "FIN FUNCION",
              "FUNCION suspirar(evento)",
              '  ESCRIBIR "Uf."',
              "FIN FUNCION",
              'boton.cuando("tocar", quejarse)',
              'boton.cuando("tocar", suspirar)',
              "ventana.abrir()"
            ],
            hint: "Después cambiá de lugar las dos líneas con cuando."
          },
          teaches: ["varias-registradas"]
        },
        {
          title: "Una lista para cada evento",
          text: "La pieza guarda una lista de funciones por cada evento, y cuando agrega la tuya al final. Al tocar, la ventana recorre esa lista desde el principio y las llama a todas.",
          teaches: ["varias-registradas"]
        },
        {
          title: "Dos veces la misma",
          text: "Acá la misma función se registra dos veces. ¿Se va a quejar doble? No: su nombre ya estaba en la lista, y queda una sola vez.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Oficina insistente")',
              'boton <- NUEVO pantalla.Boton("Trabajar")',
              "ventana.agregar(boton)",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "Otra vez yo."',
              "FIN FUNCION",
              'boton.cuando("tocar", quejarse)',
              'boton.cuando("tocar", quejarse)',
              "ventana.abrir()"
            ],
            hint: "Contá los renglones de un solo toque."
          },
          teaches: ["varias-registradas"]
        }
      ],
      soundscape: "network",
      difficulty: 441,
      exercises: [
        {
          kind: "predict_output",
          id: "int-olvidar-1-e1",
          prompt: "Alguien toca taxi una vez. ¿Qué dice cartel?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Parada")',
            'cartel <- NUEVO pantalla.Texto("Estoy")',
            'taxi <- NUEVO pantalla.Boton("Taxi")',
            "ventana.agregar(cartel)",
            "ventana.agregar(taxi)",
            "FUNCION ponerLibre(evento) USA cartel",
            '  cartel.texto <- cartel.texto + " libre"',
            "FIN FUNCION",
            "FUNCION ponerCasi(evento) USA cartel",
            '  cartel.texto <- cartel.texto + " casi"',
            "FIN FUNCION",
            'taxi.cuando("tocar", ponerCasi)',
            'taxi.cuando("tocar", ponerLibre)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Estoy casi libre"],
          explanation: "Corren las dos, y ponerCasi se registró primero. El error típico es seguir el orden en que están escritas las funciones.",
          concept: "varias-registradas",
          requires: [...REACTS, "cambiar-pieza", "expresiones-aritmeticas"]
        },
        {
          kind: "mc",
          id: "int-olvidar-1-e2",
          prompt: "Un botón tiene tres funciones registradas para \"tocar\". ¿Qué decide en qué orden corren?",
          options: [
            "El orden en que están escritas",
            "El orden en que se registraron",
            "Lo corta que es cada una",
            "El orden alfabético de sus nombres"
          ],
          correctIndex: 1,
          explanation: "Cada registro va al final de la lista, y la lista se recorre desde el principio. El error típico es mirar qué función está escrita más arriba.",
          concept: "varias-registradas",
          requires: ["registrar-funcion"]
        },
        {
          kind: "predict_output",
          id: "int-olvidar-1-e3",
          prompt: "Alguien toca mate tres veces. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Ronda")',
            'aviso <- NUEVO pantalla.Texto("Van 0")',
            'mate <- NUEVO pantalla.Boton("Cebar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(mate)",
            "mates <- 0",
            "FUNCION sumar(evento) USA aviso, mates",
            "  mates <- mates + 1",
            '  aviso.texto <- "Van " + mates',
            "FIN FUNCION",
            'mate.cuando("tocar", sumar)',
            'mate.cuando("tocar", sumar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Van 3"],
          explanation: "sumar está una sola vez en la lista, aunque se registró dos. El error típico es contar doble y responder \"Van 6\".",
          concept: "varias-registradas",
          requires: [...REACTS, "cambiar-pieza", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-olvidar-1-e4",
          prompt: "Completá para que, con un solo toque, el timbre suene y el perro ladre:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Casa con perro")',
            'timbre <- NUEVO pantalla.Boton("Timbre")',
            "ventana.agregar(timbre)",
            "FUNCION sonar(evento)",
            '  ESCRIBIR "Ring"',
            "FIN FUNCION",
            "FUNCION ladrar(evento)",
            '  ESCRIBIR "Guau"',
            "FIN FUNCION",
            'timbre.cuando("tocar", sonar)',
            'timbre.cuando("tocar", ___)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ["ladrar()", "sonar", "ladrar"], correctIndex: 2 }],
          explanation: "Se registra el nombre de la otra función, y corren las dos. El error típico es agregarle paréntesis, que es llamarla ahora mismo.",
          concept: "varias-registradas",
          requires: [...REACTS, "escribir-salida"]
        }
      ]
    },
    {
      id: "int-olvidar-2",
      title: "Dejame en paz",
      summary: "olvidar saca una función de la lista de una pieza.",
      cards: [
        {
          title: "Basta de quejas",
          text: "\"Trabajar\" se queja cuando lo tocás. \"Dejame en paz\" hace que olvide la queja. Tocá uno, después el otro, y fijate. Al final, tocá \"Dejame en paz\" otra vez.",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Oficina en calma")',
              'trabajar <- NUEVO pantalla.Boton("Trabajar")',
              'paz <- NUEVO pantalla.Boton("Dejame en paz")',
              "ventana.agregar(trabajar)",
              "ventana.agregar(paz)",
              "FUNCION quejarse(evento)",
              '  ESCRIBIR "¡Basta!"',
              "FIN FUNCION",
              "FUNCION calmar(evento) USA trabajar",
              '  trabajar.olvidar("tocar", quejarse)',
              "FIN FUNCION",
              'trabajar.cuando("tocar", quejarse)',
              'paz.cuando("tocar", calmar)',
              "ventana.abrir()"
            ],
            hint: "La primera vez anda. ¿Y la segunda?",
            fails: "listener-missing"
          },
          teaches: ["olvidar-funcion"]
        },
        {
          title: "Sacar un nombre de la lista",
          text: "olvidar saca una función de la lista de esa pieza. La primera vez el nombre estaba. La segunda ya no, y no hay nada para sacar: por eso el error dice \"no estaba registrada\".",
          teaches: ["olvidar-funcion"]
        },
        {
          title: "Las mismas tres partes",
          text: "olvidar se escribe como cuando: la pieza, el evento y la función sin paréntesis. Las tres tienen que ser las mismas que registraste. Si una no coincide, no la encuentra.",
          teaches: ["olvidar-funcion"]
        },
        {
          title: "Solo esa, y no para siempre",
          text: "Las otras funciones de la lista siguen como estaban. Y la olvidada no se borra del programa: la podés volver a registrar cuando quieras.",
          teaches: ["olvidar-funcion"]
        }
      ],
      soundscape: "terminal",
      difficulty: 442,
      exercises: [
        {
          kind: "predict_output",
          id: "int-olvidar-2-e1",
          prompt: "Alguien toca perro, después siesta y después perro otra vez. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Barrio")',
            'aviso <- NUEVO pantalla.Texto("Ladridos: 0")',
            'perro <- NUEVO pantalla.Boton("Perro")',
            'siesta <- NUEVO pantalla.Boton("Siesta")',
            "ventana.agregar(aviso)",
            "ventana.agregar(perro)",
            "ventana.agregar(siesta)",
            "ladridos <- 0",
            "FUNCION ladrar(evento) USA aviso, ladridos",
            "  ladridos <- ladridos + 1",
            '  aviso.texto <- "Ladridos: " + ladridos',
            "FIN FUNCION",
            "FUNCION dormir(evento) USA perro",
            '  perro.olvidar("tocar", ladrar)',
            "FIN FUNCION",
            'perro.cuando("tocar", ladrar)',
            'siesta.cuando("tocar", dormir)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Ladridos: 1"],
          explanation: "Después de siesta, ladrar ya no está en la lista y el segundo toque no hace nada. El error típico es creer que olvidar también borra la cuenta.",
          concept: "olvidar-funcion",
          requires: [...REACTS, "cambiar-pieza", "expresiones-aritmeticas"]
        },
        {
          kind: "fill_blank",
          id: "int-olvidar-2-e2",
          prompt: "Completá para que, después de tocar calma, la alarma no suene más:",
          codeTemplate: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Auto ajeno")',
            'alarma <- NUEVO pantalla.Boton("Alarma")',
            'calma <- NUEVO pantalla.Boton("Calma")',
            "ventana.agregar(alarma)",
            "ventana.agregar(calma)",
            "FUNCION sonar(evento)",
            '  ESCRIBIR "Uiuiui"',
            "FIN FUNCION",
            "FUNCION callar(evento) USA alarma",
            "  alarma.olvidar(___)",
            "FIN FUNCION",
            'alarma.cuando("tocar", sonar)',
            'calma.cuando("tocar", callar)',
            "ventana.abrir()"
          ],
          blanks: [{ options: ['"tocar", sonar', '"tocar", sonar()', "sonar"], correctIndex: 0 }],
          explanation: "olvidar necesita el evento y el nombre de la función, igual que cuando. El error típico es dar solo la función, sin decir de qué evento sacarla.",
          concept: "olvidar-funcion",
          requires: [...REACTS, "escribir-salida"]
        },
        {
          kind: "mc",
          id: "int-olvidar-2-e3",
          prompt: "En un botón, gritar está registrada solo para \"tocar\". El programa hace boton.olvidar(\"acercar\", gritar). ¿Qué pasa?",
          options: [
            "Se olvida para todos los eventos",
            "No pasa nada y el programa sigue",
            "Se borra la función gritar",
            "Falla: ahí no estaba registrada"
          ],
          correctIndex: 3,
          explanation: "Cada evento tiene su lista, y en la de \"acercar\" ese nombre no está. El error típico es creer que alcanza con decir la función.",
          concept: "olvidar-funcion",
          requires: ["mensaje", "registrar-funcion", "evento-acercar"]
        },
        {
          kind: "mc",
          id: "int-olvidar-2-e4",
          prompt: "Un botón tiene registradas sumar y brillar para \"tocar\". El programa olvida sumar. ¿Qué corre en el próximo toque?",
          options: [
            "Ninguna de las dos",
            "Las dos, por última vez",
            "Solamente brillar",
            "Solamente sumar"
          ],
          correctIndex: 2,
          explanation: "Se saca un solo nombre, y el resto de la lista queda igual. El error típico es pensar que olvidar vacía la lista.",
          concept: "olvidar-funcion",
          requires: ["registrar-funcion", "varias-registradas"]
        }
      ]
    },
    {
      id: "int-olvidar-3",
      title: "Un viejo conocido",
      summary: "Registrar y avisar es el patrón Observador, que ya viste.",
      cards: [
        {
          title: "Un avisador hecho a mano",
          text: "Acá no hay ventana. Un Avisador guarda funciones en una lista y después las llama a todas. ¿Qué va a escribir, y en qué orden? ¿A qué se parece?",
          tryIt: {
            code: [
              "CLASE Avisador",
              "  registradas <- []",
              "  ACCION registrar(quien)",
              "    AGREGAR(registradas, quien)",
              "  FIN ACCION",
              "  ACCION avisar(dato)",
              "    PARA i <- 1 HASTA LONGITUD(registradas) HACER",
              "      llamar <- registradas[i]",
              "      llamar(dato)",
              "    FIN PARA",
              "  FIN ACCION",
              "FIN CLASE",
              "FUNCION ladrar(dato)",
              '  ESCRIBIR "Guau, ", dato',
              "FIN FUNCION",
              "FUNCION maullar(dato)",
              '  ESCRIBIR "Miau, ", dato',
              "FIN FUNCION",
              "INICIO",
              "  timbre <- NUEVO Avisador()",
              "  timbre.registrar(ladrar)",
              "  timbre.registrar(maullar)",
              '  timbre.avisar("hay alguien")',
              "FIN"
            ],
            hint: "registradas[i] es una función: se le pone un nombre y se la llama."
          },
          teaches: ["avisador-propio"]
        },
        {
          title: "Era el Observador",
          text: "Es el patrón que ya viste. La pieza es la observada. cuando es anotarse, olvidar es darse de baja, y avisar es recorrer la lista. Un botón hace por dentro lo mismo que tu Avisador.",
          visual: "observer-notify",
          teaches: ["pieza-observada"]
        },
        {
          title: "El dato que se reparte",
          text: "avisar le da el mismo dato a cada función. En una ventana, ese dato es el evento. Por eso toda función registrada tiene que recibir uno.",
          teaches: ["avisador-propio"]
        },
        {
          title: "Cómo se dice en JavaScript",
          text: "Registrar es boton.addEventListener(\"click\", saludar). Olvidar es boton.removeEventListener(\"click\", saludar). Son las mismas tres partes que acá: quién, qué evento y qué función. Esto se lee; acá no corre.",
          teaches: ["olvidar-en-javascript"]
        }
      ],
      soundscape: "network",
      difficulty: 443,
      exercises: [
        {
          kind: "mc",
          id: "int-olvidar-3-e1",
          prompt: "En el patrón Observador, alguien anotado se da de baja y no recibe más avisos. Con las piezas de una ventana, ¿qué acción hace eso?",
          options: ["olvidar", "cuando", "agregar", "abrir"],
          correctIndex: 0,
          explanation: "olvidar saca a la función de la lista, que es darse de baja. El error típico es confundirla con cuando, que es anotarse.",
          concept: "pieza-observada",
          requires: ["observador", "observador-baja", "olvidar-funcion"]
        },
        {
          kind: "fill_blank",
          id: "int-olvidar-3-e2",
          prompt: "Completá para que el Avisador llame a cada función de su lista:",
          codeTemplate: [
            "CLASE Avisador",
            "  registradas <- []",
            "  ACCION registrar(quien)",
            "    AGREGAR(registradas, quien)",
            "  FIN ACCION",
            "  ACCION avisar(dato)",
            "    PARA i <- 1 HASTA LONGITUD(registradas) HACER",
            "      llamar <- ___",
            "      llamar(dato)",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION festejar(dato)",
            '  ESCRIBIR "Viva ", dato',
            "FIN FUNCION",
            "INICIO",
            "  radio <- NUEVO Avisador()",
            "  radio.registrar(festejar)",
            '  radio.avisar("el feriado")',
            "FIN"
          ],
          blanks: [{ options: ["registradas", "registradas[i]", "i"], correctIndex: 1 }],
          explanation: "En cada vuelta se toma la función de esa posición y se la llama. El error típico es tomar la lista entera, que no se puede llamar.",
          concept: "avisador-propio",
          requires: NOTIFIER
        },
        {
          kind: "predict_output",
          id: "int-olvidar-3-e3",
          prompt: "Fijate en qué momento se registra saludar. ¿Qué muestra el programa?",
          code: [
            "CLASE Avisador",
            "  registradas <- []",
            "  ACCION registrar(quien)",
            "    AGREGAR(registradas, quien)",
            "  FIN ACCION",
            "  ACCION avisar(dato)",
            "    PARA i <- 1 HASTA LONGITUD(registradas) HACER",
            "      llamar <- registradas[i]",
            "      llamar(dato)",
            "    FIN PARA",
            "  FIN ACCION",
            "FIN CLASE",
            "FUNCION saludar(dato)",
            '  ESCRIBIR "Llegó ", dato',
            "FIN FUNCION",
            "INICIO",
            "  puerta <- NUEVO Avisador()",
            '  puerta.avisar("Ana")',
            "  puerta.registrar(saludar)",
            '  puerta.avisar("Beto")',
            "FIN"
          ],
          acceptedOutputs: ["Llegó Beto"],
          explanation: "Cuando llegó Ana la lista estaba vacía, y a nadie se le avisó. El error típico es creer que quien se registra tarde recibe los avisos viejos.",
          concept: "avisador-propio",
          requires: NOTIFIER
        },
        {
          kind: "mc",
          id: "int-olvidar-3-e4",
          prompt: "En un programa de JavaScript dice puerta.removeEventListener(\"click\", sonar). ¿Cómo se escribe lo mismo en este curso?",
          options: [
            'puerta.cuando("tocar", sonar)',
            'puerta.olvidar("tocar", sonar())',
            'puerta.olvidar("click", sonar)',
            'puerta.olvidar("tocar", sonar)'
          ],
          correctIndex: 3,
          explanation: "remove es sacar, y \"click\" acá se llama \"tocar\". El error típico es traducir la acción y dejar el nombre del evento en inglés.",
          concept: "olvidar-en-javascript",
          requires: ["mensaje", "registrar-funcion", "olvidar-funcion"]
        }
      ]
    },
    {
      id: "int-olvidar-4",
      title: "Una le deja el lugar a otra",
      summary: "Una función puede olvidarse a sí misma y registrar a la que sigue.",
      cards: [
        {
          title: "El vecino del ascensor",
          text: "Saludá dos veces a este vecino. El botón es siempre el mismo y no hay ningún SI. ¿Por qué contesta distinto?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Ascensor")',
              'aviso <- NUEVO pantalla.Texto("Subió un vecino")',
              'vecino <- NUEVO pantalla.Boton("Saludar")',
              "ventana.agregar(aviso)",
              "ventana.agregar(vecino)",
              "FUNCION presentarse(evento) USA vecino, aviso",
              '  aviso.texto <- "Hola, soy del cuarto B"',
              '  vecino.olvidar("tocar", presentarse)',
              '  vecino.cuando("tocar", cortar)',
              "FIN FUNCION",
              "FUNCION cortar(evento) USA aviso",
              '  aviso.texto <- "Sí, ya me dijiste"',
              "FIN FUNCION",
              'vecino.cuando("tocar", presentarse)',
              "ventana.abrir()"
            ],
            hint: "Después hacé que al tercer toque se presente otra vez."
          },
          teaches: ["relevo-funciones"]
        },
        {
          title: "Un relevo",
          text: "Mientras corre, una función puede sacarse a sí misma de la lista y registrar a otra. Es un relevo: la que termina su parte le deja el lugar a la que sigue.",
          teaches: ["relevo-funciones"]
        },
        {
          title: "Vale desde el próximo toque",
          text: "La que entra no corre en ese mismo toque. Cada toque llama a las que estaban en la lista cuando empezó. Por eso la primera vez se ve solo la presentación.",
          teaches: ["relevo-funciones"]
        },
        {
          title: "El que no se va",
          text: "Si registrás a la nueva y no olvidás a la vieja, quedan las dos en la lista y corren las dos. Muchos relevos rotos son eso: alguien que no se fue.",
          teaches: ["relevo-funciones"]
        }
      ],
      soundscape: "machine",
      difficulty: 444,
      exercises: [
        {
          kind: "predict_output",
          id: "int-olvidar-4-e1",
          prompt: "Alguien toca el gato dos veces. ¿Qué dice aviso?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Gato traicionero")',
            'aviso <- NUEVO pantalla.Texto("Duerme")',
            'gato <- NUEVO pantalla.Boton("Acariciar")',
            "ventana.agregar(aviso)",
            "ventana.agregar(gato)",
            "FUNCION ronronear(evento) USA gato, aviso",
            '  aviso.texto <- "Ronronea"',
            '  gato.olvidar("tocar", ronronear)',
            '  gato.cuando("tocar", arañar)',
            "FIN FUNCION",
            "FUNCION arañar(evento) USA aviso",
            '  aviso.texto <- "Araña"',
            "FIN FUNCION",
            'gato.cuando("tocar", ronronear)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Araña"],
          explanation: "El primer toque deja a arañar en la lista, y el segundo la llama. El error típico es repetir la primera respuesta, como si la lista no cambiara.",
          concept: "relevo-funciones",
          requires: [...REACTS, "cambiar-pieza", "olvidar-funcion"]
        },
        {
          kind: "mc",
          id: "int-olvidar-4-e2",
          prompt: "Un botón tiene registrada saludar. En el primer toque, saludar registra a despedir y no se olvida a sí misma. ¿Qué corre en el segundo toque?",
          options: [
            "Solamente despedir",
            "Solamente saludar",
            "Saludar y después despedir",
            "Despedir y después saludar"
          ],
          correctIndex: 2,
          explanation: "saludar sigue primera en la lista y despedir quedó al final. El error típico es creer que registrar a una nueva saca a la anterior.",
          concept: "relevo-funciones",
          requires: ["registrar-funcion", "varias-registradas", "olvidar-funcion"]
        },
        {
          kind: "write_code",
          id: "int-olvidar-4-e3",
          prompt: "Terminá la lámpara. Cada toque escribe un solo renglón: el primero, \"Prendida\"; el segundo, \"Apagada\"; y así siempre. Usá dos funciones que se dejan el lugar: prender y apagar.",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Lámpara")',
            'lampara <- NUEVO pantalla.Boton("💡")',
            "ventana.agregar(lampara)",
            "FUNCION prender(evento) USA lampara",
            '  ESCRIBIR "Prendida"',
            "FIN FUNCION",
            "FUNCION apagar(evento) USA lampara",
            '  ESCRIBIR "Apagada"',
            "FIN FUNCION",
            'lampara.cuando("tocar", prender)',
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { see: { "@window": { output: ["Prendida"] } } },
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { see: { "@window": { output: ["Prendida", "Apagada"] } } }
              ]
            },
            {
              steps: [
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { send: { type: "touch", piece: "lampara", x: 5, y: 5 } },
                { see: { "@window": { output: ["Prendida", "Apagada", "Prendida", "Apagada", "Prendida"] } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Lámpara")',
            'lampara <- NUEVO pantalla.Boton("💡")',
            "ventana.agregar(lampara)",
            "FUNCION prender(evento) USA lampara",
            '  ESCRIBIR "Prendida"',
            '  lampara.olvidar("tocar", prender)',
            '  lampara.cuando("tocar", apagar)',
            "FIN FUNCION",
            "FUNCION apagar(evento) USA lampara",
            '  ESCRIBIR "Apagada"',
            '  lampara.olvidar("tocar", apagar)',
            '  lampara.cuando("tocar", prender)',
            "FIN FUNCION",
            'lampara.cuando("tocar", prender)',
            "ventana.abrir()"
          ],
          explanation: "Cada función se olvida a sí misma y registra a la otra. El error típico es registrar sin olvidar: las dos quedan en la lista y salen dos renglones.",
          concept: "relevo-funciones",
          requires: [...REACTS, "escribir-salida", "olvidar-funcion"]
        }
      ]
    },
    {
      id: "int-olvidar-5",
      title: "El botón que renuncia",
      summary: "Cuando una función terminó su trabajo, se la olvida.",
      cards: [
        {
          title: "La ventana también olvida",
          text: "Acá la que olvida es la ventana. Al quinto segundo saca de su lista a contar, y el aviso queda quieto. ¿Qué diría a los seis si le borrás esa línea?",
          tryIt: {
            code: [
              "IMPORTAR pantalla",
              'ventana <- NUEVO pantalla.Ventana("Torta")',
              'aviso <- NUEVO pantalla.Texto("Faltan 5")',
              "ventana.agregar(aviso)",
              "FUNCION contar(evento) USA aviso, ventana",
              '  aviso.texto <- "Faltan " + (5 - evento.segundos)',
              "  SI evento.segundos == 5 ENTONCES",
              '    aviso.texto <- "¡A comer!"',
              '    ventana.olvidar("segundo", contar)',
              "  FIN SI",
              "FIN FUNCION",
              'ventana.cuando("segundo", contar)',
              "ventana.abrir()"
            ],
            hint: "Probalo con esa línea y sin esa línea."
          },
          teaches: ["olvidar-al-terminar"]
        },
        {
          title: "El trabajo terminado",
          text: "También podrías dejarla registrada y preguntar cada vez si ya terminó. Anda, pero corre para no hacer nada, y un día alguien se olvida de preguntar. Si terminó, que se vaya.",
          teaches: ["olvidar-al-terminar"]
        },
        {
          title: "El plan",
          text: "Vas a hacer un botón que a los tres toques renuncia. Tiene que contar los toques, avisar y, al tercero, olvidar su propia función. Después lo pueden tocar mil veces: no contesta.",
          teaches: ["olvidar-al-terminar"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 445,
      exercises: [
        {
          kind: "predict_output",
          id: "int-olvidar-5-e1",
          prompt: "¿Qué dice horno a los siete segundos de abrir la ventana?",
          code: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Pizza")',
            'horno <- NUEVO pantalla.Texto("Frío")',
            "ventana.agregar(horno)",
            "FUNCION cocinar(evento) USA horno, ventana",
            '  horno.texto <- "Minuto " + evento.segundos',
            "  SI evento.segundos == 4 ENTONCES",
            '    ventana.olvidar("segundo", cocinar)',
            "  FIN SI",
            "FIN FUNCION",
            'ventana.cuando("segundo", cocinar)',
            "ventana.abrir()"
          ],
          acceptedOutputs: ["Minuto 4"],
          explanation: "En el cuarto segundo cambia el texto y se olvida, así que ahí queda. El error típico es responder \"Minuto 7\", como si siguiera registrada.",
          concept: "olvidar-al-terminar",
          requires: [
            ...REACTS,
            "cambiar-pieza",
            "olvidar-funcion",
            "evento-segundo",
            "evento-datos",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        },
        {
          kind: "mc",
          id: "int-olvidar-5-e2",
          prompt: "Un botón tiene que contestar tres toques y después no contestar más. Su función cuenta los toques. ¿Dónde va la línea con olvidar?",
          options: [
            "Al final del programa, después de abrir la ventana",
            "En la función, adentro del SI que pregunta por 3",
            "En la función, como última línea de cada toque",
            "Antes de registrar la función por primera vez"
          ],
          correctIndex: 1,
          explanation: "Se olvida justo cuando termina el trabajo, y eso se sabe contando. El error típico es ponerla suelta en la función: se va en el primer toque.",
          concept: "olvidar-al-terminar",
          requires: ["olvidar-funcion", "registrar-funcion", "condicion-si"]
        },
        {
          kind: "write_code",
          id: "int-olvidar-5-e3",
          prompt: "Terminá el botón que renuncia. Con los dos primeros toques a boton, aviso dice \"Van 1\" y \"Van 2\". Con el tercero dice \"Renuncio\", y boton no cambia nada nunca más. El botón callar ya está hecho.",
          starter: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Empleado del mes")',
            'aviso <- NUEVO pantalla.Texto("Hola")',
            'boton <- NUEVO pantalla.Boton("Pedir algo")',
            'callar <- NUEVO pantalla.Boton("Silencio")',
            "ventana.agregar(aviso)",
            "ventana.agregar(boton)",
            "ventana.agregar(callar)",
            "FUNCION silenciar(evento) USA aviso",
            '  aviso.texto <- "Silencio"',
            "FIN FUNCION",
            'callar.cuando("tocar", silenciar)',
            "",
            "ventana.abrir()"
          ],
          scenes: [
            {
              steps: [
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 1" } } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 2" } } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Renuncio" } } },
                { send: { type: "touch", piece: "callar", x: 5, y: 5 } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Silencio" } } }
              ]
            },
            {
              steps: [
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { send: { type: "touch", piece: "callar", x: 5, y: 5 } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Van 2" } } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { send: { type: "touch", piece: "boton", x: 5, y: 5 } },
                { see: { aviso: { text: "Renuncio" } } }
              ]
            }
          ],
          solution: [
            "IMPORTAR pantalla",
            'ventana <- NUEVO pantalla.Ventana("Empleado del mes")',
            'aviso <- NUEVO pantalla.Texto("Hola")',
            'boton <- NUEVO pantalla.Boton("Pedir algo")',
            'callar <- NUEVO pantalla.Boton("Silencio")',
            "ventana.agregar(aviso)",
            "ventana.agregar(boton)",
            "ventana.agregar(callar)",
            "FUNCION silenciar(evento) USA aviso",
            '  aviso.texto <- "Silencio"',
            "FIN FUNCION",
            'callar.cuando("tocar", silenciar)',
            "toques <- 0",
            "FUNCION pedir(evento) USA toques, aviso, boton",
            "  toques <- toques + 1",
            '  aviso.texto <- "Van " + toques',
            "  SI toques == 3 ENTONCES",
            '    aviso.texto <- "Renuncio"',
            '    boton.olvidar("tocar", pedir)',
            "  FIN SI",
            "FIN FUNCION",
            'boton.cuando("tocar", pedir)',
            "ventana.abrir()"
          ],
          explanation: "La cuenta vive afuera de la función, y en el tercer toque la función se olvida a sí misma. El error típico es cambiar solo el texto: el cuarto toque vuelve a contestar.",
          concept: "olvidar-al-terminar",
          requires: [
            ...REACTS,
            "cambiar-pieza",
            "olvidar-funcion",
            "condicion-si",
            "comparaciones",
            "expresiones-aritmeticas"
          ]
        }
      ]
    }
  ]
};
