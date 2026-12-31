import AsyncStorage from "@react-native-async-storage/async-storage";
import { createStudio } from "./creations";

/** The creations of this device. */
export const studio = createStudio(AsyncStorage, {
  now: Date.now,
  newId: () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
});
