/** Which icon each topic uses; the drawings are in TopicIcon. */
export type IconKind =
  | "orbit"
  | "parts"
  | "software"
  | "boundary"
  | "model"
  | "feedback"
  | "hierarchy"
  | "stars"
  | "grid"
  | "input"
  | "steps"
  | "variable"
  | "operators"
  | "condition"
  | "loop"
  | "counter"
  | "function"
  | "puzzle"
  | "quality"
  | "testCases"
  | "list"
  | "traverse"
  | "linearSearch"
  | "binarySearch"
  | "sort"
  | "growth"
  | "recursion"
  | "design"
  | "lenses"
  | "blocks"
  | "table"
  | "object"
  | "logic"
  | "event"
  | "scale"
  | "compass"
  | "mold"
  | "tag"
  | "crane"
  | "lock"
  | "nested"
  | "tree"
  | "masks"
  | "contract"
  | "chain"
  | "stack"
  | "queue"
  | "key"
  | "venn"
  | "arrow"
  | "factory"
  | "funnel"
  | "merge"
  | "missing"
  | "flag"
  | "talk"
  | "pencil"
  | "card"
  | "flow"
  | "building"
  | "layers"
  | "server"
  | "cylinder"
  | "split"
  | "mail"
  | "wrench"
  | "bell"
  | "plug"
  | "undo";

/** Topic ids of the algorithms section, keyed before keyword matching. */
const ALGO_TOPIC_ICONS: Record<string, IconKind> = {
  "algo-bueno": "quality",
  "algo-casos": "testCases",
  "algo-listas": "list",
  "algo-recorrer": "traverse",
  "algo-lineal": "linearSearch",
  "algo-binaria": "binarySearch",
  "algo-ordenar": "sort",
  "algo-pasos": "growth",
  "algo-recursion": "recursion",
  "algo-recursividad": "recursion",
  "algo-elegir": "design",
  "algo-diseno": "design",
  "algo-elegir-disenar": "design",
  "algo-elegir-y-disenar": "design"
};

/** Topic ids of the paradigms section. Their "para-" prefix is not the PARA loop. */
const PARADIGM_TOPIC_ICONS: Record<string, IconKind> = {
  "para-que-es": "lenses",
  "para-imperativo": "steps",
  "para-estructurado": "blocks",
  "para-declarativo": "table",
  "para-objetos": "object",
  "para-funcional": "function",
  "para-logico": "logic",
  "para-eventos": "event",
  "para-comparar": "scale",
  "para-elegir": "compass"
};

/** Topic ids of the objects section. */
const OBJECT_TOPIC_ICONS: Record<string, IconKind> = {
  "obj-clases": "mold",
  "obj-atributos": "tag",
  "obj-acciones": "event",
  "obj-construir": "crane",
  "obj-encapsular": "lock",
  "obj-componer": "nested",
  "obj-herencia": "tree",
  "obj-polimorfismo": "masks",
  "obj-contratos": "contract",
  "obj-diseno": "design"
};

/** Topic ids of the data structures section. */
const STRUCTURE_TOPIC_ICONS: Record<string, IconKind> = {
  "estr-que-es": "puzzle",
  "estr-vectores": "table",
  "estr-listas": "list",
  "estr-enlazadas": "chain",
  "estr-pilas": "stack",
  "estr-colas": "queue",
  "estr-mapas": "key",
  "estr-conjuntos": "venn",
  "estr-arboles": "tree",
  "estr-elegir": "compass"
};

/** Topic ids of the functional section. */
const FUNCTIONAL_TOPIC_ICONS: Record<string, IconKind> = {
  "func-puras": "function",
  "func-inmutable": "lock",
  "func-valores": "arrow",
  "func-fabricas": "factory",
  "func-listas": "funnel",
  "func-reducir": "merge",
  "func-componer": "chain",
  "func-recursion": "recursion",
  "func-ausentes": "missing",
  "func-pensar": "design"
};

/** Topic ids of the requirements section. */
const REQUIREMENT_TOPIC_ICONS: Record<string, IconKind> = {
  "req-que-es": "flag",
  "req-levantar": "talk",
  "req-escribir": "pencil",
  "req-historias": "card",
  "req-casos": "steps",
  "req-procesos": "flow",
  "req-mejorar": "growth",
  "req-datos": "table",
  "req-priorizar": "scale",
  "req-acompanar": "testCases"
};

