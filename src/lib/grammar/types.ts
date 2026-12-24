import { z } from "zod";
import { LEVELS } from "../curriculum/types";

/** Grammar module: three CEFR tiers, each topic starts at one level but tags every usage inline. */
export const TIERS = ["A1_A2", "B1_B2", "C1"] as const;
export type Tier = (typeof TIERS)[number];

export const TIER_CONFIG: Record<Tier, { label: string; label_vi: string; levels: readonly string[]; bg: string; slug: string }> = {
  A1_A2: { label: "A1–A2", label_vi: "Nền tảng", levels: ["A1", "A2"], bg: "bg-mint", slug: "a1-a2" },
  B1_B2: { label: "B1–B2", label_vi: "Trung cấp", levels: ["B1", "B2"], bg: "bg-sky", slug: "b1-b2" },
  C1: { label: "C1", label_vi: "Nâng cao", levels: ["C1"], bg: "bg-lilac", slug: "c1" },
};

export const THEMES = ["tenses", "verbs", "clauses", "nouns", "style"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_LABEL: Record<Theme, string> = {
  tenses: "Thì & thời gian",
  verbs: "Động từ & thể",
  clauses: "Câu & mệnh đề",
  nouns: "Từ loại & cụm danh từ",
  style: "Nhấn mạnh & văn phong",
};

export const REGISTERS = ["Spoken", "Written", "Academic", "Neutral"] as const;
export type Register = (typeof REGISTERS)[number];

const LevelSchema = z.enum(LEVELS).exclude(["C2"]);
export type GrammarLevel = z.infer<typeof LevelSchema>;

/** What the catalogue knows about every topic, including those whose lesson is not written yet. */
export const GrammarTopicSchema = z.object({
  /** Stable forever: saved progress points at it. */
  id: z.string().regex(/^g-[a-z0-9-]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  level: LevelSchema,
  tier: z.enum(TIERS),
  theme: z.enum(THEMES),
  title: z.string().min(1),
  title_vi: z.string().min(1),
  summary: z.string().min(1),
  /** Extra search terms: structures and Vietnamese names. */
  keywords: z.array(z.string()).default([]),
  relatedIds: z.array(z.string()).default([]),
});
export type GrammarTopic = z.infer<typeof GrammarTopicSchema>;

const percent = z.number().min(0).max(100);
/** One lane of the timeline. Positions are percentages of the axis; `now` sits at 60 unless set. */
export const TimelineSchema = z.object({
  title: z.string(),
  example: z.string(),
  now: percent.default(60),
  marks: z
    .array(
      z.object({
        kind: z.enum(["point", "span", "repeat"]),
        from: percent,
        /** Required for span and repeat. */
        to: percent.optional(),
        label: z.string(),
        tone: z.enum(["main", "second", "result"]).default("main"),
        /** Imagined, not real (conditionals 2 and 3): drawn dashed. */
        unreal: z.boolean().default(false),
      }),
    )
    .min(1)
    .max(4),
  note: z.string().optional(),
});
export type Timeline = z.infer<typeof TimelineSchema>;

export const QuickCheckSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("choice"),
    prompt: z.string(),
    options: z.array(z.string()).min(2).max(4),
    answerIndex: z.number().int().min(0),
    explanation: z.string().min(1),
  }),
  z.object({
    type: z.literal("fill"),
    /** Contains exactly one ___ */
    prompt: z.string().regex(/^(?:(?!___).)*___(?:(?!___).)*$/),
    hint: z.string().optional(),
    answers: z.array(z.string().min(1)).min(1),
    explanation: z.string().min(1),
  }),
]);
export type QuickCheck = z.infer<typeof QuickCheckSchema>;

/** The eight mandatory parts. Every array has a minimum, so a lesson cannot ship with an empty section. */
export const GrammarLessonSchema = GrammarTopicSchema.extend({
  /** 1. Big picture */
  bigPicture: z.object({
    purpose: z.string().min(1),
    diagram: z.object({ root: z.string(), branches: z.array(z.object({ label: z.string(), note: z.string() })).min(2).max(6) }).optional(),
  }),
  timelines: z.array(TimelineSchema).default([]),
  /** 2. Form */
  forms: z
    .array(
      z.object({
        title: z.string(),
        level: LevelSchema,
        rows: z.array(z.object({ kind: z.enum(["Khẳng định", "Phủ định", "Nghi vấn", "Cấu trúc"]), pattern: z.string(), example: z.string() })).min(1),
      }),
    )
    .min(1),
  /** 3. Usage and context */
  usages: z
    .array(
      z.object({
        level: LevelSchema,
        title: z.string(),
        explanation: z.string(),
        examples: z.array(z.object({ en: z.string(), vi: z.string(), register: z.enum(REGISTERS) })).min(1),
      }),
    )
    .min(2),
  /** 4. Notes and exceptions */
  exceptions: z.array(z.object({ level: LevelSchema, title: z.string(), detail: z.string(), examTrap: z.boolean().default(false) })).min(1),
  /** 5. Contrast */
  contrasts: z
    .array(
      z.object({
        a: z.object({ label: z.string(), meaning: z.string(), example: z.string() }),
        b: z.object({ label: z.string(), meaning: z.string(), example: z.string() }),
        takeaway: z.string(),
      }),
    )
    .min(1),
  /** 6. Memory tips */
  tips: z.array(z.string()).min(1),
  /** 7. Common mistakes. `vietlish` explains the word-by-word translation behind the mistake. */
  vietlishWarnings: z.array(z.object({ wrong: z.string(), correct: z.string(), why: z.string(), vietlish: z.string().optional() })).min(2),
  /** 8. Quick check */
  quickChecks: z.array(QuickCheckSchema).min(3).max(5),
});
export type GrammarLesson = z.infer<typeof GrammarLessonSchema>;
/** Authoring shape: defaults may be left out. */
export type GrammarLessonInput = Omit<z.input<typeof GrammarLessonSchema>, keyof GrammarTopic> & { id: string };

export const CheatSheetSchema = z.object({
  id: z.string(),
  scope: z.enum([...TIERS, "ALL"]),
  title: z.string(),
  note: z.string().optional(),
  columns: z.array(z.string()).min(2),
  rows: z.array(z.array(z.string())).min(1),
});
export type CheatSheet = z.infer<typeof CheatSheetSchema>;

export const GRAMMAR_STATUSES = ["new", "reviewing", "mastered"] as const;
export type GrammarStatus = (typeof GRAMMAR_STATUSES)[number];
export const STATUS_LABEL: Record<GrammarStatus, string> = { new: "Chưa học", reviewing: "Đang ôn", mastered: "Đã nắm" };

export interface GrammarProgressRow {
  topic_id: string;
  status: GrammarStatus;
  best_score: number | null;
  last_score: number | null;
  attempts: number;
  updated_at: string;
}
