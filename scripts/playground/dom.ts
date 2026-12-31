/** An element with a text, which never enters as HTML. */
export function el(tag: string, className = "", text = ""): HTMLElement {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

/** Makes a button open and close a part of the page. */
export function opens(button: HTMLElement, part: HTMLElement): (isOpen: boolean) => void {
  const set = (isOpen: boolean) => {
    part.hidden = !isOpen;
    button.setAttribute("aria-expanded", String(isOpen));
  };
  button.setAttribute("aria-controls", part.id);
  button.addEventListener("click", () => set(part.hidden));
  set(!part.hidden);
  return set;
}