/** Topic ids of the architecture section. */
const ARCHITECTURE_TOPIC_ICONS: Record<string, IconKind> = {
  "arq-que-es": "building",
  "arq-modulos": "blocks",
  "arq-capas": "layers",
  "arq-depender": "contract",
  "arq-servidor": "server",
  "arq-datos": "cylinder",
  "arq-estilos": "split",
  "arq-mensajes": "mail",
  "arq-fallas": "wrench",
  "arq-decidir": "compass"
};

/** Topic ids of the patterns section. */
const PATTERN_TOPIC_ICONS: Record<string, IconKind> = {
  "pat-que-es": "stars",
  "pat-crear": "factory",
  "pat-estrategia": "steps",
  "pat-observador": "bell",
  "pat-conectar": "plug",
  "pat-envolver": "nested",
  "pat-comando": "undo",
  "pat-estado": "loop",
  "pat-recorrer": "tree",
  "pat-combinar": "puzzle"
};

const OWN_ICONS: Record<string, IconKind> = {
  ...PARADIGM_TOPIC_ICONS,
  ...OBJECT_TOPIC_ICONS,
  ...STRUCTURE_TOPIC_ICONS,
  ...FUNCTIONAL_TOPIC_ICONS,
  ...REQUIREMENT_TOPIC_ICONS,
  ...ARCHITECTURE_TOPIC_ICONS,
  ...PATTERN_TOPIC_ICONS
};

/** Deterministic icon choice from the topic name, falling back to its position. */
export function iconKindFor(topicId: string, title: string): IconKind {
  const own = OWN_ICONS[topicId];
  if (own) return own;
  const key = `${topicId} ${title}`.toLowerCase();
  if (topicId.startsWith("algo-")) {
    const mapped = ALGO_TOPIC_ICONS[topicId];
    if (mapped) return mapped;
    if (/recurs/.test(key)) return "recursion";
    if (/binaria|binary/.test(key)) return "binarySearch";
    if (/lineal|uno-por-uno|buscar/.test(key)) return "linearSearch";
    if (/recorrer|recorrido|traverse/.test(key)) return "traverse";
    if (/ordenar|orden|burbuja|burbujeo|seleccion|insercion|sort/.test(key)) return "sort";
    if (/pasos|crecimiento|growth|contar/.test(key)) return "growth";
    if (/caso|probar|prueba|test/.test(key)) return "testCases";
    if (/elegir|disen|design/.test(key)) return "design";
    if (/bueno|propiedad|calidad/.test(key)) return "quality";
    if (/lista/.test(key)) return "list";
    return "steps";
  }
  if (/algoritmo|paso/.test(key)) return "steps";
  if (/variable/.test(key)) return "variable";
  if (/leer|entrada|input/.test(key)) return "input";
  if (/operador|precedencia|aritm/.test(key)) return "operators";
  if (/condicional|decisi|si\b/.test(key)) return "condition";
  if (/bucle|repet|mientras|para\b/.test(key)) return "loop";
  if (/contador|acumul|contar/.test(key)) return "counter";
  if (/funci|procedim/.test(key)) return "function";
  if (/problema|resolver/.test(key)) return "puzzle";
  if (/retroaliment|feedback|ciclo/.test(key)) return "feedback";
  if (/subsistema|jerarqu/.test(key)) return "hierarchy";
  if (/propiedad|sinergia|emergencia|entrop/.test(key)) return "stars";
  if (/tipo/.test(key)) return "grid";
  if (/limite|límite|entorno|frontera/.test(key)) return "boundary";
  if (/modelar|modelo/.test(key)) return "model";
  if (/software|programa/.test(key)) return "software";
  if (/parte|relacion|relación/.test(key)) return "parts";
  if (/sistema/.test(key)) return "orbit";
  const fallback: IconKind[] = ["orbit", "steps", "variable", "input", "operators"];
  return fallback[Math.abs(hash(topicId)) % fallback.length]!;
}

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return h;
}
