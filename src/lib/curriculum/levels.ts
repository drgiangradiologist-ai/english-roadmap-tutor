import type { Level, SkillWeights, Stage } from "./types";

export interface StageConfig {
  stage: Stage;
  label: string;
  label_vi: string;
  levels: Level[];
  focus: string[];
  weights: SkillWeights;
  /** Language policy the AI Tutor must follow at this stage. */
  tutorLanguage: "vi_short" | "bilingual" | "english_first";
}

/** Mandatory ordering and skill weights from the product spec (section 2). */
export const STAGE_CONFIG: Record<Stage, StageConfig> = {
  A1_A2: {
    stage: "A1_A2",
    label: "Foundation",
    label_vi: "Nền tảng",
    levels: ["A1", "A2"],
    focus: ["IPA nguyên âm/phụ âm", "cặp âm dễ nhầm", "âm cuối", "trọng âm từ", "từ vựng tần suất cao", "thì cơ bản", "câu hỏi/phủ định"],
    weights: { listening: 30, speaking: 25, reading: 25, writing: 20 },
    tutorLanguage: "vi_short",
  },
  B1: {
    stage: "B1",
    label: "Functional communication",
    label_vi: "Giao tiếp chức năng",
    levels: ["B1"],
    focus: ["ngữ điệu", "nối âm", "collocations/phrasal verbs", "mệnh đề quan hệ", "kể chuyện/giải thích"],
    weights: { listening: 25, speaking: 30, reading: 25, writing: 20 },
    tutorLanguage: "bilingual",
  },
  B2: {
    stage: "B2",
    label: "Independent & argumentative",
    label_vi: "Độc lập & lập luận",
    levels: ["B2"],
    focus: ["paraphrase", "cấu trúc nhấn mạnh", "đọc hiểu ý ngầm/tóm tắt", "viết đoạn có luận điểm"],
    weights: { listening: 25, speaking: 20, reading: 30, writing: 25 },
    tutorLanguage: "english_first",
  },
  C1_C2: {
    stage: "C1_C2",
    label: "Proficient & specialised",
    label_vi: "Thành thạo & chuyên sâu",
    levels: ["C1", "C2"],
    focus: ["sắc thái ngữ dụng", "văn phong", "thuật ngữ chuyên ngành", "chỉnh sửa văn bản chính xác"],
    // Spec leaves C1–C2 weights open; balanced with a writing/reading tilt for precision editing.
    weights: { listening: 20, speaking: 25, reading: 25, writing: 30 },
    tutorLanguage: "english_first",
  },
};

export const STAGE_ORDER: Stage[] = ["A1_A2", "B1", "B2", "C1_C2"];

export function stageIndex(stage: Stage): number {
  return STAGE_ORDER.indexOf(stage);
}

export function stageOfLevel(level: Level): Stage {
  if (level === "A1" || level === "A2") return "A1_A2";
  if (level === "B1") return "B1";
  if (level === "B2") return "B2";
  return "C1_C2";
}

export function languagePolicyText(stage: Stage): string {
  switch (STAGE_CONFIG[stage].tutorLanguage) {
    case "vi_short":
      return "Explain in short, simple Vietnamese (1–2 sentences per point). Keep all English examples in English.";
    case "bilingual":
      return "Explain bilingually: one short English sentence, then a short Vietnamese gloss in parentheses when the idea is new.";
    case "english_first":
      return "Explain in clear English. Use Vietnamese only if the learner asks or is clearly stuck after two attempts.";
  }
}
