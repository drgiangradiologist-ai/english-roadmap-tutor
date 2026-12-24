import type { GroupId, VocabCard, VocabEntry } from "@/lib/flashcards/types";
import { GROUPS } from "@/lib/flashcards/types";
import adjectives from "./adjectives.json";
import adverbs from "./adverbs.json";
import connectors from "./connectors.json";
import nouns from "./nouns.json";
import phrasalVerbs from "./phrasal-verbs.json";
import prepositionalPhrases from "./prepositional-phrases.json";
import verbs from "./verbs.json";

/** Raw word lists. Checked against VocabEntrySchema by tests/flashcards.test.ts. */
export const vocabB2Raw = {
  verbs,
  nouns,
  adjectives,
  adverbs,
  connectors,
  "phrasal-verbs": phrasalVerbs,
  "prepositional-phrases": prepositionalPhrases,
} as Record<GroupId, VocabEntry[]>;

/** Saved progress points at this id, so it depends on the word and never on its position in the file. */
export function cardId(group: GroupId, e: Pick<VocabEntry, "id" | "word">): string {
  return e.id ?? `${group}:${e.word.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export const vocabB2: VocabCard[] = GROUPS.flatMap((group) => vocabB2Raw[group].map((e) => ({ ...e, id: cardId(group, e), group })));
