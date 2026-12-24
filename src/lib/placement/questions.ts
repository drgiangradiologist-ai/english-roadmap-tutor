import type { Level } from "../curriculum/types";

export type PlacementSection = "vocab" | "listening" | "translation" | "reflex";

interface BaseItem {
  id: string;
  section: PlacementSection;
  level: Level;
  prompt: string;
}
export interface ChoiceItem extends BaseItem {
  section: "vocab" | "listening" | "reflex";
  options: string[];
  answer_index: number;
  /** Listening: the sentence the client speaks via TTS. Never shown as text before answering. */
  audio_text?: string;
  /** Reflex: answers slower than this count as wrong. */
  time_limit_ms?: number;
}
export interface OpenItem extends BaseItem {
  section: "translation";
  reference?: string;
  min_words: number;
}
export type PlacementItem = ChoiceItem | OpenItem;

export const PLACEMENT_ITEMS: PlacementItem[] = [
  // Vocabulary & grammar (A1 → C2)
  { id: "v1", section: "vocab", level: "A1", prompt: "'doctor' nghĩa là gì?", options: ["giáo viên", "bác sĩ", "kỹ sư"], answer_index: 1 },
  { id: "v2", section: "vocab", level: "A1", prompt: "I ___ a student.", options: ["am", "is", "are"], answer_index: 0 },
  { id: "v3", section: "vocab", level: "A2", prompt: "She ___ to work every day.", options: ["go", "going", "goes"], answer_index: 2 },
  { id: "v4", section: "vocab", level: "A2", prompt: "Yesterday I ___ an old friend.", options: ["met", "meet", "have meet"], answer_index: 0 },
  { id: "v5", section: "vocab", level: "B1", prompt: "I was walking home when it ___ to rain.", options: ["was starting", "started", "starts"], answer_index: 1 },
  { id: "v6", section: "vocab", level: "B1", prompt: "We ended ___ talking for an hour.", options: ["out", "off", "up"], answer_index: 2 },
  { id: "v7", section: "vocab", level: "B2", prompt: "In my view, the advantages ___ the drawbacks.", options: ["outweigh", "overweight", "outrun"], answer_index: 0 },
  { id: "v8", section: "vocab", level: "B2", prompt: "___ worries me most is the cost.", options: ["That", "What", "Which"], answer_index: 1 },
  { id: "v9", section: "vocab", level: "C1", prompt: "Which sentence is the most appropriately hedged for a small study?", options: ["The data prove that X causes Y.", "X is definitely the cause of Y.", "The data suggest that X may contribute to Y."], answer_index: 2 },
  { id: "v10", section: "vocab", level: "C1", prompt: "'an unforeseen commitment' — 'unforeseen' is closest to…", options: ["unexpected", "invisible", "unwanted"], answer_index: 0 },
  { id: "v11", section: "vocab", level: "C2", prompt: "Her argument, though superficially persuasive, was ultimately ___.", options: ["specious", "spacious", "special"], answer_index: 0 },
  { id: "v12", section: "vocab", level: "C2", prompt: "Which sentence uses inversion correctly?", options: ["Not until the results were reviewed did the team notice the error.", "Not until the results were reviewed the team did notice the error.", "Not until did the results were reviewed the team notice the error."], answer_index: 0 },

  // Listening (client plays audio_text through TTS)
  { id: "l1", section: "listening", level: "A1", prompt: "Bạn nghe được câu nào?", audio_text: "I live in a big city.", options: ["I leave a big city.", "I live in a big city.", "I love a big city."], answer_index: 1 },
  { id: "l2", section: "listening", level: "A2", prompt: "How does she go to work?", audio_text: "She usually takes the bus to work.", options: ["By bus", "By car", "On foot"], answer_index: 0 },
  { id: "l3", section: "listening", level: "B1", prompt: "Why didn't the speaker call?", audio_text: "I'd have called you, but my phone ran out of battery.", options: ["They forgot", "Their phone battery died", "They were busy"], answer_index: 1 },
  { id: "l4", section: "listening", level: "B2", prompt: "What happened to costs?", audio_text: "Contrary to what many people assume, the policy actually reduced costs.", options: ["They went up", "They stayed the same", "They went down"], answer_index: 2 },
  { id: "l5", section: "listening", level: "C1", prompt: "What does the speaker imply about the trial?", audio_text: "Had the trial included more participants, its conclusions would have carried more weight.", options: ["It had too few participants", "It was very large", "Its conclusions were ignored"], answer_index: 0 },
  { id: "l6", section: "listening", level: "C2", prompt: "What effect did the latest findings have?", audio_text: "Far from settling the matter, the latest findings have, if anything, muddied the waters.", options: ["They made the issue less clear", "They resolved the debate", "They confirmed earlier results"], answer_index: 0 },

  // Translation / short writing (graded by the AI layer with a fixed rubric, heuristic fallback)
  { id: "t1", section: "translation", level: "A2", prompt: "Dịch sang tiếng Anh: \"Hôm qua tôi đã gặp một người bạn cũ ở quán cà phê.\"", reference: "Yesterday I met an old friend at a café.", min_words: 5 },
  { id: "t2", section: "translation", level: "B1", prompt: "In 2–3 sentences, describe your job or studies and why you are learning English.", min_words: 15 },

  // Reflex: quick responses, 8 seconds each
  { id: "r1", section: "reflex", level: "A1", prompt: "\"How are you?\"", options: ["I'm 20 years.", "I'm fine, thanks.", "Yes, I am."], answer_index: 1, time_limit_ms: 8000 },
  { id: "r2", section: "reflex", level: "A2", prompt: "\"What do you do?\"", options: ["I'm a nurse.", "I'm doing fine.", "I do it."], answer_index: 0, time_limit_ms: 8000 },
  { id: "r3", section: "reflex", level: "B1", prompt: "\"Would you mind opening the window?\"", options: ["Yes, I would open.", "Not at all.", "No, it is a window."], answer_index: 1, time_limit_ms: 8000 },
  { id: "r4", section: "reflex", level: "B2", prompt: "\"I couldn't agree more.\" means the speaker…", options: ["disagrees", "is unsure", "completely agrees"], answer_index: 2, time_limit_ms: 8000 },
  { id: "r5", section: "reflex", level: "C1", prompt: "\"That's a fair point, but I'm not entirely convinced.\" The speaker is…", options: ["politely disagreeing", "fully agreeing", "changing the topic"], answer_index: 0, time_limit_ms: 8000 },
  { id: "r6", section: "reflex", level: "C2", prompt: "\"I wouldn't go so far as to call it a failure.\" means…", options: ["It was not entirely a failure, in the speaker's view", "It was a complete failure", "The speaker refuses to discuss it"], answer_index: 0, time_limit_ms: 8000 },
];

