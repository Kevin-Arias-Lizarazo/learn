import type { MaterialResponse } from "@learn/shared";

export interface MaterialNotice {
  title: string;
  notes?: string;
  /** Label of the button; without it there is nothing to press. */
  action?: string;
}

/** What the section screen says about new material, or null to stay quiet. */
export function materialNotice(material: MaterialResponse | null): MaterialNotice | null {
  if (material?.status === "ready") {
    return { title: "Hay material nuevo", notes: material.next?.notes, action: "Usar ahora" };
  }
  if (material?.status === "app-too-old") {
    return { title: "Hay una versión nueva de la app para descargar" };
  }
  return null;
}
