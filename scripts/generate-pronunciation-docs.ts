/** Writes docs/pronunciation: schema.json, seed.json and the generated blocks of README.md. */
import { readFileSync, writeFileSync } from "node:fs";
import { z } from "zod";
import { getPronLesson, pronCards, pronLessons, pronPacks, pronTopics, sounds } from "../src/content/pronunciation";
import { PRON_LEVELS, PRON_TIER_CONFIG, PronLessonSchema, PronPackSchema, PronSoundSchema, PronTopicSchema } from "../src/lib/pronunciation/types";

const DIR = "docs/pronunciation";
const SAMPLES = ["coda-bag", "i-minute", "schwa-comfortable", "suffix-photography", "link-go-out", "weak-have", "tone-its-good", "c1-caution"];

const cell = (s: string) => s.replaceAll("|", "\\|");
const table = (head: string[], rows: string[][]) => [head, head.map(() => "---"), ...rows].map((r) => `| ${r.map(cell).join(" | ")} |`).join("\n");

const matrix = PRON_LEVELS.map((level) => {
  const rows = pronTopics
    .filter((t) => t.level === level)
    .map((t) => [`${PRON_TIER_CONFIG[t.tier].n}. ${PRON_TIER_CONFIG[t.tier].label_vi}`, t.title_vi, t.outcome, t.priority_error, getPronLesson(t.id) ? "Có bài" : "Sắp có"]);
  return `### ${level}\n\n${table(["Tầng", "Chủ đề", "Mục tiêu đầu ra", "Lỗi ưu tiên sửa", "Trạng thái"], rows)}`;
}).join("\n\n");

const samples = SAMPLES.map((id) => pronCards.find((c) => c.id === id)!);
const seed = `\`\`\`json\n${JSON.stringify(samples, null, 2)}\n\`\`\``;
const types = `\`\`\`ts\n${readFileSync("src/lib/pronunciation/types.ts", "utf8").trim()}\n\`\`\``;

let readme = readFileSync(`${DIR}/README.md`, "utf8");
for (const [name, body] of Object.entries({ matrix, types, seed })) {
  const [open, close] = [`<!-- generated:${name} -->`, `<!-- /generated:${name} -->`];
  const [from, to] = [readme.indexOf(open), readme.indexOf(close)];
  if (from < 0 || to < 0) throw new Error(`README.md thiếu khối ${name}`);
  readme = `${readme.slice(0, from + open.length)}\n\n${body}\n\n${readme.slice(to)}`;
}
writeFileSync(`${DIR}/README.md`, readme);

const Seed = z.strictObject({ sounds: z.array(PronSoundSchema), topics: z.array(PronTopicSchema), lessons: z.array(PronLessonSchema), packs: z.array(PronPackSchema.pick({ id: true, label_vi: true })) });
const data = Seed.parse({ sounds, topics: pronTopics, lessons: pronLessons, packs: pronPacks.map(({ id, label_vi }) => ({ id, label_vi })) });
writeFileSync(`${DIR}/schema.json`, `${JSON.stringify(z.toJSONSchema(Seed), null, 2)}\n`);
writeFileSync(`${DIR}/seed.json`, `${JSON.stringify(data, null, 2)}\n`);
console.log(`${pronLessons.length} bài, ${pronTopics.length} chủ điểm, ${pronCards.length} ví dụ.`);
