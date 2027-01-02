import { AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createStudio, KEY } from "./creations";
import { createDesk } from "./desk";

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/** The creations of this device, and those that are open. */
export const studio = createStudio(AsyncStorage, { now: Date.now, newId });
export const desk = createDesk(studio, newId);

// Also when the app goes to the background or the page is closed.
AppState.addEventListener("change", (state) => {
  if (state !== "active") void desk.flush();
});

const watchers = new Set<() => void>();
/** Calls back when another tab changed the creations. */
export function watchStudio(onChange: () => void): () => void {
  watchers.add(onChange);
  return () => void watchers.delete(onChange);
}

if (Platform.OS === "web" && typeof window !== "undefined") {
  window.addEventListener("storage", ({ key }) => {
    if (key !== null && !key.startsWith(KEY)) return;
    void desk.changed(key && key.slice(KEY.length)).then(() => {
      for (const tell of watchers) tell();
    });
  });
  // The browser asks before closing when something would be lost.
  window.addEventListener("beforeunload", (event) => {
    if (desk.hasFailed()) event.preventDefault();
  });
}
