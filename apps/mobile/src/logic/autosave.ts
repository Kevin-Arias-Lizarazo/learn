/** Saves a text by itself, some time after the last key. */

export const DELAY_MS = 800;
/** Between tries while there is no connection. */
export const RETRY_MS = 5000;

/** `pending` is anything not sent yet, also right after opening. */
export type SaveState = "pending" | "saved" | "failed";

export interface Autosave {
  /** The text after a key; it is saved when the keys stop. */
  change(text: string): void;
  /** Saves what is left now; the promise ends when there is an answer, good or bad. */
  flush(): Promise<void>;
  /** The server already has this text. */
  saved(text: string): void;
  /** Leaves the text: one last try, and what does not arrive waits on the device. */
  close(): void;
}

/** What was kept on the device, if it was written over what the server has now. */
export function unsentText(kept: string | null, saved: string): string | null {
  try {
    const unsent = JSON.parse(kept ?? "null") as { saved?: unknown; text?: unknown } | null;
    return unsent?.saved === saved && typeof unsent.text === "string" ? unsent.text : null;
  } catch {
    return null;
  }
}

let lastSave: Promise<void> = Promise.resolve();
/** Ends when what was sent when leaving a screen arrived, so it is not read before. */
export const savesDone = () => lastSave;

export function createAutosave(
  save: (text: string) => Promise<unknown>,
  saved: string,
  onState: (state: SaveState) => void,
  /** Keeps on the device what the server does not have yet; null when it has everything. */
  keep: (unsent: string | null) => void
): Autosave {
  let text = saved;
  let stored = saved;
  let state: SaveState = "pending";
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sending: Promise<void> = Promise.resolve();
  let closed = false;

  const tell = (next: SaveState) => {
    state = next;
    onState(next);
  };
  const keepUnsent = () => keep(text === stored ? null : JSON.stringify({ saved: stored, text }));
  const send = async () => {
    const sent = text;
    if (sent !== stored) {
      try {
        await save(sent);
      } catch {
        tell("failed");
        clearTimeout(timer);
        if (!closed) timer = setTimeout(() => void flush(), RETRY_MS);
        return;
      }
      stored = sent;
      keepUnsent();
    }
    if (text === stored) tell("saved");
  };
  const flush = () => {
    clearTimeout(timer);
    // One at a time: an older text never arrives last.
    sending = sending.then(send);
    lastSave = sending;
    return sending;
  };

  return {
    change(next) {
      text = next;
      keepUnsent();
      if (state === "saved") tell("pending");
      clearTimeout(timer);
      timer = setTimeout(() => void flush(), DELAY_MS);
    },
    flush,
    saved(sent) {
      stored = sent;
      keepUnsent();
      if (text === stored) tell("saved");
    },
    close() {
      closed = true;
      void flush();
    }
  };
}

export const saveLabel = (state: SaveState) =>
  state === "saved" ? "Guardado" : state === "failed" ? "No se pudo guardar" : "";
