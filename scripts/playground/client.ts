import { checkProgram, programLines, tracePseudocode, type ProgramTest } from "../../packages/shared/src/pseudocode/index";
import { hasWindow, openProgram, type ErrorCode, type Warning } from "../../packages/shared/src/index";
import { el, opens } from "./dom";
import { usesListener } from "./events";
import { errorWithHelp } from "./help";
import { eventsPanel } from "./panel";
import { grouped, isBlank, keeper, readsData, usesWindow, type Written } from "./start";
import { windowOn } from "./window";
import { WINDOWS } from "./windows";
import {
  EDITOR_KEYS,
  INDENT,
  failureBlocks,
  insertAt,
  shownLines,
  tabLeaves,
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

/** Something that can be opened in the editor. */
interface Choice {
  id: string;
  group: string;
  title: string;
  prompt: string;
  original: Written;
  /** With an answer to correct. */
  item?: Item;
}

const FREE: Choice = {
  id: "libre",
  group: "",
  title: "Escribir libre",
  prompt: "Escribí lo que quieras. Si el programa lee datos con LEER, cada uno va en una línea de «Datos».",
  original: { code: 'INICIO\n  LEER nombre\n  ESCRIBIR "Hola, ", nombre\nFIN', inputs: "Ana" }
};
const MAX_WARNINGS = 5;

const find = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const editor = find<HTMLTextAreaElement>("editor");
const inputs = find<HTMLTextAreaElement>("inputs");
const picker = find<HTMLSelectElement>("picker");
const result = find("result");
const numbers = find("numbers");
const preview = find("preview");
const live = find("live");
const stopped = find("stopped");
const windowError = find("window-error");
const events = eventsPanel(find("see-events"), find("events"));
opens(find("ask-when"), find("when-text"));

function browserStorage(): Storage | undefined {
  try {
    return localStorage;
  } catch {
    return undefined;
  }
}
const kept = keeper(browserStorage());
const items: Item[] = await (await fetch("/exercises.json")).json();
const choices: Choice[] = [
  ...WINDOWS.map(({ id, title, prompt, code }) => ({ id, title, prompt, group: "Ventanas", original: { code, inputs: "" } })),
  ...items.map((item) => ({
    id: item.id,
    group: item.group,
    title: item.title,
    prompt: item.prompt,
    original: { code: (item.starter ?? []).join("\n"), inputs: item.tests[0]!.inputs.join("\n") },
    item
  }))
];
let choice = FREE;
let before = "";
/** The program whose window is open. */
let running = false;
let isFull = false;
let stop = () => {};

const isWindow = () => usesWindow(editor.value) || hasWindow(programLines(editor.value));
const isChanged = () => editor.value !== choice.original.code || inputs.value !== choice.original.inputs;

function drawNumbers(wrong?: number) {
  numbers.replaceChildren(
    ...programLines(editor.value).map((_, i) => el("div", i + 1 === wrong ? "wrong" : "", String(i + 1)))
  );
  editor.style.height = "auto";
  // With the bar of the long lines, when there is one.
  editor.style.height = `${editor.scrollHeight + editor.offsetHeight - editor.clientHeight}px`;
  find("when").hidden = !usesListener(editor.value);
  find("data").hidden = isWindow() || !readsData(editor.value);
}

/** Keeps in the browser what is written now. */
function keep() {
  const isKept = kept.write(choice.id, { code: editor.value, inputs: inputs.value }, choice.original);
  find("reset").hidden = !isChanged();
  find("saved").textContent = !isKept
    ? "Este navegador no deja guardar: copiá tu programa antes de salir."
    : isChanged()
      ? "Guardado acá"
      : "";
}

function setText(text: string, cursor = text.length) {
  editor.value = before = text;
  editor.setSelectionRange(cursor, cursor);
  drawNumbers();
}

/** Brings what happened into view, and the focus too when nobody is typing. */
function arrive(target: HTMLElement) {
  if (document.activeElement !== editor) target.focus({ preventScroll: true });
  target.scrollIntoView({ block: target.offsetHeight > innerHeight ? "start" : "nearest" });
}

function forgetErrors() {
  for (const part of [windowError, find("editor-error"), find("warnings"), result]) part.replaceChildren();
  drawNumbers();
}

function problem({ line, message }: { line: number; message: string }, code: ErrorCode | undefined): HTMLElement[] {
  return [el("h3", "", `Línea ${line}`), code ? errorWithHelp(message, code) : el("p", "", message)];
}

/** Marks the line and says beside the editor what is wrong in it. */
function markError(error: { line: number; message: string }, code: ErrorCode | undefined) {
  drawNumbers(error.line);
  const said = el("div", "problem");
  said.append(...problem(error, code));
  find("editor-error").replaceChildren(said);
}

/** With the code of an error, its message is in the last block. */
function show(title: string, tone: string, blocks: FailureBlock[], code?: ErrorCode) {
  result.replaceChildren(el("h2", tone, title));
  for (const block of blocks) {
    result.append(el("h3", "", block.title));
    if (block.text) result.append(code && block === blocks.at(-1) ? errorWithHelp(block.text, code) : el("p", "", block.text));
    if (block.lines) result.append(el("pre", "", block.lines.join("\n")));
  }
}

function showWarnings(warnings: readonly Warning[]) {
  const left = warnings.length - MAX_WARNINGS;
  find("warnings").replaceChildren(
    ...warnings.slice(0, MAX_WARNINGS).map(({ line, code, message }) => {
      const one = el("div", "warning");
      one.append(el("h3", "", `Aviso · línea ${line}`), errorWithHelp(message, code));
      return one;
    }),
    ...(left > 0 ? [el("p", "hint", `… y ${left} ${left === 1 ? "aviso" : "avisos"} más`)] : [])
  );
}

/** Opens the window from the beginning; only one is open at a time. */
function openWindow() {
  stop();
  forgetErrors();
  events.clear();
  preview.hidden = false;
  stopped.hidden = true;
  const told = { output: "[]", warnings: "[]" };
  /** Whether something changed since it was told, so what is open in the page stays open. */
  const isNew = (what: keyof typeof told, value: unknown) => {
    const news = JSON.stringify(value);
    const changed = told[what] !== news;
    told[what] = news;
    return changed;
  };
  const tell = () => {
    const { output, error, warnings } = session;
    if (isNew("output", output)) show("En marcha", "good", [{ title: "Mostró", lines: shownLines(output) }]);
    if (isNew("warnings", warnings)) showWarnings(warnings);
    if (!error || !running) return;
    running = false;
    const wasUsed = live.contains(document.activeElement);
    page.halt();
    stopped.hidden = false;
    markError(error, error.code);
    windowError.replaceChildren(...problem(error, error.code));
    if (wasUsed) arrive(windowError);
  };
  const draw = () => {
    page.draw(session.view);
    find("live-title").textContent = session.view.title || "Tu ventana";
    tell();
  };
  const page = windowOn(live, (event) => {
    if (session.error) return;
    session.send(event);
    draw();
    events.update(session);
  });
  const session = openProgram(programLines(editor.value), page.device);
  running = true;
  draw();
  events.update(session);
  stop = () => {
    session.close();
    page.close();
    running = false;
    stop = () => {};
  };
}

const theWindow = () => live.querySelector<HTMLElement>(".window")!;

/** The same window, over the rest of the page: it is not moved, so it goes on as it was. */
function setFull(on: boolean) {
  isFull = on;
  preview.classList.toggle("full", on);
  document.body.classList.toggle("locked", on);
  find("back").hidden = !on;
  find("see").hidden = on;
  for (const [name, value] of [["role", "dialog"], ["aria-modal", "true"], ["aria-labelledby", "live-title"]] as const) {
    if (on) preview.setAttribute(name, value);
    else preview.removeAttribute(name);
  }
  const others = [document.querySelector("header")!, find("writing"), find("data"), find("expected"), result];
  for (const part of others) part.inert = on;
}

function openFull() {
  if (!running) openWindow();
  setFull(true);
  (running ? theWindow() : windowError).focus({ preventScroll: true });
}

function closeFull() {
  setFull(false);
  find("see").focus();
}

function run() {
  if (isBlank(editor.value)) {
    stop();
    preview.hidden = true;
    forgetErrors();
    show("Todavía no hay nada para probar", "", [{ title: "Para empezar", text: "Escribí una línea o elegí un ejemplo en Inicio: después se cambia lo que quieras." }]);
    return arrive(result);
  }
  if (isWindow()) {
    openWindow();
    // The title and the window; after a failure, why.
    if (!running) return arrive(windowError);
    if (document.activeElement !== editor) theWindow().focus({ preventScroll: true });
    return preview.scrollIntoView({ block: preview.offsetHeight > innerHeight ? "start" : "nearest" });
  }
  stop();
  preview.hidden = true;
  forgetErrors();
  const start = performance.now();
  const data = inputs.value === "" ? [] : programLines(inputs.value);
  const { output, error, code } = tracePseudocode(programLines(editor.value), data);
  const time = `${Math.max(1, Math.round(performance.now() - start))} ms`;
  if (error) markError(error, code);
  show(error ? `Se cortó (${time})` : `Terminó (${time})`, error ? "bad" : "good", [
    { title: "Mostró", lines: shownLines(output) },
    ...(error ? failureBlocks(error) : [])
  ], code);
  arrive(result);
}

function check() {
  const { item } = choice;
  if (!item) return;
  if (isBlank(editor.value)) return run();
  stop();
  preview.hidden = true;
  forgetErrors();
  const lines = programLines(editor.value);
  const failure = checkProgram(lines, item);
  if (failure) {
    const isError = "message" in failure;
    const code = isError ? item.tests.map(({ inputs: data }) => tracePseudocode(lines, data).code).find(Boolean) : undefined;
    if (isError) markError(failure, code);
    show("Todavía no", "bad", failureBlocks(failure), code);
  } else {
    show("¡Correcto!", "good", [
      { title: `Pruebas pasadas: ${item.tests.length} de ${item.tests.length}` },
      { title: "Una forma de hacerlo", lines: item.solution }
    ]);
  }
  arrive(result);
}

/** Beside what is written, which stays as it is. */
function showSolution() {
  if (!choice.item) return;
  show("Una solución", "", [{ title: "No es la única: la tuya sigue en el editor", lines: choice.item.solution }]);
  arrive(result);
}

function startAgain() {
  if (isChanged() && !confirm("¿Volver al programa original? Se borra lo que escribiste acá.")) return;
  kept.forget(choice.id);
  open(choice);
  editor.focus();
}

function open(next: Choice) {
  stop();
  setFull(false);
  choice = next;
  const { item, prompt, id } = next;
  const { code, inputs: data } = kept.read(id) ?? next.original;
  find("prompt").textContent = prompt;
  find("words").textContent = [
    item?.mustUse && `Usá: ${item.mustUse.join(", ")}`,
    item?.avoid && `No uses: ${item.avoid.join(", ")}`
  ]
    .filter(Boolean)
    .join(" · ");
  find("expected").textContent = item ? `Tiene que mostrar:\n${item.tests[0]!.output.join("\n")}` : "";
  for (const button of ["check", "solution"]) find(button).hidden = !item;
  inputs.value = data;
  setText(code);
  editor.setSelectionRange(0, 0);
  forgetErrors();
  keep();
  preview.hidden = true;
  if (isWindow()) openWindow();
}

function drawHome() {
  const name = (group: string) => group || "Otros";
  find("list").replaceChildren(
    ...grouped(choices).map(([group, all]) => {
      const part = document.createElement("details");
      part.open = group === "Ventanas";
      const list = el("ul");
      for (const { id, title } of all) {
        const link = el("a", "", title) as HTMLAnchorElement;
        link.href = `#${encodeURIComponent(id)}`;
        if (kept.read(id)) link.append(el("span", "begun", " · con cambios tuyos"));
        const row = el("li");
        row.append(link);
        list.append(row);
      }
      part.append(el("summary", "", `${name(group)} (${all.length})`), list);
      return part;
    })
  );
}

/** The address says what is open, so going back and reloading work. */
function visit() {
  let id = "";
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    // An address that was not written by this page.
  }
  const next = id === FREE.id ? FREE : choices.find((one) => one.id === id);
  find("home").hidden = Boolean(next);
  find("work").hidden = find("to-home").hidden = !next;
  picker.value = next?.id ?? "";
  if (next) open(next);
  else {
    stop();
    setFull(false);
    drawHome();
  }
  scrollTo(0, 0);
}

