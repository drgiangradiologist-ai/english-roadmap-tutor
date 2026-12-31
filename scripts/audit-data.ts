/** Data integrity report: `npm run data:audit`. Exits with 1 when something is broken. */
import { grammarLessons } from "../src/content/grammar";
import { auditContent } from "../src/content/integrity";
import { pronCards, pronLessons } from "../src/content/pronunciation";
import { lessons, vocab } from "../src/content/seed-data";
import { vocabB2 } from "../src/content/vocab-b2";

const findings = auditContent();
const print = (level: "error" | "note", heading: string) => {
  const list = findings.filter((f) => f.level === level);
  console.log(`\n${heading}: ${list.reduce((n, f) => n + f.items.length, 0)}`);
  for (const f of list) console.log(`\n  ${f.title}\n${f.items.map((i) => `    - ${i}`).join("\n")}`);
};

console.log(`Đã kiểm tra: ${vocabB2.length} thẻ B2, ${vocab.length} từ theo bài, ${lessons.length} bài Lộ trình, ${grammarLessons.length} bài ngữ pháp, ${pronLessons.length} bài phát âm, ${pronCards.length} thẻ phát âm.`);
print("error", "Lỗi cần sửa");
print("note", "Trùng lặp có chủ ý");
if (findings.some((f) => f.level === "error")) process.exitCode = 1;
