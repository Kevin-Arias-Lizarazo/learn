import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { Address, Work } from "./desk";
import { desk } from "./studio";

const nothing = () => () => undefined;

/** An open creation, as it is now; undefined while it is read. */
export function useCreation({ id, example }: Address) {
  const [read, setRead] = useState<{ asked: string; work?: Work; error?: string } | null>(null);
  const asked = `${id} ${example ?? ""}`;
  const held = read?.work;
  const shown = useSyncExternalStore(held?.subscribe ?? nothing, () => held?.get());
  // Once it changed, it has another address and is still the same one.
  const isOwn = read !== null && (read.asked === asked || read.work?.answersTo(id) === true);

  useEffect(() => {
    if (isOwn) return;
    let left = false;
    desk.open({ id, example }).then(
      (work) => {
        if (!left) setRead(work ? { asked, work } : { asked, error: "Esta creación no está en este dispositivo, o está dañada." });
      },
      () => {
        if (!left) setRead({ asked, error: "No se pudo leer esta creación." });
      }
    );
    return () => {
      left = true;
    };
  }, [asked, isOwn]);

  const retry = useCallback(() => setRead(null), []);
  return isOwn && read ? { work: read.work, shown, error: read.error, retry } : { retry };
}
