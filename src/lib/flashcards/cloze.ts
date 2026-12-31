import type { VocabCard, VocabEntry } from "./types";

export interface Span {
  start: number;
  end: number;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Regular written forms of an English word. Irregular ones are given by `target` in the word files. */
function forms(word: string): string[] {
  const stem = word.replace(/e$/, "");
  return [word, `${word}s`, `${word}es`, `${word}d`, `${word}ed`, `${word}ing`, `${stem}ing`, ...(/[^aeiou]y$/.test(word) ? [`${word.slice(0, -1)}ies`, `${word.slice(0, -1)}ied`] : []), `${word}${word.at(-1)}ed`, `${word}${word.at(-1)}ing`];
}

/** Where the word stands in its example sentence, or null when it cannot be found. A split phrase ("pick … up") gives several spans. */
export function findTarget({ word, example, target }: Pick<VocabEntry, "word" | "example" | "target">): Span[] | null {
  if (target) {
    const spans: Span[] = [];
    for (const part of target.split("…").map((x) => x.trim())) {
      const m = new RegExp(`\\b${escape(part)}\\b`, "i").exec(example.slice(spans.at(-1)?.end ?? 0));
      if (!m) return null;
      const start = (spans.at(-1)?.end ?? 0) + m.index;
      spans.push({ start, end: start + part.length });
    }
    return spans;
  }
  const [first, ...rest] = word.split(" ");
  const m = new RegExp(`\\b(?:${forms(first).map(escape).join("|")})${rest.map((w) => ` ${escape(w)}`).join("")}\\b`, "i").exec(example);
  return m && [{ start: m.index, end: m.index + m[0].length }];
}

/** The example cut into plain text and the taught word, in order. */
export function splitExample(card: Pick<VocabEntry, "word" | "example" | "target">): { text: string; target: boolean }[] {
  const out: { text: string; target: boolean }[] = [];
  let at = 0;
  for (const s of findTarget(card) ?? []) {
    if (s.start > at) out.push({ text: card.example.slice(at, s.start), target: false });
    out.push({ text: card.example.slice(s.start, s.end), target: true });
    at = s.end;
  }
  if (at < card.example.length) out.push({ text: card.example.slice(at), target: false });
  return out;
}

/** The separate meanings of a card, without the remarks in brackets. */
export const senses = (c: Pick<VocabEntry, "meaning_vi">): string[] => c.meaning_vi.toLowerCase().replace(/\([^)]*\)/g, "").split(/[;,]/).map((x) => x.trim()).filter(Boolean);

/** True when one word could stand in for the other: they share a meaning, or one card's note compares them. */
export function confusable(a: VocabCard, b: VocabCard): boolean {
  if (a.id === b.id || a.word === b.word) return true;
  const mentions = (x: VocabCard, y: VocabCard) => !!x.note && new RegExp(`(^|[^a-z])${escape(y.word)}([^a-z]|$)`, "i").test(x.note);
  return mentions(a, b) || mentions(b, a) || senses(a).some((s) => senses(b).includes(s));
}
