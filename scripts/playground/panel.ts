import type { Happened, ProgramSession } from "../../packages/shared/src/index";
import { el, opens } from "./dom";
import { addHappened, asJson, type ShownEvent } from "./events";

/** What a window listens to and what happened in it, behind a button. */

export interface EventsPanel {
  /** Forgets everything, for a program that starts or that is not open any more. */
  clear: () => void;
  /** Tells what the last event of the program did. */
  update: (session: ProgramSession) => void;
}

/** How long the function that was called stays lit, in milliseconds. */
const LIT = 900;
/** Two pieces with the same name have a # and a number that the program does not know. */
const nameOf = (piece: string) => piece.replace(/#\d+$/, "") || "pieza sin nombre";
const callOf = (call: string | null) => call ?? "función sin nombre";

function route(piece: string, event: string): HTMLElement {
  const text = el("span", "route");
  text.append(nameOf(piece), el("span", "arrow", " → "), event, el("span", "arrow", " → "));
  return text;
}

export function eventsPanel(button: HTMLElement, host: HTMLElement): EventsPanel {
  let shown: ShownEvent[] = [];
  let told = "";
  /** Where the name of each registered function is, by what calls it. */
  let calls = new Map<string, HTMLElement>();
  const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
  const registered = el("ul");
  const events = el("ol");
  events.tabIndex = 0;
  events.setAttribute("aria-label", "Últimos eventos, el más nuevo primero");
  const nothing = el("p", "hint");
  const lost = el("ul");
  const lostTitle = el("h3", "", "Registradas en piezas que no están en ninguna ventana");
  const quiet = el("p", "hint", "Todavía no pasó nada. Tocá la ventana.");
  host.replaceChildren(el("h2", "", "Eventos"), el("h3", "", "Funciones registradas"), nothing, registered, lostTitle, lost, el("h3", "", "Lo último que pasó"), quiet, events);
  const setOpen = opens(button, host);
  const keyOf = (piece: string, event: string, call: string | null) => JSON.stringify([piece, event, call]);

  function drawRegistered(all: ProgramSession["listeners"], unplaced: ProgramSession["unplaced"]) {
    const news = JSON.stringify([all, unplaced]);
    if (news === told) return;
    told = news;
    calls = new Map();
    registered.replaceChildren(
      ...all.map(({ piece, event, call }) => {
        const row = el("li");
        const name = el("span", "call", callOf(call));
        calls.set(keyOf(piece, event, call), name);
        row.append(route(piece, event), name);
        return row;
      })
    );
    lost.replaceChildren(
      ...unplaced.map(({ piece, event, call }) => {
        const row = el("li");
        row.append(route(piece, event), el("span", "call", callOf(call)), el("span", "nobody", " nadie la va a llamar"));
        return row;
      })
    );
    lost.hidden = lostTitle.hidden = unplaced.length === 0;
    registered.hidden = all.length === 0;
    nothing.hidden = all.length > 0;
    nothing.textContent = "Ninguna en esta ventana. Se registran con pieza.cuando(evento, funcion).";
  }

  function drawEvents() {
    events.replaceChildren(
      ...shown.map(({ piece, event, data, calls: called, failed, times }) => {
        const row = el("li", failed ? "failed" : "");
        const head = el("div");
        head.append(route(piece, event), called.length > 0 ? el("span", "", called.map(callOf).join(", ")) : el("span", "nobody", "nadie lo escucha"));
        if (times > 1) head.append(el("span", "times", `${times} seguidos`));
        if (failed) head.append(el("strong", "bad", "Acá se cortó"));
        row.append(head, el("code", "", asJson(data)));
        return row;
      })
    );
    events.hidden = shown.length === 0;
    quiet.hidden = shown.length > 0;
  }

  function light({ piece, event, calls: called }: Happened) {
    for (const call of called) {
      const node = calls.get(keyOf(piece, event, call));
      if (!node) continue;
      clearTimeout(timers.get(node));
      node.classList.add("lit");
      timers.set(node, setTimeout(() => {
        node.classList.remove("lit");
        timers.delete(node);
      }, LIT));
    }
  }

  function clear() {
    shown = [];
    told = "";
    drawRegistered([], []);
    drawEvents();
  }
  clear();

  return {
    clear,
    update({ listeners, unplaced, happened }) {
      drawRegistered(listeners, unplaced);
      if (happened.length === 0) return;
      shown = happened.reduce(addHappened, shown);
      drawEvents();
      happened.forEach(light);
      if (happened.at(-1)!.failed) setOpen(true);
    }
  };
}