/** What the browser receives: no answers, no references. */
export type PublicPlacementItem =
  | (Omit<ChoiceItem, "answer_index">)
  | (Omit<OpenItem, "reference">);

export function publicPlacementItems(): PublicPlacementItem[] {
  return PLACEMENT_ITEMS.map((item) => {
    if (item.section === "translation") {
      const { reference: _ref, ...rest } = item;
      void _ref;
      return rest;
    }
    const { answer_index: _ans, ...rest } = item;
    void _ans;
    return rest;
  });
}

// ---------------------------------------------------------------------------
// Answer shuffling. The browser picks a random seed, shows options in a seeded
// order and sends the seed back; the server maps positions to original indexes.
// ---------------------------------------------------------------------------

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** perm[displayPosition] = original option index. */
export function optionOrder(itemId: string, optionCount: number, seed: string): number[] {
  const rand = mulberry32(hashString(`${seed}:${itemId}`));
  const perm = Array.from({ length: optionCount }, (_, i) => i);
  for (let i = perm.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  return perm;
}

export function shuffleForDisplay(items: PublicPlacementItem[], seed: string): PublicPlacementItem[] {
  return items.map((item) => {
    if (!("options" in item)) return item;
    const perm = optionOrder(item.id, item.options.length, seed);
    return { ...item, options: perm.map((i) => item.options[i]) };
  });
}

/** Converts a displayed position back to the original option index. */
export function toOriginalIndex(itemId: string, displayIndex: number | null, seed: string | undefined): number | null {
  if (displayIndex === null || !seed) return displayIndex;
  const item = PLACEMENT_ITEMS.find((i) => i.id === itemId);
  if (!item || !("options" in item)) return displayIndex;
  return optionOrder(itemId, item.options.length, seed)[displayIndex] ?? null;
}
