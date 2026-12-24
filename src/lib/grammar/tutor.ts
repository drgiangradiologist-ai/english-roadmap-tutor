import type { TutorTurn } from "../ai/schemas";
import { DEMO_SCOPE_NOTE, mockCorrections } from "../ai/mock";
import type { Stage } from "../curriculum/types";
import { fold } from "./search";
import type { GrammarLesson, GrammarLevel } from "./types";

export function stageOfGrammarLevel(level: GrammarLevel): Stage {
  return level === "A1" || level === "A2" ? "A1_A2" : level === "C1" ? "C1_C2" : level;
}

export const GRAMMAR_SUGGESTIONS = ["Nhắc lại công thức", "Cho mình ví dụ", "Dễ nhầm với gì?", "Lỗi người Việt hay mắc", "Mẹo ghi nhớ"];

/** Compact lesson context for the real AI tutor. Looked up by id on the server, never taken from the client. */
export function renderGrammarContext(l: GrammarLesson): string {
  return [
    `CURRENT GRAMMAR LESSON: ${l.title} (${l.level}) — ${l.title_vi}`,
    `PURPOSE: ${l.bigPicture.purpose}`,
    `FORMS:\n${l.forms.flatMap((f) => f.rows.map((r) => `- [${f.level}] ${f.title}: ${r.pattern} (e.g. ${r.example})`)).join("\n")}`,
    `USAGES:\n${l.usages.map((u) => `- [${u.level}] ${u.title}: ${u.explanation}`).join("\n")}`,
    `EXCEPTIONS:\n${l.exceptions.map((e) => `- ${e.title}: ${e.detail}`).join("\n")}`,
    `CONTRASTS:\n${l.contrasts.map((c) => `- ${c.a.label} vs ${c.b.label}: ${c.takeaway}`).join("\n")}`,
    `COMMON MISTAKES:\n${l.vietlishWarnings.map((v) => `- ${v.wrong} → ${v.correct}`).join("\n")}`,
    "The learner is studying this grammar lesson and may ask questions about it. Answer the question within this lesson first, then give one practice task. A question is not an attempt, so do not list corrections for it.",
  ].join("\n");
}

type Section = "forms" | "examples" | "contrasts" | "mistakes" | "tips" | "exceptions";
const INTENTS: [Section, RegExp][] = [
  ["contrasts", /\b(khac|phan biet|so sanh|nham|vs|versus|difference|different)\b/],
  ["mistakes", /\b(loi|sai|vietlish|mistakes?|errors?)\b/],
  ["tips", /\b(meo|nho|ghi nho|tips?|remember)\b/],
  ["exceptions", /\b(ngoai le|dac biet|bay|luu y|exceptions?)\b/],
  ["examples", /\b(vi du|examples?)\b/],
  ["forms", /\b(cong thuc|cau truc|chia|forms?|structure|formula)\b/],
];

const VI_WORDS = /\b(la|gi|nao|sao|khi|minh|toi|ban|cho|cach|dung|duoc|khong|the|nhu|hay|giai|thich|hoi|bai|cau|thi|va|voi)\b/g;

/** A question about the lesson, as opposed to an English sentence to be checked. */
function sectionAsked(message: string): Section | "unknown" | null {
  const hasVietnamese = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i.test(message);
  const f = fold(message);
  const looksVietnamese = hasVietnamese || (f.match(VI_WORDS) ?? []).filter((w) => w !== "the").length >= 2;
  const asksInEnglish = /^(what|how|why|when|which|can you|could you|explain|give me|show me|tell me)\b.*\b(difference|examples?|forms?|structure|formula|mistakes?|errors?|tips?|exceptions?|mean|use|rule)\b/.test(f);
  if (!looksVietnamese && !asksInEnglish) return null;
  return INTENTS.find(([, re]) => re.test(f))?.[0] ?? "unknown";
}

function excerpt(l: GrammarLesson, s: Section): string {
  switch (s) {
    case "forms":
      return `Công thức:\n${l.forms.map((f) => `• ${f.title} [${f.level}]: ${f.rows[0].pattern}\n   ${f.rows[0].example}`).join("\n")}`;
    case "examples":
      return `Ví dụ:\n${l.usages.map((u) => `• ${u.examples[0].en}\n   ${u.examples[0].vi} (${u.title})`).join("\n")}`;
    case "contrasts":
      return `Dễ nhầm:\n${l.contrasts.map((c) => `• ${c.a.label} / ${c.b.label}: ${c.takeaway}\n   ${c.a.example} / ${c.b.example}`).join("\n")}`;
    case "mistakes":
      return `Lỗi hay gặp:\n${l.vietlishWarnings.map((v) => `❌ ${v.wrong}\n✅ ${v.correct}\n   ${v.why}`).join("\n")}`;
    case "tips":
      return `Mẹo ghi nhớ:\n${l.tips.map((t) => `• ${t}`).join("\n")}`;
    case "exceptions":
      return `Lưu ý và ngoại lệ:\n${l.exceptions.map((e) => `• ${e.title}: ${e.detail}`).join("\n")}`;
  }
}

/**
 * Rule-based tutor for a grammar lesson. It quotes the lesson for questions and runs the same limited
 * checker for English sentences; it says so instead of pretending to understand free questions.
 */
export function mockGrammarTurn(message: string, l: GrammarLesson): TutorTurn {
  const asked = sectionAsked(message);
  const base = { srs_suggestions: [], accent_note: null };
  const practise = { type: "write" as const, instruction: `Viết 1 câu tiếng Anh của riêng bạn dùng: ${l.title}.` };
  if (asked === "unknown") {
    return {
      ...base,
      reply: `Bản demo chưa có AI thật nên không trả lời được câu hỏi tự do. Mình có thể trích từ bài "${l.title_vi}": công thức, ví dụ, chỗ dễ nhầm, lỗi hay gặp, mẹo nhớ, ngoại lệ. Bạn muốn xem phần nào?`,
      corrections: [],
      next_task: { type: "answer", instruction: "Chọn một gợi ý bên dưới, hoặc viết một câu tiếng Anh để kiểm tra." },
      learner_attempted: false,
    };
  }
  if (asked) {
    return { ...base, reply: `${excerpt(l, asked)}\n\n(Trích từ nội dung bài học, không phải câu trả lời của AI.)`, corrections: [], next_task: practise, learner_attempted: false };
  }
  const corrections = mockCorrections(message);
  const attempted = message.trim().split(/\s+/).length >= 3;
  const reply = !attempted
    ? "Bạn viết giúp mình một câu tiếng Anh đầy đủ nhé."
    : `${corrections.length ? `Mình thấy ${corrections.length} lỗi, xem bên dưới. Có thể còn lỗi khác mà bản demo chưa nhận ra.` : "Bản demo không thấy lỗi nào trong các mẫu nó kiểm tra được. Như vậy chưa có nghĩa là câu đã đúng."} Bản demo cũng chưa kiểm tra được bạn dùng "${l.title}" đúng hay chưa: hãy tự so với phần Công thức. ${DEMO_SCOPE_NOTE}`;
  return {
    reply,
    corrections,
    next_task: corrections.length ? { type: "write", instruction: "Viết lại câu đã sửa." } : practise,
    learner_attempted: attempted,
    srs_suggestions: corrections.map((c) => ({ front: c.original, back: c.correction })),
    accent_note: null,
  };
}
