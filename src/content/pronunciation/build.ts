import type { MinimalPair, PronExample } from "@/lib/pronunciation/types";

type Optional = "ipa_ga_natural" | "ipa_rp_note" | "ipa_source";
/** Fills the fields most examples leave empty. Set ipa_source after running `npm run ipa:check`. */
export const ex = (e: Omit<PronExample, Optional> & Partial<Pick<PronExample, Optional>>): PronExample => ({ ipa_ga_natural: null, ipa_rp_note: null, ipa_source: "cmu", ...e });

type Side = [word: string, ipa: string, meaning_vi: string, extra?: Partial<PronExample>];
/** Two one-syllable words that differ in one sound. `pitfall` is shared by both sides. */
export function pair(id: string, contrast: string, a: Side, b: Side, pitfall: string, context: string): MinimalPair {
  const side = ([word, ipa_ga, meaning_vi, extra]: Side, s: "a" | "b") =>
    ex({ id: `${id}-${s}`, word_or_phrase: word, ipa_ga, stress_or_linking_mark: word, vn_pitfall: pitfall, context_note: context, meaning_vi, ...extra });
  return { id, contrast, a: side(a, "a"), b: side(b, "b") };
}
