/** What the page decides from a program, and what it keeps of each one in the browser. */

/** The lines of a program without its texts nor its comments. */
const bare = (code: string) =>
  code.split(/\r\n|\r|\n/).map((line) => line.replace(/"[^"]*"?/g, '""').split("//")[0]!.trim());

/** Whether a program takes data with LEER. */
export const readsData = (code: string) => bare(code).some((line) => /^leer\s+[^\s<=]/i.test(line));

/** Whether it says that it uses the window, even while it is half written. */
export const usesWindow = (code: string) => bare(code).some((line) => /^importar\s+pantalla$/i.test(line));

export const isBlank = (code: string) => bare(code).every((line) => line === "");

/** By group, each one where its first item is. */
export function grouped<T extends { group: string }>(items: readonly T[]): [group: string, items: T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) groups.set(item.group, [...(groups.get(item.group) ?? []), item]);
  return [...groups];
}

export interface Written {
  code: string;
  inputs: string;
}

export interface Keeper {
  read: (id: string) => Written | undefined;
  /** Keeps what is different from the original; false when the browser does not let it. */
  write: (id: string, written: Written, original: Written) => boolean;
  forget: (id: string) => void;
}

const PREFIX = "learn-editor:";

/** A browser may have no storage, or refuse to use it. */
export function keeper(storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> | undefined): Keeper {
  const attempt = <T>(work: (from: NonNullable<typeof storage>) => T): T | undefined => {
    try {
      return storage && work(storage);
    } catch {
      return undefined;
    }
  };
  const forget = (id: string) => attempt((from) => from.removeItem(PREFIX + id));
  return {
    forget,
    read: (id) =>
      attempt((from) => {
        const found = JSON.parse(from.getItem(PREFIX + id) ?? "null") as Partial<Written> | null;
        const { code, inputs } = found ?? {};
        return typeof code === "string" && typeof inputs === "string" ? { code, inputs } : undefined;
      }),
    write(id, { code, inputs }, original) {
      if (code === original.code && inputs === original.inputs) {
        forget(id);
        return true;
      }
      return Boolean(
        attempt((from) => {
          from.setItem(PREFIX + id, JSON.stringify({ code, inputs }));
          return true;
        })
      );
    }
  };
}
