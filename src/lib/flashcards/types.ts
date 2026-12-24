import { z } from "zod";

/** The seven B2 word groups, in display order. The id is also the name of the JSON file. */
export const GROUPS = ["verbs", "nouns", "adjectives", "adverbs", "connectors", "phrasal-verbs", "prepositional-phrases"] as const;
export type GroupId = (typeof GROUPS)[number];

export const GROUP_CONFIG: Record<GroupId, { label: string; label_vi: string; icon: string; target: string; bg: string; gradient: string }> = {
  verbs: { label: "Verbs", label_vi: "Động từ", icon: "🏃", target: "80–120", bg: "bg-mint", gradient: "from-mint to-sky" },
  nouns: { label: "Nouns", label_vi: "Danh từ", icon: "📦", target: "100–150", bg: "bg-sky", gradient: "from-sky to-lilac" },
  adjectives: { label: "Adjectives", label_vi: "Tính từ", icon: "🎨", target: "60–100", bg: "bg-peach", gradient: "from-peach to-lemon" },
  adverbs: { label: "Adverbs", label_vi: "Phó từ", icon: "🎚️", target: "30–50", bg: "bg-lemon", gradient: "from-lemon to-mint" },
  connectors: { label: "Connectors", label_vi: "Liên từ & từ nối", icon: "🔗", target: "25–40", bg: "bg-lilac", gradient: "from-lilac to-rosy" },
  "phrasal-verbs": { label: "Phrasal Verbs", label_vi: "Cụm động từ", icon: "🧩", target: "40–60", bg: "bg-rosy", gradient: "from-rosy to-peach" },
  "prepositional-phrases": { label: "Prepositional Phrases", label_vi: "Giới từ cố định", icon: "📍", target: "25–40", bg: "bg-mint", gradient: "from-mint to-lemon" },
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
  ipa_source: z.enum(["oxford", "oxford-bre", "unverified"]).optional(),
  meaning_vi: z.string().min(1),
  example: z.string().min(1),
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
