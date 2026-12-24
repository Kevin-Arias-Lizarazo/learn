import type { LessonCardVisual } from "@learn/shared";
import type { TimelineBeatInput } from "../logic/timeline";

export interface VisualSpec {
  id: LessonCardVisual;
  /** Accessibility description of the whole diagram. */
  label: string;
  beats: readonly TimelineBeatInput[];
}

/**
 * Staged story for every theory-card diagram: 3-5 beats, 5-9 seconds total.
 * Captions are Spanish (voseo) and say what is happening in the diagram;
 * they are read-only text and never animate.
 */
export const VISUAL_SPECS: Record<LessonCardVisual, VisualSpec> = {
  "parts-to-system": {
    id: "parts-to-system",
    label:
      "Diagrama: varias partes cumplen su función, se conectan entre sí y forman un sistema con un objetivo común",
    beats: [
      { caption: "Cuatro partes aparecen por separado.", duration: 1700, sfx: "drop" },
      { caption: "Cada parte cumple su función.", duration: 1800, sfx: "process" },
      { caption: "Se conectan entre sí con un objetivo común.", duration: 1800, sfx: "travel" },
      { caption: "Juntas forman un sistema.", duration: 1700, sfx: "arrive" }
    ]
  },
  "input-process-output": {
    id: "input-process-output",
    label:
      "Diagrama: un pedido entra como entrada, la cocina lo transforma en proceso, sale vapor y el plato sale como salida",
    beats: [
      { caption: "Un pedido llega como entrada.", duration: 1500, sfx: "travel" },
      { caption: "La cocina lo recibe y lo prepara.", duration: 1600, sfx: "process" },
      { caption: "Mientras se cocina, sale vapor.", duration: 1600, sfx: "tick" },
      { caption: "El plato sale como salida.", duration: 1600, sfx: "arrive" },
      { caption: "Cada pedido repite el proceso.", duration: 1500, sfx: "tick" }
    ]
  },
  "feedback-loop": {
    id: "feedback-loop",
    label:
      "Diagrama: un termostato mide la temperatura, ajusta la calefacción y el resultado vuelve como nueva entrada",
    beats: [
      { caption: "El termostato mide la temperatura.", duration: 1800, sfx: "tick" },
      { caption: "Compara con la deseada y ajusta la calefacción.", duration: 1900, sfx: "process" },
      { caption: "El resultado vuelve como nueva entrada.", duration: 1800, sfx: "travel" },
      { caption: "El lazo corrige hasta acercarse al objetivo.", duration: 1900, sfx: "arrive" }
    ]
  },
  "boundary-environment": {
    id: "boundary-environment",
    label:
      "Diagrama: un límite separa el sistema de su entorno; una entrada entra desde afuera y una salida vuelve afuera",
    beats: [
      { caption: "El límite separa el sistema del entorno.", duration: 1800, sfx: "process" },
      { caption: "Desde el entorno entra una entrada.", duration: 1800, sfx: "travel" },
      { caption: "El sistema la procesa adentro.", duration: 1800, sfx: "process" },
      { caption: "Hacia el entorno sale una salida.", duration: 1800, sfx: "arrive" }
    ]
  },
  "nested-subsystems": {
    id: "nested-subsystems",
    label:
      "Diagrama: un sistema mayor contiene subsistemas, y cada subsistema se divide en componentes",
    beats: [
      { caption: "Un sistema contiene subsistemas.", duration: 1900, sfx: "process" },
      { caption: "Cada subsistema se divide en componentes.", duration: 1900, sfx: "process" },
      { caption: "Cada componente cumple una tarea chica.", duration: 1900, sfx: "tick" },
      { caption: "Los niveles se conectan de adentro hacia afuera.", duration: 1900, sfx: "arrive" }
    ]
  },
  "software-system": {
    id: "software-system",
    label:
      "Diagrama: una app recibe datos del entorno, los procesa en funciones y muestra una salida en pantalla",
    beats: [
      { caption: "Entran datos desde el entorno.", duration: 1800, sfx: "travel" },
      { caption: "Las funciones los procesan dentro de la app.", duration: 1900, sfx: "process" },
      { caption: "La salida aparece en la pantalla.", duration: 1800, sfx: "arrive" },
      { caption: "El entorno rodea y alimenta a la app.", duration: 1900, sfx: "tick" }
    ]
  },
  "algorithm-steps": {
    id: "algorithm-steps",
    label:
      "Diagrama: un algoritmo es una serie de pasos ordenados que se ejecutan uno por uno hasta terminar",
    beats: [
      { caption: "Un algoritmo es una serie de pasos ordenados.", duration: 1700, sfx: "process" },
      { caption: "Se ejecuta el primer paso.", duration: 1750, sfx: "tick" },
      { caption: "Después el segundo, en orden.", duration: 1750, sfx: "tick" },
      { caption: "Uno por uno hasta terminar.", duration: 1800, sfx: "arrive" }
    ]
  },
  "screen-output": {
    id: "screen-output",
    label:
      "Diagrama: el algoritmo empieza con INICIO, muestra el texto Hola con ESCRIBIR y termina con FIN",
    beats: [
      { caption: "El algoritmo empieza con INICIO.", duration: 1600, sfx: "process" },
      { caption: 'ESCRIBIR "Hola" pide mostrar ese texto.', duration: 1700, sfx: "travel" },
      { caption: "La pantalla muestra el texto Hola.", duration: 1700, sfx: "arrive" },
      { caption: "FIN marca el final del algoritmo.", duration: 1800, sfx: "tick" }
    ]
  },
  "variable-box": {
    id: "variable-box",
    label:
      "Diagrama: una variable es una caja con nombre que guarda un valor y lo reemplaza cuando se asigna otro",
    beats: [
      { caption: "Una variable es una caja con nombre.", duration: 1800, sfx: "drop" },
      { caption: "Guarda un valor adentro, por ejemplo 5.", duration: 1900, sfx: "drop" },
      { caption: "Si le asignás 9, el valor anterior se reemplaza.", duration: 2000, sfx: "arrive" },
      { caption: "La caja conserva solo el último valor.", duration: 1900, sfx: "tick" }
    ]
  },
  "keyboard-input": {
    id: "keyboard-input",
    label:
      "Diagrama: el usuario escribe con el teclado, LEER captura el dato y lo guarda en una variable",
    beats: [
      { caption: "El usuario escribe un dato con el teclado.", duration: 1800, sfx: "tick" },
      { caption: "LEER espera y captura ese valor.", duration: 1800, sfx: "travel" },
      { caption: "El valor queda guardado en una variable.", duration: 1900, sfx: "drop" },
      { caption: "Después el programa lo puede usar.", duration: 1900, sfx: "arrive" }
    ]
  },
  "assignment-update": {
    id: "assignment-update",
    label:
      "Diagrama: en una asignación primero se calcula el lado derecho y después se guarda el resultado en la variable de la izquierda",
    beats: [
      { caption: "Una asignación guarda un valor en una variable.", duration: 1900, sfx: "drop" },
      { caption: "Si la variable ya tenía un valor, lo pisa.", duration: 1900, sfx: "tick" },
      { caption: "Primero se calcula lo de la derecha.", duration: 2000, sfx: "process" },
      { caption: "Después se guarda el resultado a la izquierda.", duration: 2000, sfx: "arrive" }
    ]
  },
  "swap-values": {
    id: "swap-values",
    label:
      "Diagrama: para intercambiar a y b se copia a en temp, luego b en a y por último temp en b; temp conserva el valor original",
    beats: [
      { caption: "Querés intercambiar los valores de a y b.", duration: 1900, sfx: "tick" },
      { caption: "temp <- a: guardás una copia de a en temp.", duration: 2000, sfx: "drop" },
      { caption: "a <- b: b se copia en a y pisa su valor.", duration: 2000, sfx: "travel" },
      { caption: "b <- temp: b recibe el 3 que guardó temp.", duration: 2100, sfx: "arrive" }
    ]
  },
  "true-false": {
    id: "true-false",
    label:
      "Diagrama: una condición compara dos valores y devuelve verdadero o falso según el resultado",
    beats: [
      { caption: "Una comparación devuelve verdadero o falso.", duration: 1800, sfx: "process" },
      { caption: "2 es mayor que 5: falso.", duration: 1800, sfx: "branch" },
      { caption: "5 es mayor que 2: verdadero.", duration: 1800, sfx: "tick" },
      { caption: "El programa decide según ese resultado.", duration: 2000, sfx: "arrive" }
    ]
  },
  "condition-branch": {
    id: "condition-branch",
    label:
      "Diagrama: una condición decide entre dos caminos; con n igual a 12 va por SÍ y con n igual a 4 va por NO",
    beats: [
      { caption: "Una condición pregunta: ¿n es mayor que 10?", duration: 2000, sfx: "process" },
      { caption: "Con n = 12 es verdadero: va por el camino SÍ.", duration: 2100, sfx: "branch" },
      { caption: "Con n = 4 es falso: va por el camino NO.", duration: 2100, sfx: "branch" },
      { caption: "En cada ejecución se toma un solo camino.", duration: 2000, sfx: "arrive" }
    ]
  },
  remainder: {
    id: "remainder",
    label:
      "Diagrama: el resto de una división es lo que sobra; 7 entre 2 deja resto 1 y 10 entre 2 deja resto 0",
    beats: [
      { caption: "El resto (MOD) es lo que sobra de una división.", duration: 1900, sfx: "process" },
      { caption: "7 dividido 2 da 3 y sobra 1.", duration: 1900, sfx: "tick" },
      { caption: "10 dividido 2 da 5 y sobra 0.", duration: 1900, sfx: "tick" },
      { caption: "Si el resto es 0, el número es par.", duration: 2100, sfx: "arrive" }
    ]
  },
  "loop-while": {
    id: "loop-while",
    label:
      "Diagrama: un bucle MIENTRAS pregunta la condición antes de cada vuelta y termina cuando se vuelve falsa",
    beats: [
      { caption: "Un bucle MIENTRAS repite mientras la condición sea verdadera.", duration: 2100, sfx: "process" },
      { caption: "Al empezar cada vuelta se pregunta si continuar.", duration: 2100, sfx: "branch" },
      { caption: "Cada vuelta ejecuta el cuerpo y suma 1 al contador.", duration: 2100, sfx: "tick" },
      { caption: "Cuando la condición se vuelve falsa, el bucle termina.", duration: 2100, sfx: "arrive" }
    ]
  },
  "loop-count": {
    id: "loop-count",
    label:
      "Diagrama: un bucle PARA repite una cantidad fija de veces con una variable de control que arranca en 1 y suma 1",
    beats: [
      { caption: "Un bucle PARA repite una cantidad fija de veces.", duration: 2000, sfx: "process" },
      { caption: "La variable de control arranca en 1.", duration: 2000, sfx: "tick" },
      { caption: "Se ejecuta el cuerpo y la variable suma 1.", duration: 2000, sfx: "tick" },
      { caption: "Cuando pasa el límite de 3, el bucle se detiene.", duration: 2000, sfx: "arrive" }
    ]
  },
  accumulator: {
    id: "accumulator",
    label:
      "Diagrama: un acumulador arranca en 0 y suma 4, 6 y 2 uno por uno hasta terminar en 12",
    beats: [
      { caption: "Un acumulador guarda una suma que crece.", duration: 1800, sfx: "process" },
      { caption: "Arranca en 0 antes del bucle.", duration: 1750, sfx: "drop" },
      { caption: "Llega 4 y el total pasa a 4.", duration: 1750, sfx: "tick" },
      { caption: "Llega 6 y el total pasa a 10.", duration: 1750, sfx: "tick" },
      { caption: "Llega 2 y el total termina en 12.", duration: 1750, sfx: "arrive" }
    ]
  },
  synergy: {
    id: "synergy",
    label:
      "Diagrama: tres personas separadas intentan levantar una carga y no la mueven, pero juntas y conectadas sí la levantan",
    beats: [
      { caption: "Las personas aparecen separadas.", duration: 1600, sfx: "drop" },
      { caption: "Cada una sola intenta, pero la carga no se mueve.", duration: 1900, sfx: "tick" },
      { caption: "Juntas se conectan y levantan la carga.", duration: 2000, sfx: "travel" },
      { caption: "La sinergia logra lo que ninguna sola podía.", duration: 1900, sfx: "arrive" }
    ]
  },
  emergence: {
    id: "emergence",
    label:
      "Diagrama: varios puntos simples se mueven por separado y al juntarse forman un patrón que ningún punto tiene solo",
    beats: [
      { caption: "Puntos simples se mueven sin patrón.", duration: 1600, sfx: "travel" },
      { caption: "Cada punto sigue solo su regla.", duration: 1700, sfx: "tick" },
      { caption: "Al moverse juntos aparece una forma.", duration: 2000, sfx: "process" },
      { caption: "El patrón emerge del conjunto.", duration: 1900, sfx: "arrive" }
    ]
  },
  "entropy-order": {
    id: "entropy-order",
    label:
      "Diagrama: un conjunto ordenado se desordena solo, y cuando recibe energía vuelve a quedar ordenado",
    beats: [
      { caption: "Un conjunto ordenado, cada punto en su lugar.", duration: 1600, sfx: "process" },
      { caption: "Sin energía, el desorden crece solo.", duration: 1900, sfx: "travel" },
      { caption: "Si le agregás energía, el orden vuelve.", duration: 2000, sfx: "drop" },
      { caption: "El orden se mantiene con esfuerzo.", duration: 1800, sfx: "arrive" }
    ]
  },
  homeostasis: {
    id: "homeostasis",
    label:
      "Diagrama: un valor es empujado fuera de su rango y el sistema lo corrige hasta devolverlo al rango estable",
    beats: [
      { caption: "Un valor se mantiene dentro de su rango.", duration: 1700, sfx: "process" },
      { caption: "Algo lo empuja y lo saca del rango.", duration: 1900, sfx: "travel" },
      { caption: "El sistema lo detecta y corrige.", duration: 1900, sfx: "process" },
      { caption: "El valor vuelve y se queda en rango.", duration: 1900, sfx: "arrive" }
    ]
  },
  equifinality: {
    id: "equifinality",
    label:
      "Diagrama: tres inicios distintos, a distintas alturas y de distintos colores, recorren caminos distintos y llegan a la misma meta",
    beats: [
      { caption: "Tres inicios distintos, en alturas y colores.", duration: 1600, sfx: "drop" },
      { caption: "Por distintos caminos, cada uno avanza.", duration: 2000, sfx: "travel" },
      { caption: "Los caminos se acercan y llegan a la misma meta.", duration: 2100, sfx: "travel" },
      { caption: "Distintos inicios y caminos, mismo estado final.", duration: 2000, sfx: "arrive" }
    ]
  },
  "open-closed-system": {
    id: "open-closed-system",
    label:
      "Diagrama: un sistema abierto intercambia materia y energía con su entorno; uno cerrado deja pasar solo energía y la materia rebota en su límite",
    beats: [
      { caption: "Dos sistemas con su entorno alrededor.", duration: 1600, sfx: "drop" },
      { caption: "El abierto intercambia materia y energía con el entorno.", duration: 2100, sfx: "travel" },
      { caption: "El cerrado deja pasar energía, pero no materia.", duration: 2300, sfx: "process" },
      { caption: "Abierto: materia y energía. Cerrado: solo energía.", duration: 1900, sfx: "arrive" }
    ]
  },
  "black-box": {
    id: "black-box",
    label:
      "Diagrama: de una caja negra se ven las entradas y las salidas pero no su interior, hasta que se abre y muestra lo que hace adentro",
    beats: [
      { caption: "Entran datos y salen resultados.", duration: 1700, sfx: "travel" },
      { caption: "No se ve qué pasa adentro: es una caja negra.", duration: 2100, sfx: "process" },
      { caption: "La caja se abre y muestra su interior.", duration: 1900, sfx: "drop" },
      { caption: "Con la caja abierta se entiende el proceso.", duration: 1900, sfx: "arrive" }
    ]
  },
  "process-map": {
    id: "process-map",
    label:
      "Diagrama: un mapa de proceso conecta con flechas un inicio, dos pasos, una decisión y un fin",
    beats: [
      { caption: "El mapa empieza en el inicio.", duration: 1500, sfx: "drop" },
      { caption: "Dos pasos se conectan con flechas.", duration: 1700, sfx: "travel" },
      { caption: "Una decisión elige qué camino sigue.", duration: 1900, sfx: "branch" },
      { caption: "Todo termina en el fin del proceso.", duration: 1900, sfx: "arrive" }
    ]
  },
  "arithmetic-operators": {
    id: "arithmetic-operators",
    label:
      "Diagrama: con a igual a 8 y b igual a 2, los operadores suma, resta, multiplicación y división dan 10, 6, 16 y 4",
    beats: [
      { caption: "Dos números, a y b, entran a las operaciones.", duration: 1800, sfx: "drop" },
      { caption: "La suma y la resta dan sus resultados.", duration: 1800, sfx: "process" },
      { caption: "La multiplicación y la división, también.", duration: 1800, sfx: "tick" },
      { caption: "Cada operador transforma los números.", duration: 1700, sfx: "arrive" }
    ]
  },
  "operator-precedence": {
    id: "operator-precedence",
    label:
      "Diagrama: en 2 + 3 * 4 primero se resuelve la multiplicación 3 * 4 igual a 12, y después la suma 2 + 12 igual a 14",
    beats: [
      { caption: "Mirá la expresión: 2 + 3 * 4.", duration: 1700, sfx: "process" },
      { caption: "Primero se resuelve la multiplicación: 3 * 4.", duration: 2000, sfx: "tick" },
      { caption: "Ese resultado reemplaza a 3 * 4.", duration: 1900, sfx: "process" },
      { caption: "Recién al final se hace la suma: 14.", duration: 1900, sfx: "arrive" }
    ]
  },
  "logic-gates": {
    id: "logic-gates",
    label:
      "Diagrama: la puerta Y necesita dos valores verdaderos, la puerta O necesita uno, y la puerta NO invierte el valor",
    beats: [
      { caption: "La puerta Y solo deja pasar si ambas son verdaderas.", duration: 2100, sfx: "process" },
      { caption: "La puerta O deja pasar si una es verdadera.", duration: 2000, sfx: "process" },
      { caption: "La puerta NO invierte el valor.", duration: 1700, sfx: "tick" },
      { caption: "Y exige dos, O una, NO cambia el valor.", duration: 2200, sfx: "arrive" }
    ]
  },
  "nested-condition": {
    id: "nested-condition",
    label:
      "Diagrama: una condición exterior pregunta si la edad es mayor o igual a 18, y solo dentro de la rama SÍ se abre una segunda condición",
    beats: [
      { caption: "Primero se pregunta si edad es mayor o igual a 18.", duration: 2100, sfx: "process" },
      { caption: "Si la respuesta es SÍ, se abre otra pregunta.", duration: 1900, sfx: "branch" },
      { caption: "Si la respuesta es NO, no hay más preguntas.", duration: 1900, sfx: "branch" },
      { caption: "La condición anidada vive dentro de una sola rama.", duration: 2000, sfx: "arrive" }
    ]
  },
  "nested-loops": {
    id: "nested-loops",
    label:
      "Diagrama: un bucle externo con i igual a 1 y 2 repite un bucle interno de j igual a 1, 2 y 3 completo en cada vuelta",
    beats: [
      { caption: "El bucle externo repite con i igual a 1 y 2.", duration: 1600, sfx: "process" },
      { caption: "En la primera vuelta el interno hace 1, 2 y 3.", duration: 1800, sfx: "tick" },
      { caption: "En la segunda vuelta el interno se repite completo.", duration: 1900, sfx: "tick" },
      { caption: "Cada vuelta externa completa el bucle interno.", duration: 1900, sfx: "arrive" }
    ]
  },
  "function-machine": {
    id: "function-machine",
    label:
      "Diagrama: el programa llama a saludar(), la ejecución entra en la función, ejecuta ESCRIBIR Hola y vuelve a donde fue llamada mostrando Hola en pantalla",
    beats: [
      { caption: "El programa empieza y llama a saludar().", duration: 1600, sfx: "drop" },
      { caption: "La ejecución entra en la máquina saludar.", duration: 1800, sfx: "travel" },
      { caption: "Adentro ejecuta su paso: ESCRIBIR \"Hola\".", duration: 1800, sfx: "tick" },
      { caption: "Vuelve a donde fue llamada y la pantalla muestra Hola.", duration: 2000, sfx: "arrive" }
    ]
  },
  "function-parameters": {
    id: "function-parameters",
    label:
      "Diagrama: la función sumar declara los lugares a y b, y al llamarla con 2 y 3 cada valor entra en su lugar",
    beats: [
      { caption: "La función declara dos lugares: a y b.", duration: 1700, sfx: "drop" },
      { caption: "El valor 2 entra en el lugar a.", duration: 1700, sfx: "travel" },
      { caption: "El valor 3 entra en el lugar b.", duration: 1700, sfx: "travel" },
      { caption: "Cada parámetro ocupa su lugar con su valor.", duration: 1900, sfx: "arrive" }
    ]
  },
  "function-return": {
    id: "function-return",
    label:
      "Diagrama: la función sumar calcula a + b, con RETORNAR devuelve el valor al programa que la llamó y quien llamó lo guarda en total",
    beats: [
      { caption: "La función sumar recibe a y b y calcula.", duration: 1900, sfx: "process" },
      { caption: "Al llegar a RETORNAR, devuelve a + b.", duration: 1900, sfx: "tick" },
      { caption: "El valor vuelve al programa que la llamó.", duration: 1900, sfx: "travel" },
      { caption: "Quien llamó guarda el resultado en total.", duration: 1900, sfx: "arrive" }
    ]
  },
  counter: {
    id: "counter",
    label:
      "Diagrama: un contador arranca en 0 y sube de a uno cada vez que pasa un evento, hasta llegar a 3",
    beats: [
      { caption: "Un contador arranca en 0.", duration: 1500, sfx: "drop" },
      { caption: "Pasa un evento y sube a 1.", duration: 1700, sfx: "tick" },
      { caption: "Pasa otro evento y sube a 2.", duration: 1700, sfx: "tick" },
      { caption: "Solo cambia cuando algo pasa: ahora vale 3.", duration: 2100, sfx: "arrive" }
    ]
  },
  "trace-table": {
    id: "trace-table",
    label:
      "Diagrama: una tabla de seguimiento se llena fila por fila con los valores de paso, i y total en cada vuelta",
    beats: [
      { caption: "Una tabla de seguimiento anota cada paso.", duration: 1500, sfx: "drop" },
      { caption: "En cada fila se copia el valor de cada variable.", duration: 1700, sfx: "process" },
      { caption: "Primera vuelta: i vale 1 y total vale 1.", duration: 1700, sfx: "tick" },
      { caption: "Segunda vuelta: i vale 2 y total vale 3.", duration: 1700, sfx: "tick" },
      { caption: "Tercera vuelta: i vale 3 y total vale 6.", duration: 1900, sfx: "arrive" }
    ]
  },
  "problem-breakdown": {
    id: "problem-breakdown",
    label:
      "Diagrama: un problema grande se divide en tres problemas chicos, cada uno se resuelve y las soluciones se juntan en una solución final",
    beats: [
      { caption: "Un problema grande parece demasiado.", duration: 1600, sfx: "drop" },
      { caption: "Se divide en problemas pequeños y manejables.", duration: 1900, sfx: "process" },
      { caption: "Cada parte chica se resuelve por separado.", duration: 1900, sfx: "tick" },
      { caption: "Las soluciones se juntan y resuelven el grande.", duration: 2100, sfx: "arrive" }
    ]
  }
};
