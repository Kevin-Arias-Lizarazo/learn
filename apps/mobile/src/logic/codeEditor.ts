import { gotSentence, stepSentence, type ClientExercise, type ExamQuestion, type ProgramFailure } from "@learn/shared";

/** What the editor of programs does with the text, apart from how it is drawn. */

export interface Selection {
  start: number;
  end: number;
}

export const INDENT = "  ";
export const MIN_LINES = 6;
/** Lines of a result that are shown before saying how many are left. */
const MAX_SHOWN = 20;
const MAX_WIDTH = 200;

/** Signs that are hard to find on the keyboard of a phone; never words of the language. */
export const EDITOR_KEYS: readonly { label: string; text: string; name: string }[] = [
  { label: "←", text: "<-", name: "Flecha para guardar un valor" },
  { label: '"', text: '"', name: "Comillas" },
  { label: "(", text: "(", name: "Abrir paréntesis" },
  { label: ")", text: ")", name: "Cerrar paréntesis" },
  { label: "[", text: "[", name: "Abrir corchete" },
  { label: "]", text: "]", name: "Cerrar corchete" },
  { label: ",", text: ",", name: "Coma" },
  { label: "<=", text: "<=", name: "Menor o igual" },
  { label: ">=", text: ">=", name: "Mayor o igual" },
  { label: "==", text: "==", name: "Igual" },
  { label: "!=", text: "!=", name: "Distinto" },
  { label: "⇥", text: INDENT, name: "Sangría" }
];

/** Also those of a JSON, which only a program with a window needs. */
export const STUDIO_KEYS: typeof EDITOR_KEYS = [
  ...EDITOR_KEYS,
  { label: "{", text: "{ ", name: "Abrir llave" },
  { label: "}", text: " }", name: "Cerrar llave" },
  { label: ":", text: ": ", name: "Dos puntos" },
  { label: ".", text: ".", name: "Punto" }
];

/** The signs of the row of keys for an exercise. */
export const signsFor = (exercise: ClientExercise | ExamQuestion | undefined) =>
  exercise?.kind === "write_code" && "steps" in exercise.example ? STUDIO_KEYS : EDITOR_KEYS;

