import type { Topic } from "@learn/shared";

/** Estado */
export const patEstado: Topic = {
  id: "pat-estado",
  title: "Estado",
  description: "Que un objeto se comporte distinto según cómo está.",
  lessons: [
    {
      id: "pat-estado-1",
      title: "Según el día",
      summary: "Un objeto con estados responde distinto al mismo mensaje.",
      cards: [
        {
          title: "El molinete",
          text: "Lo empujás cerrado y no gira. Ponés una moneda, lo empujás y pasás. El mismo empujón, otra respuesta. En inglés, State.",
          visual: "state-switch",
          teaches: ["patron-estado"]
        },
        {
          title: "Los dibujabas en requerimientos",
          text: "Creado, pagado, enviado, con sus flechas. Este patrón convierte ese dibujo en clases: una por cada estado.",
          teaches: ["patron-estado"]
        },
        {
          title: "Qué va en cada una",
          text: "Cada clase dice qué se hace en ese estado y, muchas veces, a cuál se pasa. El objeto solo recuerda en cuál está.",
          teaches: ["patron-estado"]
        }
      ],
      soundscape: "engine",
      difficulty: 386,
      exercises: [
        {
          kind: "mc",
          id: "pat-estado-1-e1",
          prompt: "Un reproductor recibe \"tocar el botón\". En pausa arranca; sonando, se detiene. ¿Qué cambia entre un caso y otro?",
          options: [
            "El estado en que está",
            "El botón que se toca",
            "La clase del reproductor",
            "El mensaje que recibe"
          ],
          correctIndex: 0,
          explanation: "El mensaje es el mismo. El error típico es agregar dos botones para algo que decide el estado.",
          concept: "patron-estado",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-estado-1-e2",
          prompt: "¿Qué va en la clase de un estado?",
          options: [
            "Los datos de todos los estados",
            "Qué se hace ahí y a cuál se pasa",
            "El dibujo de la pantalla",
            "La lista de quienes usan el objeto"
          ],
          correctIndex: 1,
          explanation: "Cada una se ocupa de lo suyo. El error típico es dejar los cambios de estado regados por el programa.",
          concept: "patron-estado",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-estado-1-e3",
          prompt: "Completá la respuesta que depende del estado:",
          codeTemplate: [
            "Cajero sin tarjeta + \"retirar\": pide la tarjeta",
            "Cajero con tarjeta + \"retirar\": ___"
          ],
          blanks: [
            {
              options: ["pide la tarjeta", "apaga la pantalla", "pide el monto"],
              correctIndex: 2
            }
          ],
          explanation: "El mismo mensaje, otra respuesta. El error típico es responder siempre igual y pedir la tarjeta que ya está puesta.",
          concept: "patron-estado",
          requires: []
        }
      ]
    },
    {
      id: "pat-estado-2",
      title: "En código",
      summary: "El objeto le pasa el mensaje a su estado actual.",
      cards: [
        {
          title: "Delegar",
          text: "El molinete no pregunta \"¿cómo estoy?\". Le pasa el empujón a su estado, y ese contesta.",
          visual: "state-switch",
          teaches: ["estado-codigo"]
        },
        {
          title: "Dos estados",
          text: "moneda() reemplaza la pieza. Después, empujar() contesta otra cosa. Acá el cambio lo hace Molinete; más adelante lo va a decidir cada estado.",
          code: [
            "CLASE Cerrado",
            "  ACCION empujar()",
            "    RETORNAR \"primero pagá\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Abierto",
            "  ACCION empujar()",
            "    RETORNAR \"adelante\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Molinete",
            "  estado <- NUEVO Cerrado()",
            "  ACCION moneda()",
            "    estado <- NUEVO Abierto()",
            "  FIN ACCION",
            "  ACCION empujar()",
            "    RETORNAR estado.empujar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  m <- NUEVO Molinete()",
            "  m.moneda()",
            "  ESCRIBIR m.empujar()",
            "FIN"
          ],
          output: ["adelante"],
          teaches: ["estado-codigo"]
        },
        {
          title: "Ningún SI",
          text: "No hay un solo SI preguntando el estado. La pregunta desapareció: la responde la pieza que está puesta.",
          teaches: ["estado-codigo"]
        }
      ],
      soundscape: "machine",
      difficulty: 387,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-estado-2-e1",
          prompt: "La puerta arranca con llave. ¿Qué muestra?",
          code: [
            "CLASE ConLlave",
            "  ACCION abrir()",
            "    RETORNAR \"trabada\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE SinLlave",
            "  ACCION abrir()",
            "    RETORNAR \"abierta\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Puerta",
            "  estado <- NUEVO ConLlave()",
            "  ACCION girarLlave()",
            "    estado <- NUEVO SinLlave()",
            "  FIN ACCION",
            "  ACCION abrir()",
            "    RETORNAR estado.abrir()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  p <- NUEVO Puerta()",
            "  a <- p.abrir()",
            "  p.girarLlave()",
            "  ESCRIBIR a, \" \", p.abrir()",
            "FIN"
          ],
          acceptedOutputs: ["trabada abierta"],
          explanation: "El primer intento fue antes de girar la llave. El error típico es aplicar el estado final a los dos.",
          concept: "estado-codigo",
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
          kind: "fill_blank",
          id: "pat-estado-2-e2",
          prompt: "Completá para que la lámpara quede prendida:",
          codeTemplate: [
            "CLASE Apagada",
            "  ACCION ver()",
            "    RETORNAR \"oscuro\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Prendida",
            "  ACCION ver()",
            "    RETORNAR \"luz\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Lampara",
            "  estado <- NUEVO Apagada()",
            "  ACCION tocar()",
            "    estado <- ___",
            "  FIN ACCION",
            "  ACCION ver()",
            "    RETORNAR estado.ver()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  l <- NUEVO Lampara()",
            "  l.tocar()",
            "  ESCRIBIR l.ver()",
            "FIN"
          ],
          blanks: [
            {
              options: ["NUEVO Apagada()", "NUEVO Prendida()", "\"luz\""],
              correctIndex: 1
            }
          ],
          explanation: "Se cambia la pieza por otro estado. El error típico es guardar el texto, que no sabe responder ver().",
          concept: "estado-codigo",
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
          id: "pat-estado-2-e3",
          prompt: "En el patrón estado, ¿qué hace el objeto principal cuando le llega un mensaje?",
          options: [
            "Pregunta por cada estado con un SI",
            "Crea todos los estados otra vez",
            "Lo guarda para más tarde",
            "Se lo pasa a su estado actual"
          ],
          correctIndex: 3,
          explanation: "La pieza puesta sabe qué contestar. El error típico es volver a preguntar \"¿cómo estoy?\" en cada acción.",
          concept: "estado-codigo",
          requires: ["condicion-si"]
        }
      ]
    },
    {
      id: "pat-estado-3",
      title: "Pasar de uno a otro",
      summary: "Los cambios de estado permitidos son parte del diseño.",
      cards: [
        {
          title: "Las flechas",
          text: "Creado puede pasar a pagado o a cancelado. Enviado no puede volver a creado. Lo que no tiene flecha, no se puede.",
          visual: "order-states",
          teaches: ["estado-cambios", "estados"]
        },
        {
          title: "Cada estado dice qué sigue",
          text: "La acción avanzar() de cada estado devuelve el próximo. El último se devuelve a sí mismo.",
          code: [
            "CLASE Enviado",
            "  nombre <- \"enviado\"",
            "  ACCION avanzar()",
            "    RETORNAR ESTE",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pagado",
            "  nombre <- \"pagado\"",
            "  ACCION avanzar()",
            "    RETORNAR NUEVO Enviado()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  e <- NUEVO Pagado()",
            "  e <- e.avanzar()",
            "  e <- e.avanzar()",
            "  ESCRIBIR e.nombre",
            "FIN"
          ],
          output: ["enviado"],
          teaches: ["estado-cambios"]
        },
        {
          title: "Decir que no",
          text: "Pedir algo que el estado no permite no debería romper todo. Se responde con claridad: \"un pedido enviado no se puede cancelar\".",
          teaches: ["estado-cambios"]
        }
      ],
      soundscape: "network",
      difficulty: 388,
      exercises: [
        {
          kind: "predict_output",
          id: "pat-estado-3-e1",
          prompt: "El semáforo avanza cuatro veces desde verde. ¿Qué muestra?",
          code: [
            "INICIO",
            "  sigue <- MAPA()",
            "  PONER(sigue, \"verde\", \"amarillo\")",
            "  PONER(sigue, \"amarillo\", \"rojo\")",
            "  PONER(sigue, \"rojo\", \"verde\")",
            "  luz <- \"verde\"",
            "  PARA i <- 1 HASTA 4 HACER",
            "    luz <- OBTENER(sigue, luz)",
            "  FIN PARA",
            "  ESCRIBIR luz",
            "FIN"
          ],
          acceptedOutputs: ["amarillo"],
          explanation: "A los tres cambios vuelve a verde, y el cuarto lo lleva a amarillo. El error típico es contar la luz de partida como un cambio.",
          concept: "estado-cambios",
          requires: [
            "mapa",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "para-bucle"
          ]
        },
        {
          kind: "mc",
          id: "pat-estado-3-e2",
          prompt: "Alguien pide cancelar un pedido ya enviado y no hay flecha para eso. ¿Qué conviene?",
          options: [
            "Responder que ya no se puede",
            "Cancelarlo igual sin avisar",
            "Volverlo a creado y cancelarlo",
            "Borrar el pedido"
          ],
          correctIndex: 0,
          explanation: "La regla se dice con claridad y nada se rompe. El error típico es buscar un atajo y dejar un paquete viajando sin pedido.",
          concept: "estado-cambios",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-estado-3-e3",
          prompt: "Completá a qué estado pasa:",
          codeTemplate: [
            "borrador, al enviarlo a revisión: en revisión",
            "en revisión, al aprobarlo: publicado",
            "en revisión, al rechazarlo: ___"
          ],
          blanks: [
            {
              options: ["borrador", "publicado", "en revisión"],
              correctIndex: 0
            }
          ],
          explanation: "Vuelve para corregirse. El error típico es dejarlo en revisión, donde nadie lo va a tocar.",
          concept: "estado-cambios",
          requires: []
        }
      ]
    },
    {
      id: "pat-estado-4",
      title: "Contra la escalera",
      summary: "Con muchos estados, los SI se repiten en cada acción.",
      cards: [
        {
          title: "El mismo SI en todos lados",
          text: "cancelar(), pagar(), enviar(): las tres preguntan \"¿creado? ¿pagado? ¿enviado?\". Con un estado nuevo hay que tocar las tres.",
          teaches: ["estado-sin-si"]
        },
        {
          title: "Dar vuelta la tabla",
          text: "En vez de agrupar por acción, se agrupa por estado. Todo lo de \"enviado\" queda junto en su clase.",
          visual: "state-switch",
          teaches: ["estado-sin-si"]
        },
        {
          title: "Con dos, no",
          text: "Prendido y apagado se resuelven con un verdadero o falso. El patrón se paga cuando hay varios estados y varias acciones que dependen de ellos.",
          teaches: ["estado-sin-si"]
        }
      ],
      soundscape: "terminal",
      difficulty: 389,
      exercises: [
        {
          kind: "mc",
          id: "pat-estado-4-e1",
          prompt: "Hay 4 estados y 5 acciones, y cada acción pregunta por los 4. ¿Cuántas respuestas distintas hay que escribir?",
          options: ["9", "4", "20", "5"],
          correctIndex: 2,
          explanation: "Son 5 acciones por 4 estados. El error típico es sumar y creer que son pocas: por eso conviene ordenarlas por estado.",
          concept: "estado-sin-si",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-estado-4-e2",
          prompt: "Un pedido usa el patrón estado y se agrega \"devuelto\". ¿Qué se escribe?",
          options: [
            "Un SI nuevo en cada acción",
            "Todas las clases otra vez",
            "Nada, aparece solo",
            "Una clase con sus respuestas"
          ],
          correctIndex: 3,
          explanation: "Lo de \"devuelto\" queda junto. El error típico es olvidar además la flecha que lleva hasta él.",
          concept: "estado-sin-si",
          requires: ["condicion-si"]
        },
        {
          kind: "fill_blank",
          id: "pat-estado-4-e3",
          prompt: "Completá cuándo NO hace falta el patrón estado:",
          codeTemplate: [
            "Cinco estados, seis acciones: conviene",
            "Prendido o apagado, una acción: ___"
          ],
          blanks: [
            {
              options: [
                "hacen falta dos clases",
                "conviene igual",
                "alcanza un verdadero o falso"
              ],
              correctIndex: 2
            }
          ],
          explanation: "Es un solo dato con dos valores. El error típico es crear clases para algo que se lee en una línea.",
          concept: "estado-sin-si",
          requires: ["operadores-logicos"]
        }
      ]
    },
    {
      id: "pat-estado-5",
      title: "¿Estado o estrategia?",
      summary: "Se escriben casi igual, pero responden a preguntas distintas.",
      cards: [
        {
          title: "La misma forma",
          text: "Los dos son un hueco con una pieza que se cambia. La diferencia es quién la cambia y por qué.",
          visual: "strategy-swap",
          teaches: ["estado-o-estrategia"]
        },
        {
          title: "La pregunta que separa",
          text: "Estrategia: ¿cómo quiero hacerlo? La elige alguien de afuera. Estado: ¿en qué momento está? Cambia por lo que va pasando.",
          teaches: ["estado-o-estrategia"]
        },
        {
          title: "Se conocen o no",
          text: "Un estado suele saber cuál sigue. Una estrategia no sabe que existen las otras.",
          teaches: ["estado-o-estrategia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 390,
      exercises: [
        {
          kind: "mc",
          id: "pat-estado-5-e1",
          prompt: "El usuario elige si las fotos se ordenan por fecha o por nombre. ¿Qué es?",
          options: ["Estado", "Estrategia", "Observador", "Decorador"],
          correctIndex: 1,
          explanation: "Son dos formas de hacer lo mismo y las elige alguien. El error típico es llamarlo estado porque la pantalla cambia.",
          concept: "estado-o-estrategia",
          requires: []
        },
        {
          kind: "mc",
          id: "pat-estado-5-e2",
          prompt: "Una descarga pasa sola de \"esperando\" a \"bajando\" y a \"lista\". ¿Qué es?",
          options: ["Estrategia", "Fábrica", "Estado", "Fachada"],
          correctIndex: 2,
          explanation: "Cambia por lo que le va pasando. El error típico es verlo como tres formas de descargar.",
          concept: "estado-o-estrategia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "pat-estado-5-e3",
          prompt: "Completá qué patrón es según por qué cambia la pieza:",
          codeTemplate: [
            "Lo elige alguien de afuera: estrategia",
            "Cambia por lo que va pasando: ___"
          ],
          blanks: [
            {
              options: ["estrategia", "estado", "comando"],
              correctIndex: 1
            }
          ],
          explanation: "El propio recorrido lo mueve. El error típico es decidir por la forma del código, que es la misma.",
          concept: "estado-o-estrategia",
          requires: []
        },
        {
          kind: "write_code",
          id: "pat-estado-5-e4",
          prompt: "Encendida ya está. Escribí la clase Apagada: tocar() devuelve un estado Encendida nuevo y texto() devuelve apagada.",
          starter: [
            "CLASE Encendida",
            "  ACCION tocar()",
            "    RETORNAR NUEVO Apagada()",
            "  FIN ACCION",
            "  ACCION texto()",
            "    RETORNAR \"encendida\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  luz <- NUEVO Apagada()",
            "  LEER veces",
            "  PARA i <- 1 HASTA veces HACER",
            "    luz <- luz.tocar()",
            "  FIN PARA",
            "  ESCRIBIR luz.texto()",
            "FIN"
          ],
          mustUse: ["CLASE", "NUEVO"],
          tests: [
            { inputs: ["1"], output: ["encendida"] },
            { inputs: ["2"], output: ["apagada"] },
            { inputs: ["0"], output: ["apagada"] }
          ],
          solution: [
            "CLASE Encendida",
            "  ACCION tocar()",
            "    RETORNAR NUEVO Apagada()",
            "  FIN ACCION",
            "  ACCION texto()",
            "    RETORNAR \"encendida\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Apagada",
            "  ACCION tocar()",
            "    RETORNAR NUEVO Encendida()",
            "  FIN ACCION",
            "  ACCION texto()",
            "    RETORNAR \"apagada\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  luz <- NUEVO Apagada()",
            "  LEER veces",
            "  PARA i <- 1 HASTA veces HACER",
            "    luz <- luz.tocar()",
            "  FIN PARA",
            "  ESCRIBIR luz.texto()",
            "FIN"
          ],
          explanation: "Cada estado sabe cuál sigue, sin preguntar con SI. El error típico es que Apagada se devuelva a sí misma y nunca prenda.",
          concept: "estado-codigo",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "condicion-si", "para-bucle", "retornar", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
