import { useCallback, useEffect, useState } from "react";
import { savesDone } from "../logic/autosave";
import type { Creation } from "./creations";
import { studio } from "./studio";

/** A creation of this device; undefined while it is read. */
export function useCreation(id: string) {
  const [read, setRead] = useState<{ id: string; creation?: Creation; error?: string } | null>(null);
  const load = useCallback(() => {
    let left = false;
    setRead(null);
    // What was written last has to arrive before it is read again.
    savesDone()
      .then(() => studio.read(id))
      .then(
        (creation) => {
          if (!left) setRead(creation ? { id, creation } : { id, error: "Esta creación no está en este dispositivo, o está dañada." });
        },
        () => {
          if (!left) setRead({ id, error: "No se pudo leer esta creación." });
        }
      );
    return () => {
      left = true;
    };
  }, [id]);
  useEffect(load, [load]);
  // Never the one of before.
  const own = read?.id === id ? read : null;
  return { creation: own?.creation, error: own?.error };
}
