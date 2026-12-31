import { z } from "zod";

/** The seven B2 word groups, in display order. The id is also the name of the JSON file. */
export const GROUPS = ["verbs", "nouns", "adjectives", "adverbs", "connectors", "phrasal-verbs", "prepositional-phrases"] as const;
export type GroupId = (typeof GROUPS)[number];

/** Colour set of a group; the values are in globals.css under [data-tone]. */
export type Tone = "lilac" | "green" | "blue" | "orange" | "yellow" | "purple" | "pink" | "teal";

export const GROUP_CONFIG: Record<GroupId, { label: string; label_vi: string; icon: string; target: string; tone: Tone }> = {
  verbs: { label: "Verbs", label_vi: "Động từ", icon: "🏃", target: "80–120", tone: "green" },
  nouns: { label: "Nouns", label_vi: "Danh từ", icon: "🎁", target: "100–150", tone: "blue" },
  adjectives: { label: "Adjectives", label_vi: "Tính từ", icon: "🎨", target: "60–100", tone: "orange" },
  adverbs: { label: "Adverbs", label_vi: "Phó từ", icon: "🌡️", target: "30–50", tone: "yellow" },
  connectors: { label: "Connectors", label_vi: "Liên từ & từ nối", icon: "🔗", target: "25–40", tone: "purple" },
  "phrasal-verbs": { label: "Phrasal Verbs", label_vi: "Cụm động từ", icon: "🧩", target: "40–60", tone: "pink" },
  "prepositional-phrases": { label: "Prepositional Phrases", label_vi: "Giới từ cố định", icon: "📍", target: "25–40", tone: "teal" },
};

/** What a word is mostly used to talk about. */
export const TOPICS = ["health", "work", "study", "society", "daily", "mind", "argument"] as const;
export type TopicId = (typeof TOPICS)[number];
export const TOPIC_LABEL: Record<TopicId, string> = {
  health: "Sức khoẻ, y khoa",
  work: "Công việc",
  study: "Học tập, nghiên cứu",
  society: "Xã hội",
  daily: "Đời sống",
  mind: "Con người, cảm xúc",
  argument: "Lập luận, trao đổi",
};

const ipa = z.string().regex(/^\/.+\/$/, "IPA phải nằm giữa hai dấu /");

/** One entry in src/content/vocab-b2/*.json. Unknown keys are rejected so a typo in a key is caught by `npm test`. */
export const VocabEntrySchema = z.strictObject({
  /** Optional. Set it only to keep saved progress when `word` is renamed. */
  id: z.string().min(1).optional(),
  word: z.string().min(1),
  pattern: z.string().min(1).optional(),
  ipa_us: ipa,
  ipa_uk: ipa,
  /** Leave out until the IPA has been compared with a dictionary; the card then says so. */
  ipa_source: z.enum(["oxford", "oxford-bre", "cmu", "unverified"]).optional(),
  meaning_vi: z.string().min(1),
  example: z.string().min(1),
  /** Natural Vietnamese for the whole example sentence. */
  example_vi: z.string().min(1),
  /** The word as it is written in the example, when it is not a regular form of `word`. "…" marks a split phrase: "pick … up". */
  target: z.string().min(1).optional(),
  /** How it differs from words that are easily confused with it, or the mistake to avoid. */
  note: z.string().min(1).optional(),
  topic: z.enum(TOPICS),
  /** Grammar topics the example sentence shows, the clearest one first. */
  grammar: z.array(z.string().regex(/^g-/)).min(1),
  collocations: z.array(z.string().min(1)).optional(),
  /** Each item is "<part of speech> <word>", e.g. "n. recovery". */
  family: z.array(z.string().regex(/^(n|v|adj|adv|prep)\. .+/, 'Viết dạng "n. recovery"')).optional(),
  emoji: z.string().min(1).optional(),
  image: z.url({ protocol: /^https$/ }).optional(),
});
export type VocabEntry = z.infer<typeof VocabEntrySchema>;
export interface VocabCard extends VocabEntry {
  id: string;
  group: GroupId;
}
