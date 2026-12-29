import type { Topic } from "@learn/shared";

/** Depender de contratos */
export const arqDepender: Topic = {
  id: "arq-depender",
  title: "Depender de contratos",
  description: "Que las reglas no conozcan los detalles.",
  lessons: [
    {
      id: "arq-depender-1",
      title: "Dar vuelta la flecha",
      summary: "Las reglas dicen qué necesitan; los detalles se adaptan.",
      cards: [
        {
          title: "Quién manda",
          text: "Un comercio no cambia sus reglas porque cambió la marca de la caja registradora. Con el código debería pasar lo mismo.",
          visual: "invert-dependency",
          teaches: ["invertir-dependencia"]
        },
        {
          title: "Con un contrato en el medio",
          text: "Pedidos no nombra a ninguna base: pide un Guardador. La base se escribe para cumplir ese contrato. La flecha del detalle ahora apunta hacia las reglas.",
          code: [
            "CONTRATO Guardador",
            "  ACCION guardar(dato)",
            "FIN CONTRATO",
            "CLASE EnDisco CUMPLE Guardador",
            "  ACCION guardar(dato)",
            "    RETORNAR \"disco: \" + dato",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pedidos",
            "  ACCION cerrar(guardador)",
            "    RETORNAR guardador.guardar(\"pedido 1\")",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  pedidos <- NUEVO Pedidos()",
            "  ESCRIBIR pedidos.cerrar(NUEVO EnDisco())",
            "FIN"
          ],
          output: ["disco: pedido 1"],
          teaches: ["invertir-dependencia"]
        },
        {
          title: "Se llama inversión de dependencias",
          text: "El contrato lo escribe quien lo necesita, con sus palabras: \"guardar un pedido\". No \"abrir la tabla 4\", que es cosa del detalle.",
          teaches: ["invertir-dependencia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 466,
      exercises: [
        {
          kind: "mc",
          id: "arq-depender-1-e1",
          prompt: "El módulo de pedidos necesita mandar avisos. ¿De qué conviene que dependa?",
          options: [
            "De la empresa de mensajes que se usa hoy",
            "Del teléfono de cada cliente",
            "De un contrato \"avisar\"",
            "De ninguno: que no avise"
          ],
          correctIndex: 2,
          explanation: "Si cambia la empresa, pedidos queda igual. El error típico es usar directamente al proveedor y quedar atado a él.",
          concept: "invertir-dependencia",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-depender-1-e2",
          prompt: "¿Quién decide qué dice el contrato?",
          options: [
            "Las reglas que lo necesitan",
            "El proveedor que lo cumple",
            "La base de datos",
            "El último que llegó al equipo"
          ],
          correctIndex: 0,
          explanation: "Se escribe con las palabras del negocio. El error típico es copiar las operaciones del proveedor, que es seguir atado con otro nombre.",
          concept: "invertir-dependencia",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-depender-1-e3",
          prompt: "Completá para que EnMemoria se pueda usar donde se pide un Guardador:",
          codeTemplate: [
            "CONTRATO Guardador",
            "  ACCION guardar(dato)",
            "FIN CONTRATO",
            "CLASE EnMemoria CUMPLE Guardador",
            "  ACCION ___(dato)",
            "    RETORNAR \"ok \" + dato",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  g <- NUEVO EnMemoria()",
            "  ESCRIBIR g.guardar(\"a\")",
            "FIN"
          ],
          blanks: [
            {
              options: ["guardar", "anotar", "escribir"],
              correctIndex: 0
            }
          ],
          explanation: "Para cumplir hay que ofrecer la acción con el mismo nombre. El error típico es usar otra palabra: el programa avisa que falta guardar.",
          concept: "invertir-dependencia",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "contrato",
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
      id: "arq-depender-2",
      title: "Recibir en vez de crear",
      summary: "Un objeto recibe lo que necesita en lugar de fabricarlo.",
      cards: [
        {
          title: "El enchufe y la lámpara",
          text: "Una lámpara con el foco soldado se tira entera cuando se quema. Con rosca, cambiás el foco. Recibir la pieza es la rosca.",
          visual: "composition-swap",
          teaches: ["inyeccion"]
        },
        {
          title: "Por el constructor",
          text: "Pedido no crea el aviso: se lo dan al nacer. Se llama inyección de dependencias, un nombre largo para algo simple.",
          code: [
            "CLASE Correo",
            "  ACCION avisar(t)",
            "    RETORNAR \"correo: \" + t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pedido",
            "  aviso",
            "  CONSTRUIR(unAviso)",
            "    aviso <- unAviso",
            "  FIN CONSTRUIR",
            "  ACCION cerrar()",
            "    RETORNAR aviso.avisar(\"listo\")",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  p <- NUEVO Pedido(NUEVO Correo())",
            "  ESCRIBIR p.cerrar()",
            "FIN"
          ],
          output: ["correo: listo"],
          teaches: ["inyeccion"]
        },
        {
          title: "Qué cambia",
          text: "Si adentro de Pedido dijera NUEVO Correo(), para usar mensajes habría que tocar Pedido. Así, se decide afuera.",
          teaches: ["inyeccion"]
        }
      ],
      soundscape: "machine",
      difficulty: 467,
      exercises: [
        {
          kind: "predict_output",
          id: "arq-depender-2-e1",
          prompt: "El informe recibe su impresora al crearse. ¿Qué muestra?",
          code: [
            "CLASE Papel",
            "  ACCION sacar(t)",
            "    RETORNAR \"papel \" + t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Pantalla",
            "  ACCION sacar(t)",
            "    RETORNAR \"pantalla \" + t",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Informe",
            "  salida",
            "  CONSTRUIR(s)",
            "    salida <- s",
            "  FIN CONSTRUIR",
            "  ACCION mostrar()",
            "    RETORNAR salida.sacar(\"ventas\")",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  i <- NUEVO Informe(NUEVO Pantalla())",
            "  ESCRIBIR i.mostrar()",
            "FIN"
          ],
          acceptedOutputs: ["pantalla ventas"],
          explanation: "Usa la pieza que recibió, que es Pantalla. El error típico es elegir la primera clase que aparece escrita.",
          concept: "inyeccion",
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
          id: "arq-depender-2-e2",
          prompt: "Una clase crea adentro su propia conexión a la base. ¿Qué se vuelve difícil?",
          options: [
            "Crear más de un objeto",
            "Usarla sin esa base",
            "Darle un nombre claro",
            "Leer sus datos privados"
          ],
          correctIndex: 1,
          explanation: "La pieza quedó soldada. El error típico es no notarlo hasta que hay que probarla o cambiar de base.",
          concept: "inyeccion",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-depender-2-e3",
          prompt: "Completá para que Alarma reciba su sirena desde afuera:",
          codeTemplate: [
            "CLASE Sirena",
            "  ACCION sonar()",
            "    RETORNAR \"uiuu\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Alarma",
            "  sonido",
            "  CONSTRUIR(s)",
            "    sonido <- ___",
            "  FIN CONSTRUIR",
            "  ACCION activar()",
            "    RETORNAR sonido.sonar()",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Alarma(NUEVO Sirena())",
            "  ESCRIBIR a.activar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["sonido", "\"uiuu\"", "s"],
              correctIndex: 2
            }
          ],
          explanation: "Se guarda la pieza que llegó por el constructor. El error típico es escribir el resultado a mano y no usar la sirena.",
          concept: "inyeccion",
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
        }
      ]
    },
    {
      id: "arq-depender-3",
      title: "Enchufes para el centro",
      summary: "Las reglas van en el centro y todo lo demás se enchufa alrededor.",
      cards: [
        {
          title: "Puertos y adaptadores",
          text: "Un puerto es un contrato del centro: \"guardar un turno\". Un adaptador, como el de los patrones, lo cumple con algo real: una base, un archivo, una memoria.",
          visual: "ports-adapters",
          teaches: ["puertos-adaptadores"]
        },
        {
          title: "También del lado que entra",
          text: "La página web y la app son adaptadores que convierten un toque en un pedido al centro. El centro no distingue quién llamó.",
          teaches: ["puertos-adaptadores"]
        },
        {
          title: "Lo que se consigue",
          text: "Se puede escribir y probar el centro antes de elegir la base de datos. Y cambiar un proveedor es escribir otro adaptador.",
          teaches: ["puertos-adaptadores"]
        }
      ],
      soundscape: "network",
      difficulty: 468,
      exercises: [
        {
          kind: "mc",
          id: "arq-depender-3-e1",
          prompt: "En un sistema con puertos y adaptadores, ¿qué es la clase que guarda turnos en una base concreta?",
          options: ["Un puerto", "Una regla", "Un usuario", "Un adaptador"],
          correctIndex: 3,
          explanation: "Cumple un contrato con algo real. El error típico es confundirla con el puerto, que solo dice qué hace falta.",
          concept: "puertos-adaptadores",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-depender-3-e2",
          prompt: "La empresa cambia de proveedor de pagos. ¿Qué se escribe?",
          options: [
            "Un adaptador nuevo",
            "Las reglas de nuevo",
            "Un puerto para cada cliente",
            "Otra página web"
          ],
          correctIndex: 0,
          explanation: "El centro sigue pidiendo \"cobrar\". El error típico es tocar las reglas para acomodarlas al proveedor.",
          concept: "puertos-adaptadores",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "arq-depender-3-e3",
          prompt: "Completá qué es cada parte:",
          codeTemplate: [
            "\"Avisar al cliente\": puerto",
            "Mandar un correo: adaptador",
            "\"No se avisa dos veces\": ___"
          ],
          blanks: [
            {
              options: ["adaptador", "regla del centro", "puerto"],
              correctIndex: 1
            }
          ],
          explanation: "Es una decisión del negocio. El error típico es dejarla en el adaptador de correo y perderla el día que se cambie.",
          concept: "puertos-adaptadores",
          requires: []
        }
      ]
    },
    {
      id: "arq-depender-4",
      title: "Probar sin lo real",
      summary: "Un doble de prueba cumple el contrato y responde lo que hace falta.",
      cards: [
        {
          title: "El doble de riesgo",
          text: "En una película, el doble reemplaza al actor en la escena difícil. En una prueba, una clase simple reemplaza al banco o a la base.",
          visual: "ports-adapters",
          teaches: ["doble-prueba"]
        },
        {
          title: "Uno que anota",
          text: "Espia no manda nada: guarda qué le pidieron. La prueba mira esa lista y sabe si las reglas hicieron su parte.",
          code: [
            "CLASE Espia",
            "  mandados <- []",
            "  ACCION avisar(t)",
            "    AGREGAR(mandados, t)",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Tienda",
            "  aviso",
            "  CONSTRUIR(a)",
            "    aviso <- a",
            "  FIN CONSTRUIR",
            "  ACCION vender()",
            "    aviso.avisar(\"venta\")",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  espia <- NUEVO Espia()",
            "  tienda <- NUEVO Tienda(espia)",
            "  tienda.vender()",
            "  ESCRIBIR LONGITUD(espia.mandados)",
            "FIN"
          ],
          output: ["1"],
          teaches: ["doble-prueba"]
        },
        {
          title: "No reemplaza todo",
          text: "El doble prueba tus reglas, no que el banco funcione. Hace falta también alguna prueba con lo real, aunque sean pocas.",
          teaches: ["doble-prueba"]
        }
      ],
      soundscape: "terminal",
      difficulty: 469,
      exercises: [
        {
          kind: "mc",
          id: "arq-depender-4-e1",
          prompt: "¿Por qué no conviene probar siempre con el banco de verdad?",
          options: [
            "El banco no tiene errores",
            "Las pruebas no necesitan resultados",
            "Es lento y mueve plata real",
            "El banco no cumple contratos"
          ],
          correctIndex: 2,
          explanation: "Una prueba tiene que poder correrse mil veces sin consecuencias. El error típico es dejar de probar porque lo real molesta.",
          concept: "doble-prueba",
          requires: []
        },
        {
          kind: "predict_output",
          id: "arq-depender-4-e2",
          prompt: "El reloj de mentira siempre dice la misma hora. ¿Qué muestra?",
          code: [
            "CLASE RelojFijo",
            "  ACCION hora()",
            "    RETORNAR 21",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Local",
            "  reloj",
            "  CONSTRUIR(r)",
            "    reloj <- r",
            "  FIN CONSTRUIR",
            "  ACCION abierto()",
            "    RETORNAR reloj.hora() < 20",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  local <- NUEVO Local(NUEVO RelojFijo())",
            "  ESCRIBIR local.abierto()",
            "FIN"
          ],
          acceptedOutputs: ["falso"],
          explanation: "Son las 21 para el reloj de prueba, y cierra a las 20. El error típico es pensar en la hora de tu computadora.",
          concept: "doble-prueba",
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
            "comparaciones"
          ]
        },
        {
          kind: "mc",
          id: "arq-depender-4-e3",
          prompt: "Todas las pruebas usan dobles y pasan. En la calle falla la conexión con el banco. ¿Qué faltó?",
          options: [
            "Más pruebas con los mismos dobles",
            "Un doble con otro nombre",
            "Sacar todos los dobles",
            "Alguna prueba con el servicio real"
          ],
          correctIndex: 3,
          explanation: "Los dobles no saben si el banco cambió. El error típico es confiar solo en ellos, o tirarlos cuando fallan.",
          concept: "doble-prueba",
          requires: []
        }
      ]
    },
    {
      id: "arq-depender-5",
      title: "¿Dónde se arma todo?",
      summary: "Un solo lugar crea las piezas y las conecta.",
      cards: [
        {
          title: "El día del montaje",
          text: "Si nadie crea sus piezas, alguien tiene que hacerlo. Se hace en un lugar, al arrancar: ahí se elige qué se enchufa con qué.",
          visual: "parts-to-system",
          teaches: ["armado"]
        },
        {
          title: "En el INICIO",
          text: "Las clases no saben cuál les tocó. Para cambiar de caja se toca una línea.",
          code: [
            "CLASE CajaFalsa",
            "  ACCION cobrar(m)",
            "    RETORNAR \"simulado \" + m",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Venta",
            "  caja",
            "  CONSTRUIR(c)",
            "    caja <- c",
            "  FIN CONSTRUIR",
            "  ACCION pagar(m)",
            "    RETORNAR caja.cobrar(m)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  caja <- NUEVO CajaFalsa()",
            "  venta <- NUEVO Venta(caja)",
            "  ESCRIBIR venta.pagar(80)",
            "FIN"
          ],
          output: ["simulado 80"],
          teaches: ["armado"]
        },
        {
          title: "Con medida",
          text: "No hace falta un contrato para cada cosa. Vale la pena donde hay algo que puede cambiar o que molesta en las pruebas: base, red, reloj, pagos.",
          teaches: ["armado"]
        }
      ],
      soundscape: "orbit",
      difficulty: 470,
      exercises: [
        {
          kind: "order_steps",
          id: "arq-depender-5-e1",
          prompt: "Cada pieza recibe la anterior. Ordená el arranque del sistema:",
          steps: [
            "Abrir la conexión con la base",
            "Crear las reglas con esa conexión",
            "Crear la pantalla con esas reglas",
            "Mostrar la pantalla"
          ],
          explanation: "Se arma desde lo que no necesita nada hasta lo que se ve. El error típico es crear la pantalla antes que las reglas que tiene que recibir.",
          concept: "armado",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-depender-5-e2",
          prompt: "¿Para cuál de estas cosas vale la pena un contrato?",
          options: [
            "La suma de dos números",
            "El servicio que manda los mensajes",
            "El nombre de un producto",
            "Una lista de tres colores"
          ],
          correctIndex: 1,
          explanation: "Puede cambiar de empresa y molesta al probar. El error típico es poner contratos en todo y llenar el sistema de piezas inútiles.",
          concept: "armado",
          requires: []
        },
        {
          kind: "mc",
          id: "arq-depender-5-e3",
          prompt: "El armado está repartido en 30 archivos. ¿Qué se pierde?",
          options: [
            "La posibilidad de crear objetos",
            "Los contratos que ya existían",
            "Saber de un vistazo qué usa cada parte",
            "La velocidad de las cuentas"
          ],
          correctIndex: 2,
          explanation: "Para cambiar una pieza hay que buscarla por todos lados. El error típico es crear una pieza \"solo acá\" y repetirlo treinta veces.",
          concept: "armado",
          requires: []
        }
      ]
    }
  ]
};
