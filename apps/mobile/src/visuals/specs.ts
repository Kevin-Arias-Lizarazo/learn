import type { LessonCardVisual } from "@learn/shared";
import type { TimelineBeatInput } from "../logic/timeline";
import { SCENE_SPECS } from "./scenes";

export interface VisualSpec {
  /** Name of the drawing; material newer than the build brings its own. */
  id: string;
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
  ...SCENE_SPECS,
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
  },
  "list-boxes": {
    id: "list-boxes",
    label:
      "Diagrama: una lista llamada numeros guarda 4, 8 y 15 en casillas numeradas desde 1; se lee el 8 en la posición 2",
    beats: [
      { caption: "Una lista es varios valores en fila bajo un nombre.", duration: 1700, sfx: "process" },
      { caption: "numeros <- [4, 8, 15] guarda tres valores.", duration: 1800, sfx: "drop" },
      { caption: "Cada casilla tiene su posición, desde 1.", duration: 1800, sfx: "tick" },
      { caption: "numeros[2] se lee en la posición 2 y vale 8.", duration: 1900, sfx: "arrive" }
    ]
  },
  "list-traverse": {
    id: "list-traverse",
    label:
      "Diagrama: un marcador recorre las posiciones 1, 2 y 3 de la lista numeros en orden mientras i sube de 1 a 3",
    beats: [
      { caption: "Recorrer una lista es mirar cada posición en orden.", duration: 1600, sfx: "process" },
      { caption: "i empieza en 1 y el marcador visita la posición 1.", duration: 1800, sfx: "tick" },
      { caption: "i sube a 2 y después a 3, una posición por vuelta.", duration: 1900, sfx: "tick" },
      { caption: "El marcador recorrió las 3 posiciones y termina.", duration: 1900, sfx: "arrive" }
    ]
  },
  "list-maximum": {
    id: "list-maximum",
    label:
      "Diagrama: el mayor hasta ahora arranca en 7; llega 3 y no cambia, llega 9 y se reemplaza, llega 4 y queda 9 en la posición 3",
    beats: [
      { caption: "El mejor hasta ahora arranca con el primer valor.", duration: 1600, sfx: "drop" },
      { caption: "Llega 3: no es mayor que 7, no se cambia.", duration: 1800, sfx: "tick" },
      { caption: "Llega 9: es mayor, el mejor pasa a 9.", duration: 1900, sfx: "process" },
      { caption: "Llega 4: no supera a 9; el mayor es 9.", duration: 1900, sfx: "arrive" }
    ]
  },
  "linear-search": {
    id: "linear-search",
    label:
      "Diagrama: se busca el 16 en la lista desordenada 15, 4, 23, 16 y 8 revisando las posiciones 1, 2, 3 y 4 hasta encontrarlo",
    beats: [
      { caption: "Buscamos el 16 en una lista desordenada.", duration: 1400, sfx: "drop" },
      { caption: "Se revisa la posición 1: hay 15, no es.", duration: 1400, sfx: "tick" },
      { caption: "Se revisa la posición 2: hay 4, no es.", duration: 1400, sfx: "tick" },
      { caption: "Se revisa la posición 3: hay 23, no es.", duration: 1400, sfx: "tick" },
      { caption: "En la posición 4 está el 16: encontrado.", duration: 1900, sfx: "arrive" }
    ]
  },
  "binary-search": {
    id: "binary-search",
    label:
      "Diagrama: en la lista ordenada 2, 5, 8, 12, 16, 23, 38 se busca el 38 con inicio, medio y fin, descartando la mitad izquierda en cada paso",
    beats: [
      { caption: "En una lista ordenada se busca el 38.", duration: 1400, sfx: "drop" },
      { caption: "inicio 1, fin 7; medio (1+7) DIV 2 = 4.", duration: 1800, sfx: "process" },
      { caption: "12 es menor que 38: se descarta la mitad izquierda.", duration: 1700, sfx: "branch" },
      { caption: "inicio 5, fin 7; medio 6: 23 es menor, sigue la derecha.", duration: 1800, sfx: "tick" },
      { caption: "inicio 7, fin 7, medio 7: aparece el 38.", duration: 1800, sfx: "arrive" }
    ]
  },
  "selection-sort": {
    id: "selection-sort",
    label:
      "Diagrama: en la lista 5, 2, 4, 1 el menor de la parte sin ordenar se mueve al frente hasta quedar 1, 2, 4, 5",
    beats: [
      { caption: "Selección: en la parte sin ordenar se busca el menor.", duration: 1500, sfx: "drop" },
      { caption: "El menor de 5, 2, 4 y 1 es 1: va primero.", duration: 1700, sfx: "travel" },
      { caption: "La parte sin ordenar es 2, 4, 5: el menor es 2.", duration: 1700, sfx: "tick" },
      { caption: "Después el menor es 4 y al final queda 5.", duration: 1600, sfx: "tick" },
      { caption: "La lista queda ordenada: 1, 2, 4 y 5.", duration: 1800, sfx: "arrive" }
    ]
  },
  "bubble-sort": {
    id: "bubble-sort",
    label:
      "Diagrama: burbujeo: en la lista 5, 2, 4, 1 los vecinos en el orden equivocado se cambian y el mayor queda al final hasta ordenar 1, 2, 4, 5",
    beats: [
      { caption: "Burbujeo: se comparan vecinos y se cambian si están al revés.", duration: 1600, sfx: "drop" },
      { caption: "5 y 2 están al revés: se cambian.", duration: 1400, sfx: "travel" },
      { caption: "El 5 sigue avanzando hasta quedar último.", duration: 1600, sfx: "tick" },
      { caption: "Luego el 4 queda en su lugar, antes del 5.", duration: 1500, sfx: "tick" },
      { caption: "Al final la lista queda ordenada: 1, 2, 4 y 5.", duration: 1800, sfx: "arrive" }
    ]
  },
  "insertion-sort": {
    id: "insertion-sort",
    label:
      "Diagrama: cada valor de la lista 5, 2, 4, 1 se inserta en su lugar entre los que ya están ordenados hasta quedar 1, 2, 4, 5",
    beats: [
      { caption: "Inserción: la primera parte ya está ordenada.", duration: 1500, sfx: "drop" },
      { caption: "Llega el 2 y se inserta antes del 5.", duration: 1600, sfx: "travel" },
      { caption: "Llega el 4 y se ubica entre 2 y 5.", duration: 1600, sfx: "tick" },
      { caption: "Llega el 1 y va al principio de todo.", duration: 1600, sfx: "tick" },
      { caption: "Cada valor encuentra su lugar entre los ordenados.", duration: 1800, sfx: "arrive" }
    ]
  },
  "growth-curves": {
    id: "growth-curves",
    label:
      "Diagrama: un solo gráfico con ejes de cantidad de datos y pasos compara las curvas constante, logarítmica, lineal y cuadrática con la misma escala",
    beats: [
      { caption: "Cuatro formas de crecer se comparan en un mismo gráfico.", duration: 1600, sfx: "process" },
      { caption: "El constante hace siempre el mismo trabajo, bien abajo.", duration: 1700, sfx: "tick" },
      { caption: "El logarítmico crece poco y el lineal sube más.", duration: 1800, sfx: "tick" },
      { caption: "El cuadrático se escapa por arriba: crece muchísimo más.", duration: 1900, sfx: "arrive" }
    ]
  },
  "step-counter": {
    id: "step-counter",
    label:
      "Diagrama: un contador de pasos arranca en 0 y suma uno por cada línea ejecutada del programa hasta llegar a 4",
    beats: [
      { caption: "Un contador de pasos arranca en 0.", duration: 1400, sfx: "drop" },
      { caption: "Se ejecuta x <- 1 y el contador sube a 1.", duration: 1400, sfx: "tick" },
      { caption: "Se ejecuta x <- x + 1 y sube a 2.", duration: 1400, sfx: "tick" },
      { caption: "Otra línea más y el contador ahora vale 3.", duration: 1400, sfx: "tick" },
      { caption: "Al final el contador marca 4 pasos ejecutados.", duration: 1600, sfx: "arrive" }
    ]
  },
  "recursion-stack": {
    id: "recursion-stack",
    label:
      "Diagrama: las llamadas factorial(3), factorial(2), factorial(1) y factorial(0) se apilan hasta el caso base y después vuelven una por una dando 6",
    beats: [
      { caption: "Cada llamada se apila y espera a la siguiente.", duration: 1500, sfx: "process" },
      { caption: "factorial(3) llama a factorial(2) y factorial(2) a factorial(1).", duration: 1500, sfx: "travel" },
      { caption: "factorial(1) llama a factorial(0): es el caso base.", duration: 1600, sfx: "branch" },
      { caption: "El caso base devuelve 1 y la pila empieza a volver.", duration: 1800, sfx: "tick" },
      { caption: "Vuelven factorial(1), factorial(2) y factorial(3): el resultado es 6.", duration: 1900, sfx: "arrive" }
    ]
  },
  "divide-conquer": {
    id: "divide-conquer",
    label:
      "Diagrama: el mayor de [4, 9, 2, 7] se parte en [4, 9] y [2, 7], cada mitad se parte en valores sueltos, las mitades responden 9 y 7 y al juntar queda 9",
    beats: [
      { caption: "Se parte [4, 9, 2, 7] en [4, 9] y [2, 7].", duration: 1700, sfx: "process" },
      { caption: "Cada mitad se parte en valores sueltos: 4, 9, 2 y 7.", duration: 1800, sfx: "branch" },
      { caption: "Resolver las mitades da 9 y 7: cada parte tiene su máximo.", duration: 1800, sfx: "tick" },
      { caption: "Juntar los resultados elige el mayor: el resultado es 9.", duration: 2000, sfx: "arrive" }
    ]
  },
  "test-cases": {
    id: "test-cases",
    label:
      "Diagrama: el programa ESCRIBIR n + n se prueba con un caso normal, uno de borde y uno inválido, y cada resultado coincide con lo esperado",
    beats: [
      { caption: "ESCRIBIR n + n se prueba con tres clases de casos.", duration: 1700, sfx: "drop" },
      { caption: "Caso normal: 5 entra y sale 10, como se esperaba.", duration: 1800, sfx: "process" },
      { caption: "Caso borde: 0 entra y sale 0, también coincide.", duration: 1800, sfx: "tick" },
      { caption: 'Caso inválido: "hola" debe dar error y da error.', duration: 1900, sfx: "arrive" }
    ]
  },
  "algorithm-properties": {
    id: "algorithm-properties",
    label:
      "Diagrama: tres controles de un buen algoritmo: es preciso, finito y siempre llega al final; da la respuesta esperada",
    beats: [
      { caption: "Un buen algoritmo se prueba con tres preguntas.", duration: 1400, sfx: "process" },
      { caption: "¿Es preciso? Cada paso dice qué hacer sin dudas.", duration: 1600, sfx: "tick" },
      { caption: "¿Finito? Siempre llega al final.", duration: 1600, sfx: "tick" },
      { caption: "¿Da la respuesta esperada? Su resultado es correcto.", duration: 1700, sfx: "tick" },
      { caption: "Si cumple las tres, el algoritmo es bueno.", duration: 1700, sfx: "arrive" }
    ]
  },
  "paradigm-lenses": {
    id: "paradigm-lenses",
    label:
      "Diagrama: el mismo problema, sumar 2, 4 y 6, se resuelve paso a paso, diciendo qué se quiere o con una función, y siempre da 12",
    beats: [
      { caption: "Hay un problema: sumar 2, 4 y 6.", duration: 1600, sfx: "drop" },
      { caption: "Una forma: dar órdenes paso a paso.", duration: 1700, sfx: "travel" },
      { caption: "Otra: decir qué resultado querés.", duration: 1700, sfx: "travel" },
      { caption: "Otra: usar una función que da el valor.", duration: 1700, sfx: "travel" },
      { caption: "Las tres llegan a 12: cambia la forma de pensar.", duration: 1900, sfx: "arrive" }
    ]
  },
  "state-changes": {
    id: "state-changes",
    label:
      "Diagrama: tres órdenes se ejecutan de arriba abajo y el valor de saldo cambia de 100 a 150 y después a 120",
    beats: [
      { caption: "Hay tres órdenes y una caja llamada saldo.", duration: 1500, sfx: "drop" },
      { caption: "La primera orden guarda 100 en saldo.", duration: 1700, sfx: "process" },
      { caption: "La segunda suma 50: saldo pasa a 150.", duration: 1700, sfx: "process" },
      { caption: "La tercera resta 30: saldo queda en 120.", duration: 1700, sfx: "process" },
      { caption: "Cada orden cambió el estado de saldo.", duration: 1700, sfx: "arrive" }
    ]
  },
  "structured-blocks": {
    id: "structured-blocks",
    label:
      "Diagrama: las tres piezas de un programa estructurado son la secuencia, la decisión y la repetición",
    beats: [
      { caption: "Un programa ordenado se arma con tres piezas.", duration: 1500, sfx: "drop" },
      { caption: "Secuencia: un paso después del otro.", duration: 1800, sfx: "tick" },
      { caption: "Decisión: se sigue un solo camino.", duration: 1800, sfx: "branch" },
      { caption: "Repetición: el paso se repite y después sale.", duration: 1900, sfx: "process" },
      { caption: "Con esas tres piezas alcanza.", duration: 1600, sfx: "arrive" }
    ]
  },
  "procedure-reuse": {
    id: "procedure-reuse",
    label:
      "Diagrama: el programa llama dos veces a saludar, una con Ana y otra con Leo, y la función está escrita una sola vez",
    beats: [
      { caption: "La función saludar está escrita una sola vez.", duration: 1600, sfx: "drop" },
      { caption: "El programa la llama con Ana.", duration: 1900, sfx: "travel" },
      { caption: "La función muestra Hola, Ana.", duration: 1500, sfx: "arrive" },
      { caption: "La llama otra vez, ahora con Leo.", duration: 1900, sfx: "travel" },
      { caption: "Misma función, otro dato: Hola, Leo.", duration: 1900, sfx: "arrive" }
    ]
  },
  "how-vs-what": {
    id: "how-vs-what",
    label:
      "Diagrama: a la izquierda se dice cómo hacerlo paso a paso, a la derecha se dice qué se quiere, y las dos formas dan Ana y Leo",
    beats: [
      { caption: "Queremos los nombres con nota 6 o más.", duration: 1500, sfx: "drop" },
      { caption: "Decir cómo: cada paso, uno por uno.", duration: 2100, sfx: "tick" },
      { caption: "Decir qué: solo la descripción del resultado.", duration: 1900, sfx: "travel" },
      { caption: "Las dos formas dan Ana y Leo.", duration: 2000, sfx: "arrive" }
    ]
  },
  "query-filter": {
    id: "query-filter",
    label:
      "Diagrama: una consulta pide los nombres con nota 6 o más; de Ana 8, Luz 4 y Leo 6 quedan Ana y Leo",
    beats: [
      { caption: "Hay tres alumnos con su nota.", duration: 1600, sfx: "drop" },
      { caption: "La consulta dice qué filas querés.", duration: 1700, sfx: "process" },
      { caption: "Ana tiene 8 y pasa al resultado.", duration: 1600, sfx: "travel" },
      { caption: "Luz tiene 4 y queda afuera.", duration: 1500, sfx: "drop" },
      { caption: "Leo tiene 6 y también pasa.", duration: 1900, sfx: "arrive" }
    ]
  },
  "object-message": {
    id: "object-message",
    label:
      "Diagrama: el objeto cuenta guarda saldo 100, recibe el mensaje depositar 50 y su saldo pasa a 150",
    beats: [
      { caption: "Un objeto junta sus datos y lo que sabe hacer.", duration: 1700, sfx: "drop" },
      { caption: "Le llega el mensaje depositar(50).", duration: 2000, sfx: "travel" },
      { caption: "El objeto usa su acción depositar.", duration: 1600, sfx: "process" },
      { caption: "Él mismo cambia su saldo a 150.", duration: 2000, sfx: "arrive" }
    ]
  },
  "objects-collaborate": {
    id: "objects-collaborate",
    label:
      "Diagrama: el objeto pedido le manda pagar 30 a cuenta; cuenta baja su saldo de 100 a 70 y responde listo; el pedido queda pagado",
    beats: [
      { caption: "Hay dos objetos: pedido y cuenta.", duration: 1600, sfx: "drop" },
      { caption: "El pedido le manda el mensaje pagar(30).", duration: 1900, sfx: "travel" },
      { caption: "La cuenta baja su saldo a 70.", duration: 1600, sfx: "process" },
      { caption: "La cuenta responde listo.", duration: 1700, sfx: "travel" },
      { caption: "El pedido queda pagado: cada uno hizo su parte.", duration: 1900, sfx: "arrive" }
    ]
  },
  "pure-function": {
    id: "pure-function",
    label:
      "Diagrama: la función doble recibe 4 y da 8; recibe 4 otra vez y vuelve a dar 8, sin cambiar nada de afuera",
    beats: [
      { caption: "doble(n) recibe un valor y devuelve otro.", duration: 1500, sfx: "drop" },
      { caption: "Entra un 4 y sale un 8.", duration: 2200, sfx: "travel" },
      { caption: "Entra otra vez un 4.", duration: 1500, sfx: "travel" },
      { caption: "Vuelve a salir un 8: siempre lo mismo.", duration: 2100, sfx: "arrive" }
    ]
  },
  "function-pipeline": {
    id: "function-pipeline",
    label:
      "Diagrama: la lista 1, 2, 3, 4 pasa por filtrar pares, que deja 2 y 4, por el doble, que da 4 y 8, y por la suma, que da 12",
    beats: [
      { caption: "Entra la lista 1, 2, 3, 4.", duration: 1600, sfx: "drop" },
      { caption: "Primera función: deja solo los pares, 2 y 4.", duration: 1900, sfx: "travel" },
      { caption: "Segunda función: da el doble, 4 y 8.", duration: 1900, sfx: "travel" },
      { caption: "Tercera función: suma todo y da 12.", duration: 1800, sfx: "travel" },
      { caption: "La lista original no cambió.", duration: 1700, sfx: "arrive" }
    ]
  },
  "facts-rules": {
    id: "facts-rules",
    label:
      "Diagrama: de dos hechos, Ana es madre de Luz y Luz es madre de Leo, y una regla sale que Ana es abuela de Leo",
    beats: [
      { caption: "Un hecho es algo que damos por cierto.", duration: 1800, sfx: "drop" },
      { caption: "Segundo hecho: Luz es madre de Leo.", duration: 1500, sfx: "drop" },
      { caption: "La regla dice cuándo alguien es abuela.", duration: 1900, sfx: "process" },
      { caption: "Los dos hechos encajan en la regla.", duration: 1700, sfx: "travel" },
      { caption: "Conclusión: Ana es abuela de Leo.", duration: 1800, sfx: "arrive" }
    ]
  },
  "event-flow": {
    id: "event-flow",
    label:
      "Diagrama: el programa espera; alguien toca comprar, el evento llega a su reacción y el carrito pasa de 0 a 1",
    beats: [
      { caption: "El programa está esperando.", duration: 1700, sfx: "drop" },
      { caption: "Alguien toca el botón: eso es un evento.", duration: 1900, sfx: "tick" },
      { caption: "El evento llega a la reacción preparada.", duration: 1800, sfx: "travel" },
      { caption: "La reacción suma 1 al carrito.", duration: 1600, sfx: "process" },
      { caption: "Y el programa vuelve a esperar.", duration: 1600, sfx: "arrive" }
    ]
  },
  "reactive-cells": {
    id: "reactive-cells",
    label:
      "Diagrama: total depende de precio y cantidad; al cambiar cantidad de 2 a 3, total pasa solo de 20 a 30",
    beats: [
      { caption: "total depende de precio y de cantidad.", duration: 1700, sfx: "drop" },
      { caption: "Con 10 y 2, total vale 20.", duration: 1700, sfx: "process" },
      { caption: "Cambia cantidad: ahora es 3.", duration: 1700, sfx: "tick" },
      { caption: "El cambio viaja hasta total.", duration: 1600, sfx: "travel" },
      { caption: "total se actualiza solo: 30.", duration: 1700, sfx: "arrive" }
    ]
  },
  "paradigm-mix": {
    id: "paradigm-mix",
    label:
      "Diagrama: una misma tienda usa eventos en la pantalla, objetos para el carrito, funciones para el total y consultas para los datos",
    beats: [
      { caption: "Una tienda no usa una sola forma de pensar.", duration: 1600, sfx: "drop" },
      { caption: "La pantalla reacciona a eventos.", duration: 1500, sfx: "tick" },
      { caption: "El carrito es un objeto.", duration: 1500, sfx: "tick" },
      { caption: "El total, función; los productos, una consulta.", duration: 2300, sfx: "tick" },
      { caption: "Cada parte usa la forma que le conviene.", duration: 1700, sfx: "arrive" }
    ]
  },
  "class-mold": {
    id: "class-mold",
    label:
      "Diagrama: de la clase Perro, que pide nombre y edad, salen dos objetos: rocco, con Rocco y 3, y nina, con Nina y 5",
    beats: [
      { caption: "Una clase es un molde: dice qué datos hay.", duration: 1700, sfx: "drop" },
      { caption: "Con el molde se crea un objeto: rocco.", duration: 1900, sfx: "travel" },
      { caption: "Con el mismo molde se crea otro: nina.", duration: 1900, sfx: "travel" },
      { caption: "Misma forma, datos distintos.", duration: 1700, sfx: "arrive" }
    ]
  },
  "own-state": {
    id: "own-state",
    label:
      "Diagrama: dos objetos de la misma clase, locales y visitas, guardan sus goles; el mensaje gol llega solo a locales y su cuenta pasa de 0 a 1",
    beats: [
      { caption: "Dos objetos del mismo molde, cada uno en 0.", duration: 1600, sfx: "drop" },
      { caption: "El mensaje gol() va solo para locales.", duration: 1900, sfx: "travel" },
      { caption: "locales suma uno: ahora tiene 1.", duration: 1500, sfx: "process" },
      { caption: "visitas no se enteró: sigue en 0.", duration: 2000, sfx: "arrive" }
    ]
  },
  "method-call": {
    id: "method-call",
    label:
      "Diagrama: el objeto entrada tiene precio 100; recibe el mensaje total con 3, multiplica por su precio y devuelve 300",
    beats: [
      { caption: "El objeto entrada guarda su precio: 100.", duration: 1600, sfx: "drop" },
      { caption: "Le preguntan el total de 3 entradas.", duration: 1900, sfx: "travel" },
      { caption: "La acción usa el 3 y su propio precio.", duration: 1700, sfx: "process" },
      { caption: "Y devuelve el resultado: 300.", duration: 2000, sfx: "arrive" }
    ]
  },
  "constructor-build": {
    id: "constructor-build",
    label:
      "Diagrama: NUEVO Cuenta con Ana y 100 crea un objeto vacío y llena titular con Ana y saldo con 100",
    beats: [
      { caption: "NUEVO pide un objeto y le pasa datos.", duration: 1600, sfx: "drop" },
      { caption: "Primero aparece el objeto, sin datos.", duration: 1500, sfx: "process" },
      { caption: "El primer dato va a titular: Ana.", duration: 1700, sfx: "travel" },
      { caption: "El segundo va a saldo: 100.", duration: 1700, sfx: "travel" },
      { caption: "El objeto nace listo para usarse.", duration: 1600, sfx: "arrive" }
    ]
  },
  "capsule-guard": {
    id: "capsule-guard",
    label:
      "Diagrama: el saldo es privado; un cambio directo a menos 50 rebota en la pared, y el mensaje retirar 30 entra por la acción y deja 70",
    beats: [
      { caption: "El saldo está adentro y es privado.", duration: 1600, sfx: "drop" },
      { caption: "Alguien intenta cambiarlo de afuera: rebota.", duration: 2000, sfx: "branch" },
      { caption: "El mensaje retirar(30) entra por su puerta.", duration: 1900, sfx: "travel" },
      { caption: "La acción revisa y resta: quedan 70.", duration: 2000, sfx: "arrive" }
    ]
  },
  "has-a": {
    id: "has-a",
    label:
      "Diagrama: el objeto auto tiene un motor; recibe arrancar, le pide a su motor que encienda y el motor pasa de apagado a prendido",
    beats: [
      { caption: "Un auto tiene un motor: otro objeto.", duration: 1700, sfx: "drop" },
      { caption: "Al auto le piden arrancar().", duration: 1700, sfx: "travel" },
      { caption: "El auto le pide a su motor encender().", duration: 1700, sfx: "process" },
      { caption: "El motor cambia su propio estado.", duration: 1500, sfx: "tick" },
      { caption: "El auto anda gracias a una parte.", duration: 1600, sfx: "arrive" }
    ]
  },
  "inherit-tree": {
    id: "inherit-tree",
    label:
      "Diagrama: Animal tiene nombre y la acción comer; Perro y Gato heredan las dos cosas y cada uno agrega la suya: ladrar y maullar",
    beats: [
      { caption: "Animal tiene un nombre y sabe comer.", duration: 1700, sfx: "drop" },
      { caption: "Perro es un Animal: recibe todo eso.", duration: 1800, sfx: "travel" },
      { caption: "Y agrega lo suyo: ladrar().", duration: 1400, sfx: "tick" },
      { caption: "Gato también hereda, y agrega maullar().", duration: 2000, sfx: "travel" },
      { caption: "Lo común se escribió una sola vez.", duration: 1700, sfx: "arrive" }
    ]
  },
  "override-action": {
    id: "override-action",
    label:
      "Diagrama: Ave dice que se mueve volando; Pinguino es un Ave, pero reemplaza esa acción y se mueve nadando",
    beats: [
      { caption: "Un Ave se mueve volando.", duration: 1500, sfx: "drop" },
      { caption: "Pinguino hereda esa acción.", duration: 1700, sfx: "travel" },
      { caption: "Pero no le sirve: la reemplaza.", duration: 1700, sfx: "branch" },
      { caption: "Ahora un pingüino se mueve nadando.", duration: 1700, sfx: "process" },
      { caption: "Ave sigue igual: cambió solo Pinguino.", duration: 1700, sfx: "arrive" }
    ]
  },
  "same-message": {
    id: "same-message",
    label:
      "Diagrama: el mismo mensaje sonar llega a un timbre, una alarma y un celular, y cada uno responde distinto: ding, uiuu y trin",
    beats: [
      { caption: "Tres objetos distintos saben sonar().", duration: 1600, sfx: "drop" },
      { caption: "Se manda el mismo mensaje a los tres.", duration: 1900, sfx: "travel" },
      { caption: "Cada uno responde a su manera.", duration: 2000, sfx: "process" },
      { caption: "Un mensaje, muchas respuestas.", duration: 1700, sfx: "arrive" }
    ]
  },
  "contract-check": {
    id: "contract-check",
    label:
      "Diagrama: el contrato Pagable pide la acción pagar; Tarjeta y Efectivo la tienen y cumplen; Cupon no la tiene y no cumple",
    beats: [
      { caption: "Un contrato dice qué hay que saber hacer.", duration: 1700, sfx: "drop" },
      { caption: "Tarjeta tiene pagar(): cumple.", duration: 1700, sfx: "tick" },
      { caption: "Efectivo también: cumple.", duration: 1600, sfx: "tick" },
      { caption: "Cupon no tiene pagar(): no cumple.", duration: 1800, sfx: "branch" },
      { caption: "Quien cumple, se puede usar para pagar.", duration: 1700, sfx: "arrive" }
    ]
  },
  "responsibility-split": {
    id: "responsibility-split",
    label:
      "Diagrama: una clase Tienda que cobra, imprime y guarda se reparte en tres clases: Caja, Ticket y Archivo, con una tarea cada una",
    beats: [
      { caption: "Tienda hace demasiado: tres tareas.", duration: 1700, sfx: "drop" },
      { caption: "Cobrar pasa a Caja.", duration: 1500, sfx: "travel" },
      { caption: "Imprimir pasa a Ticket.", duration: 1500, sfx: "travel" },
      { caption: "Guardar pasa a Archivo.", duration: 1500, sfx: "travel" },
      { caption: "Ahora cada clase tiene un solo motivo para cambiar.", duration: 1900, sfx: "arrive" }
    ]
  },
  "composition-swap": {
    id: "composition-swap",
    label:
      "Diagrama: un robot tiene una pieza para moverse; se cambia la pieza ruedas por la pieza patas y el robot sigue siendo el mismo",
    beats: [
      { caption: "El robot tiene una pieza para moverse.", duration: 1700, sfx: "drop" },
      { caption: "Hoy es ruedas: el robot rueda.", duration: 1500, sfx: "process" },
      { caption: "Sale una pieza y entra otra: patas.", duration: 2000, sfx: "travel" },
      { caption: "El mismo robot ahora camina.", duration: 1600, sfx: "process" },
      { caption: "Se cambió una parte, no el robot.", duration: 1600, sfx: "arrive" }
    ]
  }
};
