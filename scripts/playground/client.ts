import { checkProgram, programLines, runPseudocode, type ProgramTest } from "../../packages/shared/src/pseudocode/index";
import { hasWindow, openProgram } from "../../packages/shared/src/index";
import { windowOn } from "./window";
import { WINDOWS } from "./windows";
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
const preview = find("preview");
const live = find("live");
const see = find<HTMLButtonElement>("see");
const full = find("full");
const items: Item[] = await (await fetch("/exercises.json")).json();
let item: Item | undefined;
let before = "";
let stop = () => {};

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
  // With the bar of the long lines, when there is one.
  editor.style.height = `${editor.scrollHeight + editor.offsetHeight - editor.clientHeight}px`;
  see.disabled = !hasWindow(programLines(editor.value));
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

/** Opens the program from the beginning; only one is open at a time. */
function openWindow(host: HTMLElement, heading: HTMLElement, onError: (message: string) => void = () => {}) {
  stop();
  let told = "";
  const tell = () => {
    const { output, error } = session;
    const news = JSON.stringify([output, error]);
    if (news === told) return;
    told = news;
    drawNumbers(error?.line);
    if (!error && output.length === 0) return result.replaceChildren();
    show(error ? "Se cortó" : "En marcha", error ? "bad" : "good", [
      ...(output.length > 0 ? [{ title: "Mostró", lines: shownLines(output) }] : []),
      ...(error ? failureBlocks(error) : [])
    ]);
    if (error) onError(`Se cortó en la línea ${error.line}. ${error.message}`);
  };
  const draw = () => {
    page.draw(session.view);
    heading.textContent = session.view.title || "Tu ventana";
    tell();
  };
  const page = windowOn(host, (event) => {
    session.send(event);
    draw();
  });
  const session = openProgram(programLines(editor.value), page.device);
  draw();
  stop = () => {
    session.close();
    page.close();
    stop = () => {};
  };
}

const focusWindow = (host: HTMLElement) => host.querySelector<HTMLElement>(".window")!.focus({ preventScroll: true });

function tryWindow() {
  preview.hidden = false;
  openWindow(live, find("live-title"));
}

function openFull() {
  full.hidden = false;
  document.querySelector("main")!.inert = document.querySelector("header")!.inert = true;
  const problem = find("full-error");
  problem.textContent = "";
  openWindow(find("full-window"), find("full-title"), (message) => (problem.textContent = message));
  focusWindow(find("full-window"));
}

function closeFull() {
  stop();
  find("full-window").replaceChildren();
  full.hidden = true;
  document.querySelector("main")!.inert = document.querySelector("header")!.inert = false;
  live.replaceChildren(el("p", "", "Está cerrada. «Probar» la abre desde el principio."));
  see.focus();
}

function run() {
  if (hasWindow(programLines(editor.value))) {
    tryWindow();
    return focusWindow(live);
  }
  stop();
  preview.hidden = true;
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
  stop();
  item = items.find((one) => one.id === picker.value);
  const example = WINDOWS.find((one) => one.id === picker.value);
  find("prompt").textContent =
    item?.prompt ??
    example?.prompt ?? "Escribí lo que quieras. Cada dato que lee el programa va en una línea de «Datos».";
  find("words").textContent = [
    item?.mustUse && `Usá: ${item.mustUse.join(", ")}`,
    item?.avoid && `No uses: ${item.avoid.join(", ")}`
  ]
    .filter(Boolean)
    .join(" · ");
  find("expected").textContent = item ? `Tiene que mostrar:\n${item.tests[0]!.output.join("\n")}` : "";
  inputs.value = item ? item.tests[0]!.inputs.join("\n") : "Ana";
  for (const id of ["check", "solution"]) find<HTMLButtonElement>(id).disabled = !item;
  setText(item ? (item.starter ?? []).join("\n") : (example?.code ?? FREE));
  editor.setSelectionRange(0, 0);
  result.replaceChildren();
  find("data").hidden = Boolean(example);
  preview.hidden = !example;
  if (example) tryWindow();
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

/** Those of a JSON, which no exercise asks for. */
const JSON_KEYS = [
  { label: "{", text: "{ ", name: "Abrir llave" },
  { label: "}", text: " }", name: "Cerrar llave" },
  { label: ":", text: ": ", name: "Dos puntos" },
  { label: ".", text: ".", name: "Punto" }
];
for (const sign of [...EDITOR_KEYS, ...JSON_KEYS]) {
  const button = el("button", "sign", sign.label) as HTMLButtonElement;
  button.title = sign.name;
  button.addEventListener("click", () => insert(sign.text));
  find("signs").append(button);
}
const choices = [...WINDOWS.map(({ id, title }) => ({ id, title, group: "Ventanas" })), ...items];
for (const group of new Set(choices.map((one) => one.group))) {
  const options = document.createElement("optgroup");
  options.label = group;
  options.append(...choices.filter((one) => one.group === group).map((one) => new Option(one.title, one.id)));
  picker.append(options);
}
picker.addEventListener("change", choose);
find("run").addEventListener("click", run);
see.addEventListener("click", openFull);
find("back").addEventListener("click", closeFull);
find("check").addEventListener("click", check);
find("solution").addEventListener("click", () => item && setText(item.solution.join("\n")));
choose();
