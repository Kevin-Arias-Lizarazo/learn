import { checkProgram, programLines, runPseudocode, type ProgramTest } from "../../packages/shared/src/pseudocode/index";
import {
  EDITOR_KEYS,
  INDENT,
  failureBlocks,
  insertAt,
  shownLines,
  textAfterTyping,
  type FailureBlock
} from "../../apps/mobile/src/logic/codeEditor";

interface Item {
  id: string;
  group: string;
  title: string;
  prompt: string;
  starter?: string[];
  mustUse?: string[];
  avoid?: string[];
  tests: ProgramTest[];
  solution: string[];
}

const FREE = 'INICIO\n  LEER nombre\n  ESCRIBIR "Hola, ", nombre\nFIN';
const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const editor = find<HTMLTextAreaElement>("editor");
const inputs = find<HTMLTextAreaElement>("inputs");
const picker = find<HTMLSelectElement>("picker");
const result = find("result");
const numbers = find("numbers");
const items: Item[] = await (await fetch("/exercises.json")).json();
let item: Item | undefined;
let before = "";

function el(tag: string, className: string, text = ""): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function drawNumbers(wrong?: number) {
  numbers.replaceChildren(
    ...programLines(editor.value).map((_, i) => el("div", i + 1 === wrong ? "wrong" : "", String(i + 1)))
  );
  editor.style.height = "auto";
  editor.style.height = `${editor.scrollHeight}px`;
}

function setText(text: string, cursor = text.length) {
  editor.value = before = text;
  editor.setSelectionRange(cursor, cursor);
  drawNumbers();
}

function show(title: string, tone: string, blocks: FailureBlock[]) {
  result.replaceChildren(el("h2", tone, title));
  for (const block of blocks) {
    result.append(el("h3", "", block.title));
    if (block.text) result.append(el("p", "", block.text));
    if (block.lines) result.append(el("pre", "", block.lines.join("\n")));
  }
}

function run() {
  const start = performance.now();
  const data = inputs.value === "" ? [] : programLines(inputs.value);
  const { output, error } = runPseudocode(programLines(editor.value), data);
  const time = `${Math.max(1, Math.round(performance.now() - start))} ms`;
  drawNumbers(error?.line);
  show(error ? `Se cortó (${time})` : `Terminó (${time})`, error ? "bad" : "good", [
    { title: "Mostró", lines: shownLines(output) },
    ...(error ? failureBlocks(error) : [])
  ]);
}

function check() {
  if (!item) return;
  const failure = checkProgram(programLines(editor.value), item);
  drawNumbers(failure && "line" in failure ? failure.line : undefined);
  if (failure) return show("Todavía no", "bad", failureBlocks(failure));
  show("¡Correcto!", "good", [
    { title: `Pruebas pasadas: ${item.tests.length} de ${item.tests.length}` },
    { title: "Una forma de hacerlo", lines: item.solution }
  ]);
}

function choose() {
  item = items.find((one) => one.id === picker.value);
  find("prompt").textContent =
    item?.prompt ?? "Escribí lo que quieras. Cada dato que lee el programa va en una línea de «Datos».";
  find("words").textContent = [
    item?.mustUse && `Usá: ${item.mustUse.join(", ")}`,
    item?.avoid && `No uses: ${item.avoid.join(", ")}`
  ]
    .filter(Boolean)
    .join(" · ");
  find("expected").textContent = item ? `Tiene que mostrar:\n${item.tests[0]!.output.join("\n")}` : "";
  inputs.value = item ? item.tests[0]!.inputs.join("\n") : "Ana";
  for (const id of ["check", "solution"]) find<HTMLButtonElement>(id).disabled = !item;
  setText(item ? (item.starter ?? []).join("\n") : FREE);
  result.replaceChildren();
}

function insert(piece: string) {
  const { text, cursor } = insertAt(editor.value, { start: editor.selectionStart, end: editor.selectionEnd }, piece);
  setText(text, cursor);
  editor.focus();
}

editor.addEventListener("input", () => {
  const at = Math.max(0, editor.selectionStart - 1);
  const { text, cursor } = textAfterTyping(before, editor.value, { start: at, end: at });
  if (cursor === undefined) {
    before = editor.value;
    drawNumbers();
  } else setText(text, cursor);
});
editor.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && !event.shiftKey) {
    event.preventDefault();
    insert(INDENT);
  } else if (event.key === "Enter" && event.ctrlKey) {
    event.preventDefault();
    run();
  }
});

for (const sign of EDITOR_KEYS) {
  const button = el("button", "sign", sign.label) as HTMLButtonElement;
  button.title = sign.name;
  button.addEventListener("click", () => insert(sign.text));
  find("signs").append(button);
}
for (const group of new Set(items.map((one) => one.group))) {
  const options = document.createElement("optgroup");
  options.label = group;
  options.append(...items.filter((one) => one.group === group).map((one) => new Option(one.title, one.id)));
  picker.append(options);
}
picker.addEventListener("change", choose);
find("run").addEventListener("click", run);
find("check").addEventListener("click", check);
find("solution").addEventListener("click", () => item && setText(item.solution.join("\n")));
choose();
