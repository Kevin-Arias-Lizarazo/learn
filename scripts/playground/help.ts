import { helpFor, type ErrorCode, type WarningCode } from "../../packages/shared/src/index";
import { el, opens } from "./dom";

/** The message of an error or of a warning with a light bulb that opens its help under it. */

const BULB = [
  "M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3Z",
  "M9.5 19h5",
  "M10.5 21.5h3"
];
let made = 0;

function bulb(): SVGElement {
  const make = (tag: string, attributes: Record<string, string>) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    return node;
  };
  const svg = make("svg", { viewBox: "0 0 24 24", width: "22", height: "22", "aria-hidden": "true", class: "bulb" });
  svg.append(...BULB.map((d) => make("path", { d })));
  return svg;
}

export function errorWithHelp(message: string, code: ErrorCode | WarningCode): HTMLElement {
  const { why, how } = helpFor(code);
  const [solution = "", ...example] = how.split("\n");
  const button = el("button", "why");
  button.append(bulb(), "Por qué pasa");
  const help = el("div", "help");
  help.id = `help-${(made += 1)}`;
  help.hidden = true;
  help.append(el("p", "", why), el("h3", "", "Cómo se resuelve"), el("p", "", solution));
  if (example.length > 0) help.append(el("pre", "", example.join("\n")));
  opens(button, help);
  const said = el("div", "said");
  said.append(el("p", "", message), button);
  const all = el("div", "error");
  all.append(said, help);
  return all;
}
