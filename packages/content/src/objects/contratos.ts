import type { Topic } from "@learn/shared";

/** Contratos */
export const contratos: Topic = {
  id: "obj-contratos",
  title: "Contratos",
  description: "Acordar qué se puede pedir sin decir cómo se hace.",
  lessons: [
    {
      id: "obj-contratos-1",
      title: "Qué hay que saber hacer",
      summary: "Un contrato nombra las acciones que una clase tiene que tener.",
      cards: [
        {
          title: "Un acuerdo",
          text: "Un contrato dice qué acciones hacen falta, sin explicar cómo se hacen. Quien las tiene todas, cumple.",
          visual: "contract-check",
          teaches: ["contrato"]
        },
        {
          title: "CONTRATO y CUMPLE",
          text: "El contrato solo nombra la acción: no tiene pasos adentro. Tarjeta promete cumplirlo y escribe cómo.",
          code: [
            "CONTRATO Pagable",
            "  ACCION pagar(monto)",
            "FIN CONTRATO",
            "CLASE Tarjeta CUMPLE Pagable",
            "  ACCION pagar(monto)",
            "    RETORNAR \"Pagaste \" + monto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  visa <- NUEVO Tarjeta()",
            "  ESCRIBIR visa.pagar(90)",
            "FIN"
          ],
          output: ["Pagaste 90"],
          teaches: ["contrato"]
        },
        {
          title: "También se llama interfaz",
          text: "En muchos lenguajes a esto se le dice interfaz. Si una clase promete cumplir y le falta una acción, el programa avisa enseguida.",
          visual: "contract-check",
          teaches: ["contrato"]
        }
      ],
      soundscape: "memory",
      difficulty: 291,
      exercises: [
        {
          kind: "mc",
          id: "obj-contratos-1-e1",
          prompt: "¿Qué dice un contrato?",
          options: [
            "Cómo se hace cada acción",
            "Qué acciones tiene que haber",
            "Cuántos objetos se pueden crear",
            "Qué valores tienen los datos"
          ],
          correctIndex: 1,
          explanation: "Nombra lo que hay que saber hacer y deja el cómo a cada clase. El error típico es esperar encontrar los pasos ahí.",
          concept: "contrato",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-contratos-1-e2",
          prompt: "Una clase dice CUMPLE Volador, pero no tiene la acción volar(). ¿Qué pasa al crear un objeto?",
          options: [
            "Se crea y volar() no hace nada",
            "El contrato le presta su propia acción",
            "Da error, porque no cumple lo que prometió",
            "Vuela igual que las otras clases"
          ],
          correctIndex: 2,
          explanation: "La promesa se revisa. El error típico es creer que el contrato trae la acción hecha, como la herencia.",
          concept: "contrato",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-contratos-1-e3",
          prompt: "Completá para que Radio cumpla el contrato:",
          codeTemplate: [
            "CONTRATO Encendible",
            "  ACCION encender()",
            "FIN CONTRATO",
            "CLASE Radio CUMPLE Encendible",
            "  ACCION ___",
            "    RETORNAR \"suena un tango\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Radio().encender()",
            "FIN"
          ],
          blanks: [
            {
              options: ["encender()", "prender()", "sintonizar()"],
              correctIndex: 0
            }
          ],
          explanation: "La acción tiene que llamarse como dice el contrato. El error típico es usar un sinónimo: para el programa es otra acción.",
          concept: "contrato",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "estructura-algoritmo",
            "escribir-salida",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-contratos-2",
      title: "Cada uno a su manera",
      summary: "Clases sin parentesco pueden cumplir el mismo contrato.",
      cards: [
        {
          title: "No hace falta ser familia",
          text: "Una tarjeta y un billete no tienen nada en común, salvo que los dos sirven para pagar. El contrato los une sin inventar un parentesco.",
          visual: "contract-check",
          teaches: ["cumplir-contrato"]
        },
        {
          title: "Dos formas de avisar",
          text: "Mensaje y Campana cumplen el mismo contrato con pasos que no se parecen en nada.",
          code: [
            "CONTRATO Aviso",
            "  ACCION avisar(texto)",
            "FIN CONTRATO",
            "CLASE Mensaje CUMPLE Aviso",
            "  ACCION avisar(texto)",
            "    RETORNAR \"Llegó: \" + texto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Campana CUMPLE Aviso",
            "  ACCION avisar(texto)",
            "    RETORNAR \"¡TALÁN!\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  canales <- [NUEVO Mensaje(), NUEVO Campana()]",
            "  PARA i <- 1 HASTA 2 HACER",
            "    ESCRIBIR canales[i].avisar(\"a comer\")",
            "  FIN PARA",
            "FIN"
          ],
          output: ["Llegó: a comer", "¡TALÁN!"],
          teaches: ["cumplir-contrato"]
        },
        {
          title: "Puede pedir varias cosas",
          text: "Un contrato puede nombrar más de una acción. En ese caso, para cumplir hay que tenerlas todas.",
          teaches: ["cumplir-contrato"]
        }
      ],
      soundscape: "network",
      difficulty: 292,
      exercises: [
        {
          kind: "mc",
          id: "obj-contratos-2-e1",
          prompt: "El contrato Mascota pide comer() y dormir(). La clase Pez solo tiene comer(). ¿Cumple?",
          options: [
            "No, le falta una de las dos",
            "Sí, porque tiene la primera",
            "Sí, porque es una mascota",
            "No, porque un pez no hereda"
          ],
          correctIndex: 0,
          explanation: "Hay que tener todas las acciones. El error típico es pensar que con una alcanza.",
          concept: "cumplir-contrato",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-contratos-2-e2",
          prompt: "Dos clases cumplen el mismo contrato. ¿Qué muestra?",
          code: [
            "CONTRATO Medible",
            "  ACCION medida()",
            "FIN CONTRATO",
            "CLASE Cinta CUMPLE Medible",
            "  ACCION medida()",
            "    RETORNAR 150",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Paso CUMPLE Medible",
            "  ACCION medida()",
            "    RETORNAR 70 * 2",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  a <- NUEVO Cinta()",
            "  b <- NUEVO Paso()",
            "  ESCRIBIR a.medida() - b.medida()",
            "FIN"
          ],
          acceptedOutputs: ["10"],
          explanation: "150 menos 140 da 10. El error típico es creer que cumplir el mismo contrato obliga a dar el mismo resultado.",
          concept: "cumplir-contrato",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "contrato",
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
          id: "obj-contratos-2-e3",
          prompt: "¿Qué tienen en común una impresora y una pantalla que cumplen el contrato Mostrable?",
          options: [
            "Que una hereda de la otra",
            "Que las dos responden a la misma acción",
            "Que guardan los mismos datos",
            "Que muestran las cosas igual"
          ],
          correctIndex: 1,
          explanation: "El contrato solo promete qué se les puede pedir. El error típico es suponer que también comparten datos o pasos.",
          concept: "cumplir-contrato",
          requires: []
        }
      ]
    },
    {
      id: "obj-contratos-3",
      title: "Confiar en el contrato",
      summary: "Es mejor depender de lo que se puede pedir que de una clase concreta.",
      cards: [
        {
          title: "Pedir lo justo",
          text: "Una tienda no necesita saber si pagás con tarjeta o efectivo. Le alcanza con recibir algo con lo que se pueda pagar.",
          visual: "contract-check",
          teaches: ["depender-del-contrato"]
        },
        {
          title: "La tienda no elige",
          text: "cobrar recibe cualquier cosa que cumpla Pago. Mañana puede haber otra forma y la tienda no se entera.",
          code: [
            "CONTRATO Pago",
            "  ACCION pagar(monto)",
            "FIN CONTRATO",
            "CLASE Efectivo CUMPLE Pago",
            "  ACCION pagar(monto)",
            "    RETORNAR monto",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Tienda",
            "  caja <- 0",
            "  ACCION cobrar(medio, monto)",
            "    caja <- caja + medio.pagar(monto)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  kiosco <- NUEVO Tienda()",
            "  kiosco.cobrar(NUEVO Efectivo(), 80)",
            "  ESCRIBIR kiosco.caja",
            "FIN"
          ],
          output: ["80"],
          teaches: ["depender-del-contrato"]
        },
        {
          title: "Sirve para probar",
          text: "Para probar la tienda podés darle un pago de mentira que siempre responda lo mismo. Si cumple el contrato, la tienda lo acepta.",
          teaches: ["depender-del-contrato"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 293,
      exercises: [
        {
          kind: "mc",
          id: "obj-contratos-3-e1",
          prompt: "¿Qué conviene que reciba una clase Impresor?",
          options: [
            "Solo objetos de la clase FacturaDeEnero",
            "El nombre de una clase, como texto",
            "Todas las clases del programa",
            "Algo que cumpla el contrato Imprimible"
          ],
          correctIndex: 3,
          explanation: "Pide únicamente lo que necesita. El error típico es atarse a una clase concreta y no poder usarlo con otra.",
          concept: "depender-del-contrato",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-contratos-3-e2",
          prompt: "La tienda recibe un pago con recargo. ¿Cuánto entra en la caja?",
          code: [
            "CONTRATO Cobro",
            "  ACCION pagar(monto)",
            "FIN CONTRATO",
            "CLASE Cuotas CUMPLE Cobro",
            "  ACCION pagar(monto)",
            "    RETORNAR monto + 15",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Libreria",
            "  caja <- 10",
            "  ACCION cobrar(medio, monto)",
            "    caja <- caja + medio.pagar(monto)",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  centro <- NUEVO Libreria()",
            "  centro.cobrar(NUEVO Cuotas(), 100)",
            "  ESCRIBIR centro.caja",
            "FIN"
          ],
          acceptedOutputs: ["125"],
          explanation: "Había 10 y entran 115. El error típico es olvidar que el recargo lo decide el medio de pago.",
          concept: "depender-del-contrato",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "contrato",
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
          id: "obj-contratos-3-e3",
          prompt: "El mensajero usa el transporte que le den. Completá:",
          codeTemplate: [
            "CONTRATO Transporte",
            "  ACCION llevar()",
            "FIN CONTRATO",
            "CLASE Bici CUMPLE Transporte",
            "  ACCION llevar()",
            "    RETORNAR \"pedaleando\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Mensajero",
            "  ACCION entregar(medio)",
            "    RETORNAR \"Va \" + ___",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Mensajero().entregar(NUEVO Bici())",
            "FIN"
          ],
          blanks: [
            {
              options: ["Bici.llevar()", "ESTE.llevar()", "medio.llevar()"],
              correctIndex: 2
            }
          ],
          explanation: "Le habla a lo que recibió, sea lo que sea. El error típico es nombrar a Bici y quedar atado a un solo transporte.",
          concept: "depender-del-contrato",
          requires: [
            "mensaje",
            "objeto",
            "clase-molde",
            "instancia",
            "contrato",
            "este-objeto",
            "estructura-algoritmo",
            "escribir-salida",
            "retornar"
          ]
        }
      ]
    },
    {
      id: "obj-contratos-4",
      title: "Contrato o herencia",
      summary: "La herencia comparte código; el contrato, solo una promesa.",
      cards: [
        {
          title: "Dos preguntas distintas",
          text: "¿Querés compartir datos y acciones ya hechas? Pensá en herencia. ¿Solo querés asegurar qué se le puede pedir? Alcanza con un contrato.",
          visual: "inherit-tree",
          teaches: ["contrato-o-herencia"]
        },
        {
          title: "Un pato y un avión",
          text: "Los dos vuelan, pero no comparten nada más. Una clase madre de los dos sería forzada; un contrato Volador, no.",
          code: [
            "CONTRATO Volador",
            "  ACCION volar()",
            "FIN CONTRATO",
            "CLASE Pato CUMPLE Volador",
            "  ACCION volar()",
            "    RETORNAR \"aletea\"",
            "  FIN ACCION",
            "FIN CLASE",
            "CLASE Avion CUMPLE Volador",
            "  ACCION volar()",
            "    RETORNAR \"despega\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Pato().volar(), \" / \", NUEVO Avion().volar()",
            "FIN"
          ],
          output: ["aletea / despega"],
          teaches: ["contrato-o-herencia"]
        },
        {
          title: "Se pueden usar juntos",
          text: "Una clase puede heredar de una madre y además cumplir un contrato. Se escribe en ese orden: CLASE Pato HEREDA Ave CUMPLE Volador.",
          teaches: ["contrato-o-herencia"]
        }
      ],
      soundscape: "crossroads",
      difficulty: 294,
      exercises: [
        {
          kind: "mc",
          id: "obj-contratos-4-e1",
          prompt: "Factura, foto y mapa se pueden imprimir, y no comparten nada más. ¿Qué usás?",
          options: [
            "Un contrato Imprimible",
            "Una clase madre con los datos de las tres",
            "Que foto y mapa hereden de factura",
            "Una clase única con un SI por tipo"
          ],
          correctIndex: 0,
          explanation: "Solo comparten lo que se les puede pedir. El error típico es inventar una familia donde no la hay.",
          concept: "contrato-o-herencia",
          requires: ["condicion-si"]
        },
        {
          kind: "mc",
          id: "obj-contratos-4-e2",
          prompt: "Tres tipos de empleado comparten legajo, nombre y el cálculo de antigüedad. ¿Qué usás?",
          options: [
            "Un contrato con el nombre de los datos",
            "Tres clases con el mismo código copiado",
            "Una clase madre Empleado",
            "Un contrato que ya traiga la cuenta hecha"
          ],
          correctIndex: 2,
          explanation: "Hay datos y código para compartir. El error típico es usar un contrato, que no guarda nada ni trae pasos.",
          concept: "contrato-o-herencia",
          requires: []
        },
        {
          kind: "predict_output",
          id: "obj-contratos-4-e3",
          prompt: "Esta clase hereda y además cumple. ¿Qué muestra?",
          code: [
            "CONTRATO Rescatable",
            "  ACCION rescatar()",
            "FIN CONTRATO",
            "CLASE Barco",
            "  gente <- 12",
            "FIN CLASE",
            "CLASE Lancha HEREDA Barco CUMPLE Rescatable",
            "  ACCION rescatar()",
            "    gente <- gente + 3",
            "    RETORNAR gente",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Lancha().rescatar()",
            "FIN"
          ],
          acceptedOutputs: ["15"],
          explanation: "Hereda las 12 personas y cumple el contrato sumando 3. El error típico es pensar que hay que elegir una de las dos cosas.",
          concept: "contrato-o-herencia",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "herencia",
            "contrato",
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
      id: "obj-contratos-5",
      title: "Contratos chicos",
      summary: "Conviene pedir poco: varios contratos chicos en vez de uno enorme.",
      cards: [
        {
          title: "Pedir de más",
          text: "Si el contrato Trabajador pide cocinar, manejar y programar, casi nadie cumple. O peor: cumplen con acciones vacías.",
          visual: "contract-check",
          teaches: ["contrato-chico"]
        },
        {
          title: "Una sola cosa",
          text: "Este contrato pide una sola acción. Es fácil de cumplir y se entiende para qué sirve.",
          code: [
            "CONTRATO Guardable",
            "  ACCION guardar()",
            "FIN CONTRATO",
            "CLASE Nota CUMPLE Guardable",
            "  texto <- \"comprar yerba\"",
            "  ACCION guardar()",
            "    RETORNAR \"Guardado: \" + texto",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Nota().guardar()",
            "FIN"
          ],
          output: ["Guardado: comprar yerba"],
          teaches: ["contrato-chico"]
        },
        {
          title: "Una acción vacía es una alarma",
          text: "Si una clase cumple escribiendo acciones que no hacen nada, el contrato le está pidiendo algo que no le corresponde.",
          teaches: ["contrato-chico"]
        }
      ],
      soundscape: "memory",
      difficulty: 295,
      exercises: [
        {
          kind: "mc",
          id: "obj-contratos-5-e1",
          prompt: "El contrato Animal pide volar() y Perro lo cumple con una acción vacía. ¿Qué harías?",
          options: [
            "Dejarlo así: igual no da error",
            "Hacer que volar() muestre \"No puedo\"",
            "Sacarle volar() a Perro y nada más",
            "Sacar volar() a otro contrato, para los que vuelan"
          ],
          correctIndex: 3,
          explanation: "El contrato pide algo que no todos hacen. El error típico es taparlo con una acción que no hace nada.",
          concept: "contrato-chico",
          requires: []
        },
        {
          kind: "mc",
          id: "obj-contratos-5-e2",
          prompt: "¿Qué ventaja tiene un contrato de una sola acción?",
          options: [
            "Que las clases ya no necesitan otras acciones",
            "Que más clases lo pueden cumplir de verdad",
            "Que el programa crea menos objetos",
            "Que nunca hace falta otro contrato"
          ],
          correctIndex: 1,
          explanation: "Pide lo justo para el que lo usa. El error típico es creer que la clase queda limitada a esa acción: puede tener muchas más.",
          concept: "contrato-chico",
          requires: []
        },
        {
          kind: "fill_blank",
          id: "obj-contratos-5-e3",
          prompt: "Partimos el contrato grande. Completá el que solo pide sonar:",
          codeTemplate: [
            "CONTRATO Sonoro",
            "  ___",
            "FIN CONTRATO",
            "CLASE Tambor CUMPLE Sonoro",
            "  ACCION sonar()",
            "    RETORNAR \"pum\"",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  ESCRIBIR NUEVO Tambor().sonar()",
            "FIN"
          ],
          blanks: [
            {
              options: ["ACCION afinar()", "ACCION sonar()", "sonar <- \"pum\""],
              correctIndex: 1
            }
          ],
          explanation: "Un contrato nombra acciones, y Tambor cumple justo esa. El error típico es ponerle un valor, como si fuera una clase.",
          concept: "contrato-chico",
          requires: [
            "objeto",
            "clase-molde",
            "instancia",
            "contrato",
            "estructura-algoritmo",
            "escribir-salida",
            "asignacion",
            "retornar"
          ]
        },
        {
          kind: "write_code",
          id: "obj-contratos-5-e4",
          prompt: "Escribí la clase Efectivo, que cumple el contrato Pago: pagar(monto) devuelve monto menos 5 de descuento.",
          starter: [
            "CONTRATO Pago",
            "  ACCION pagar(monto)",
            "FIN CONTRATO",
            "INICIO",
            "  LEER monto",
            "  p <- NUEVO Efectivo()",
            "  ESCRIBIR p.pagar(monto)",
            "FIN"
          ],
          mustUse: ["CUMPLE"],
          tests: [
            { inputs: ["100"], output: ["95"] },
            { inputs: ["5"], output: ["0"] }
          ],
          solution: [
            "CONTRATO Pago",
            "  ACCION pagar(monto)",
            "FIN CONTRATO",
            "CLASE Efectivo CUMPLE Pago",
            "  ACCION pagar(monto)",
            "    RETORNAR monto - 5",
            "  FIN ACCION",
            "FIN CLASE",
            "INICIO",
            "  LEER monto",
            "  p <- NUEVO Efectivo()",
            "  ESCRIBIR p.pagar(monto)",
            "FIN"
          ],
          explanation: "CUMPLE promete tener las acciones del contrato, con el mismo nombre. El error típico es confundirlo con HEREDA, que trae código ya hecho.",
          concept: "cumplir-contrato",
          requires: ["objeto", "estructura-algoritmo", "escribir-salida", "leer-entrada", "asignacion", "retornar", "expresiones-aritmeticas", "clase-molde", "instancia", "mensaje"]
        }
      ]
    }
  ]
};
