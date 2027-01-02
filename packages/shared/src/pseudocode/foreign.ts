/** How other languages, and other courses, write what this one writes in another way. */

/** Signs, and words between the parts of a line. */
export const FOREIGN_PARTS: ReadonlyMap<string, string> = new Map([
  ["=>", ">="],
  ["=<", "<="],
  ["===", "=="],
  ["!==", "!="],
  ["&&", "Y"],
  ["&", "Y"],
  ["||", "O"],
  ["|", "O"],
  ["!", "NO"],
  ["%", "MOD"],
  ["AND", "Y"],
  ["OR", "O"],
  ["THEN", "ENTONCES"],
  ["DO", "HACER"],
  ["TO", "HASTA"],
  ["STEP", "PASO"]
]);

/** Words that go before a value. */
export const FOREIGN_BEFORE: ReadonlyMap<string, string> = new Map([
  ["NOT", "NO"],
  ["NEW", "NUEVO"]
]);

/** Words that start a line. */
export const FOREIGN_STARTS: ReadonlyMap<string, string> = new Map([
  ["IF", "SI"],
  ["ELSE", "SI NO"],
  ["ELIF", "SI NO"],
  ["ELSEIF", "SI NO"],
  ["SINO", "SI NO"],
  ["FOR", "PARA"],
  ["FOREACH", "PARA CADA"],
  ["WHILE", "MIENTRAS"],
  ["RETURN", "RETORNAR"],
  ["DEVOLVER", "RETORNAR"],
  ["PRINT", "ESCRIBIR"],
  ["PRINTLN", "ESCRIBIR"],
  ["PRINTF", "ESCRIBIR"],
  ["IMPRIMIR", "ESCRIBIR"],
  ["INPUT", "LEER"],
  ["READ", "LEER"],
  ["FUNCTION", "FUNCION"],
  ["DEF", "FUNCION"],
  ["CLASS", "CLASE"],
  ["BEGIN", "INICIO"],
  ["END", "FIN"]
]);

/** Words that say which kind of name comes next; here a name has no kind. */
export const FOREIGN_KINDS: ReadonlySet<string> = new Set(["LET", "VAR", "CONST", "INT", "FLOAT", "STRING", "BOOL"]);

/** Values and functions. */
export const FOREIGN_VALUES: ReadonlyMap<string, string> = new Map([
  ["TRUE", "verdadero"],
  ["FALSE", "falso"],
  ["NULL", "NADA"],
  ["NONE", "NADA"],
  ["THIS", "ESTE"],
  ["SELF", "ESTE"],
  ["LEN", "LONGITUD"],
  ["LENGTH", "LONGITUD"]
]);

export const writtenHere = (written: string, here: string) => `En este lenguaje, ${written} se escribe ${here}.`;
