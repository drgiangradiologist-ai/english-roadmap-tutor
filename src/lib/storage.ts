import type { z } from "zod";

/** Where one part of the learner's state lives. The static demo keeps every part inside one object, so backup covers all of it. */
export interface Store<T> {
  load(): T;
  /** Throws when the browser refuses to store data. */
  save(state: T): void;
}

const brokenKey = (key: string) => `${key}-broken`;

/** Sets unreadable data aside before anything overwrites it. The longest copy wins: it holds the most progress. */
export function keepBroken(key: string, raw: string): void {
  try {
    if ((localStorage.getItem(brokenKey(key))?.length ?? 0) < raw.length) localStorage.setItem(brokenKey(key), raw);
  } catch {}
}
export function brokenCopy(key: string): string | null {
  try {
    return localStorage.getItem(brokenKey(key));
  } catch {
    return null;
  }
}

/** Reads a saved map entry by entry, so one damaged entry never costs the learner the others. */
export function readRecord<T>(raw: unknown, schema: z.ZodType<T>): { value: Record<string, T>; dropped: number } {
  const value: Record<string, T> = {};
  let dropped = 0;
  if (raw && typeof raw === "object") {
    for (const [key, entry] of Object.entries(raw)) {
      const r = schema.safeParse(entry);
      if (r.success) value[key] = r.data;
      else dropped++;
    }
  }
  return { value, dropped };
}

/** What a reader returns: the usable state, and how many saved entries it had to leave out. */
export interface Read<T> {
  state: T;
  dropped: number;
}

/** One localStorage key of its own (used by the full app). */
export function localStore<T>(key: string, read: (raw: unknown) => Read<T>): Store<T> {
  return {
    load() {
      let raw: string | null = null;
      try {
        raw = localStorage.getItem(key);
        const { state, dropped } = read(raw === null ? undefined : JSON.parse(raw));
        if (dropped && raw) keepBroken(key, raw);
        return state;
      } catch {
        if (raw) keepBroken(key, raw);
        return read(undefined).state;
      }
    },
    save(state) {
      localStorage.setItem(key, JSON.stringify(state));
    },
  };
}
