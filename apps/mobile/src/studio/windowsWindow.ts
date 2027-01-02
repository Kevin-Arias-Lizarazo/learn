import { ApiError, type api, type NativeWindowStatus } from "../api";

export interface WindowsState {
  isOpen: boolean;
  isBusy: boolean;
  /** What stopped the program or the window. */
  problem?: string;
}

type Calls = Pick<typeof api, "getNativeWindow" | "openNativeWindow" | "closeNativeWindow">;

/** The window of Windows that the API opens; null while there is not one to offer. */
export function createWindowsWindow(calls: Calls, tell: (state: WindowsState | null) => void) {
  let state: WindowsState | null = null;
  /** Only the last thing that was asked is listened to. */
  let turn = 0;

  const set = (next: WindowsState | null) => {
    state = next;
    tell(next);
  };
  const read = ({ available, open, error }: NativeWindowStatus): WindowsState | null =>
    available
      ? {
          isOpen: open,
          isBusy: false,
          ...(error && { problem: error.line === undefined ? error.message : `Línea ${error.line}: ${error.message}` })
        }
      : null;
  const ask = async (call: () => Promise<NativeWindowStatus>, whenRefused: () => WindowsState | null) => {
    const own = (turn += 1);
    let next: WindowsState | null;
    try {
      next = read(await call());
    } catch (cause) {
      next = cause instanceof ApiError ? whenRefused() : null;
    }
    if (own === turn) set(next);
  };
  const change = async (call: () => Promise<NativeWindowStatus>, problem: string) => {
    if (!state || state.isBusy) return;
    const { isOpen } = state;
    set({ isOpen, isBusy: true });
    await ask(call, () => ({ isOpen, isBusy: false, problem }));
  };

  return {
    look: async () => {
      if (!state?.isBusy) await ask(calls.getNativeWindow, () => null);
    },
    open: (code: string) => change(() => calls.openNativeWindow(code), "No se pudo abrir la ventana. Probá de nuevo."),
    close: () => change(calls.closeNativeWindow, "No se pudo cerrar la ventana. Probá de nuevo."),
    /** Nobody is looking any more; the window stays as it is. */
    leave: () => {
      turn += 1;
    }
  };
}