function insert(piece: string) {
  const { text, cursor } = insertAt(editor.value, { start: editor.selectionStart, end: editor.selectionEnd }, piece);
  setText(text, cursor);
  keep();
  editor.focus();
}

editor.addEventListener("input", () => {
  const at = Math.max(0, editor.selectionStart - 1);
  const { text, cursor } = textAfterTyping(before, editor.value, { start: at, end: at });
  if (cursor === undefined) {
    before = editor.value;
    drawNumbers();
  } else setText(text, cursor);
  keep();
});
inputs.addEventListener("input", keep);
let afterEscape = false;
editor.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && !tabLeaves({ afterEscape, shift: event.shiftKey })) {
    event.preventDefault();
    insert(INDENT);
  } else if (event.key === "Enter" && event.ctrlKey) {
    event.preventDefault();
    run();
  }
  afterEscape = event.key === "Escape";
});
editor.addEventListener("focus", () => (afterEscape = false));
document.addEventListener("keydown", (event) => {
  if (!isFull || event.key !== "Escape") return;
  event.preventDefault();
  event.stopPropagation();
  closeFull();
}, true);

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
for (const [group, all] of grouped(choices)) {
  const options = document.createElement("optgroup");
  options.label = group;
  options.append(...all.map((one) => new Option(one.title, one.id)));
  picker.append(options);
}
find<HTMLAnchorElement>("make-window").href = `#${WINDOWS[0]!.id}`;
picker.addEventListener("change", () => (location.hash = encodeURIComponent(picker.value)));
find("run").addEventListener("click", run);
find("again").addEventListener("click", run);
find("see").addEventListener("click", openFull);
find("back").addEventListener("click", closeFull);
find("check").addEventListener("click", check);
find("solution").addEventListener("click", showSolution);
find("reset").addEventListener("click", startAgain);
addEventListener("hashchange", visit);
visit();