const BLOCK =
  /^(INICIO|SI|MIENTRAS|PARA|FUNCION|CLASE|ACCION|CONSTRUIR|CONTRATO|OBJETO|CUANDO|TABLA)(?![A-Z0-9_])(?!\s*(<-|←|=|\[|\.))/;

const plain = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

/** Spaces for the line after this one: the same, or two more when it opens a block. */
export function indentAfter(line: string): string {
  const text = line.trimStart();
  const own = line.slice(0, line.length - text.length);
  return BLOCK.test(plain(text)) ? own + INDENT : own;
}

/** Puts a piece in place of what is selected. */
export function insertAt(text: string, { start, end }: Selection, piece: string): { text: string; cursor: number } {
  const from = Math.min(start, text.length);
  return { text: text.slice(0, from) + piece + text.slice(Math.max(from, end)), cursor: from + piece.length };
}

/**
 * The text after a change made with the keyboard. When it was a line break it
 * gets its indentation, and the cursor has to go after it. Some phones tell where
 * the cursor is now before telling what was typed.
 */
export function textAfterTyping(before: string, after: string, selection: Selection): { text: string; cursor?: number } {
  const previous = Math.max(0, selection.start - 1);
  const place = [selection, { start: previous, end: previous }].find((at) => insertAt(before, at, "\n").text === after);
  if (!place) return { text: after };
  const indent = indentAfter(before.slice(0, place.start).split("\n").at(-1)!);
  const next = place.start + 1;
  return indent ? insertAt(after, { start: next, end: next }, indent) : { text: after };
}

/** As `insertAt`, or nothing when it would not fit whole. */
export function insertWithin(text: string, selection: Selection, piece: string, limit = Infinity) {
  const next = insertAt(text, selection, piece);
  return next.text.length > limit ? undefined : next;
}

/** As `textAfterTyping`, without the indentation when it would not fit. */
export function typedWithin(before: string, after: string, selection: Selection, limit = Infinity) {
  const typed = textAfterTyping(before, after, selection);
  return typed.text.length > limit ? { text: after } : typed;
}

/** Line, counted from 1, and column of a position. */
export function lineAt(text: string, position: number): { line: number; column: number } {
  const before = text.slice(0, position).split("\n");
  return { line: before.length, column: before.at(-1)!.length };
}

/** Tab writes in the field, unless Escape was pressed before it or it goes backwards. */
export const tabLeaves = ({ afterEscape, shift }: { afterEscape: boolean; shift: boolean }) => afterEscape || shift;

const cutLine = (line: string) => (line.length > MAX_WIDTH ? `${line.slice(0, MAX_WIDTH)}…` : line);

/** The last lines of a program that goes on writing. */
export function lastLines(lines: readonly string[]): string[] {
  const before = lines.length - MAX_SHOWN;
  const shown = lines.slice(-MAX_SHOWN).map(cutLine);
  return before > 0 ? [`… ${before} ${before === 1 ? "línea" : "líneas"} antes`, ...shown] : shown;
}

/** Lines of a result, short enough for a phone. */
export function shownLines(lines: readonly string[]): string[] {
  if (lines.length === 0) return ["(nada)"];
  const shown = lines.slice(0, MAX_SHOWN).map(cutLine);
  const left = lines.length - MAX_SHOWN;
  return left > 0 ? [...shown, `… y ${left} ${left === 1 ? "línea" : "líneas"} más`] : shown;
}

export interface FailureBlock {
  title: string;
  text?: string;
  lines?: string[];
}

/** Why a program is wrong, piece by piece. */
export function failureBlocks(failure: ProgramFailure, asker = "este ejercicio"): FailureBlock[] {
  if ("message" in failure) {
    return [
      ...("event" in failure ? [{ title: "Se cortó con este paso", lines: [stepSentence({ send: failure.event })] }] : []),
      { title: `Línea ${failure.line}`, text: failure.message }
    ];
  }
  if ("missing" in failure) {
    return [
      {
        title: `Falta usar ${failure.missing}`,
        text: `El resultado está bien, pero ${asker} pide usar ${failure.missing}.`
      }
    ];
  }
  if ("forbidden" in failure) {
    return [
      {
        title: `No uses ${failure.forbidden}`,
        text: `El resultado está bien, pero ${asker} pide hacerlo sin ${failure.forbidden}.`
      }
    ];
  }
  if ("step" in failure) {
    const done = failure.steps.filter((step) => "send" in step);
    return [
      ...(done.length > 0 ? [{ title: "Con estos pasos", lines: shownLines(done.map((step) => stepSentence(step))) }] : []),
      { title: "Tenía que verse", lines: shownLines([stepSentence({ see: failure.expected })]) },
      { title: "Se vio", lines: shownLines([gotSentence(failure)]) }
    ];
  }
  return [
    ...(failure.inputs.length > 0 ? [{ title: "Con estos datos", lines: shownLines(failure.inputs) }] : []),
    { title: "Tenía que mostrar", lines: shownLines(failure.expected) },
    { title: "Mostró", lines: shownLines(failure.got) }
  ];
}

/** Words of the language that the exercise asks for and those it does not allow. */
export function wordRules({ mustUse, avoid }: { mustUse?: string[]; avoid?: string[] }): string[] {
  return [...(mustUse ? [`Usá: ${mustUse.join(", ")}`] : []), ...(avoid ? [`No uses: ${avoid.join(", ")}`] : [])];
}

/** The line of the editor to point at. */
export const markedLine = (failure: ProgramFailure | undefined) =>
  failure && "line" in failure ? failure.line : undefined;
