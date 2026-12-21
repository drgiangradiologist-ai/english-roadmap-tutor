import type { Correction, PronunciationFeedback, TutorTurn, WritingFeedback } from "./schemas";
import type { DiffOp } from "../curriculum/text-diff";

/**
 * Offline, rule-based stand-ins used when no AI key is configured (local dev, CI, demos).
 * They exercise the same schemas and DB writes as the real model.
 */
const RULES: { re: RegExp; make: (m: RegExpMatchArray) => Correction }[] = [
  {
    re: /\b(I|you|we|they|he|she)\s+(doctor|teacher|student|nurse|engineer)\b/i,
    make: (m) => ({ error_type: "grammar", original: m[0], correction: `${m[1]} ${/^(he|she)$/i.test(m[1]) ? "is" : /^i$/i.test(m[1]) ? "am" : "are"} a ${m[2]}`, explanation: "Cần động từ 'to be' và mạo từ 'a' trước nghề nghiệp.", rule: "to be + a/an + job" }),
  },
  {
    re: /\b(he|she|it)\s+(go|work|live|like|have)\b/i,
    make: (m) => ({ error_type: "grammar", original: m[0], correction: `${m[1]} ${m[2] === "have" ? "has" : m[2] === "go" ? "goes" : m[2] + "s"}`, explanation: "Ngôi thứ ba số ít ở hiện tại đơn cần thêm -s/-es.", rule: "present simple 3rd person -s" }),
  },
  {
    re: /\bdo a decision\b/i,
    make: (m) => ({ error_type: "collocation", original: m[0], correction: "make a decision", explanation: "Collocation đúng là 'make a decision'.", rule: "make vs do" }),
  },
  {
    re: /(^|[.!?]\s+|\s)i(\s)/,
    make: () => ({ error_type: "spelling", original: " i ", correction: " I ", explanation: "Đại từ 'I' luôn viết hoa.", rule: "capital I" }),
  },
  {
    re: /\brecieve\b|\bbeleive\b|\bteh\b/i,
    make: (m) => ({ error_type: "spelling", original: m[0], correction: m[0].toLowerCase() === "teh" ? "the" : m[0].toLowerCase().replace("ie", "ei").replace("beleive", "believe"), explanation: "Sai chính tả.", rule: "spelling" }),
  },
];

export function mockCorrections(text: string): Correction[] {
  const out: Correction[] = [];
  for (const rule of RULES) {
    const m = text.match(rule.re);
    if (m) out.push(rule.make(m));
    if (out.length === 3) break;
  }
  return out;
}

export function mockTutorTurn(message: string, objective: string): TutorTurn {
  const corrections = mockCorrections(message);
  const attempted = message.trim().split(/\s+/).length >= 3;
  return {
    reply: attempted
      ? corrections.length
        ? `Tốt lắm! Mình sửa ${corrections.length} điểm quan trọng nhất bên dưới. (Chế độ demo — chưa kết nối AI.)`
        : "Câu của bạn ổn rồi! (Chế độ demo — chưa kết nối AI.)"
      : `Bạn thử trả lời bằng tiếng Anh nhé. Mục tiêu bài: ${objective}`,
    corrections,
    next_task: { type: "speak", instruction: attempted ? "Nói lại câu đã sửa 2 lần, rồi đặt thêm 1 câu mới với cùng cấu trúc." : "Viết 1–2 câu tiếng Anh theo mục tiêu bài học." },
    learner_attempted: attempted,
    srs_suggestions: corrections.map((c) => ({ front: c.original, back: c.correction })),
    accent_note: null,
  };
}

export function mockWritingFeedback(text: string, minWords: number): WritingFeedback {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const ratio = Math.min(1, words / minWords);
  const corrections = mockCorrections(text);
  const base = Math.round((2 + ratio * 2 - corrections.length * 0.3) * 10) / 10;
  const fixed = corrections.reduce((t, c) => t.replace(c.original, c.correction), text);
  return {
    scores: { task_achievement: Math.max(0, Math.min(5, base)), coherence: Math.max(0, Math.min(5, base)), vocabulary: Math.max(0, Math.min(5, base - 0.5)), grammar: Math.max(0, Math.min(5, base - corrections.length * 0.3)) },
    summary: `Bài viết có ${words} từ (yêu cầu ${minWords}). Chế độ demo: chấm theo quy tắc, chưa dùng AI.`,
    corrections,
    rewrite_natural: fixed,
    rewrite_formal: fixed.replace(/\bcan't\b/gi, "cannot").replace(/\bdon't\b/gi, "do not").replace(/\bI'm\b/g, "I am"),
    next_task: { type: "write", instruction: "Viết lại câu dài nhất của bạn, thêm một từ nối (however, therefore, while)." },
  };
}

export function mockPronunciation(diff: DiffOp[]): PronunciationFeedback {
  const issues = diff
    .filter((d): d is Extract<DiffOp, { op: "substitute" | "missing" }> => d.op === "substitute" || d.op === "missing")
    .slice(0, 3)
    .map((d) => ({
      word: d.target,
      heard_as: d.op === "substitute" ? d.actual : null,
      tip: d.op === "missing" ? "Có thể bạn nói quá nhỏ hoặc nuốt âm — nói rõ từ này và giữ âm cuối." : "Hệ thống nghe thành từ khác — chú ý nguyên âm và âm cuối của từ này.",
    }));
  return {
    summary: issues.length ? `Có ${issues.length} từ cần chú ý. (Chế độ demo)` : "Hệ thống nhận diện đúng toàn bộ câu. (Chế độ demo)",
    issues,
    next_task: { type: "speak", instruction: "Nghe mẫu ở tốc độ 0.75× rồi nói đuổi (shadowing) 2 lần." },
  };
}
