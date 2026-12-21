"use client";
import { useRef, useState } from "react";
import type { TutorTurn } from "@/lib/ai/schemas";
import type { Stage } from "@/lib/curriculum/types";
import { CorrectionList } from "./CorrectionList";

interface Msg {
  role: "learner" | "tutor";
  content: string;
  turn?: TutorTurn;
  fallback?: boolean;
}

const GREETING: Record<Stage, string> = {
  A1_A2: "Chào bạn! Hãy đọc học liệu bên trái, rồi viết 1–2 câu tiếng Anh theo mục tiêu bài. Mình sẽ sửa tối đa 3 lỗi quan trọng nhất.",
  B1: "Hi! Read the material first, then try 2–3 sentences. (Đọc học liệu rồi thử viết 2–3 câu nhé.)",
  B2: "Hi! Start with the material on the left, then give it a go in your own words — I'll focus on the three most useful fixes.",
  C1_C2: "Hello. Work through the material, then draft your response; I'll comment on the points with the biggest impact on precision and register.",
};

export function TutorPane({ lessonId, hasRoleplay, roleplayGoal, stage }: { lessonId: string | null; hasRoleplay: boolean; roleplayGoal: string | null; stage: Stage }) {
  const [mode, setMode] = useState<"lesson" | "roleplay">("lesson");
  const [messages, setMessages] = useState<Msg[]>([{ role: "tutor", content: GREETING[stage] }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const history = messages.slice(1).map((m) => ({ role: m.role, content: m.content }));
    setMessages((m) => [...m, { role: "learner", content: text }]);
    setInput("");
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId, mode, message: text, history }),
      });
      if (res.status === 429) {
        const j = await res.json();
        setNotice(`Bạn đang gửi hơi nhanh. Thử lại sau ${j.retryAfterSeconds ?? 60} giây nhé — trong lúc chờ hãy luyện phần học liệu.`);
        return;
      }
      const json = (await res.json()) as { fallback: boolean; reply?: string; turn?: TutorTurn };
      if (json.fallback || !json.turn) {
        setMessages((m) => [...m, { role: "tutor", content: json.reply ?? "Có lỗi xảy ra.", fallback: true }]);
      } else {
        setMessages((m) => [...m, { role: "tutor", content: json.turn!.reply, turn: json.turn }]);
      }
    } catch {
      setMessages((m) => [...m, { role: "tutor", content: "Mất kết nối. Câu của bạn chưa được chấm — hãy gửi lại.", fallback: true }]);
    } finally {
      setBusy(false);
      requestAnimationFrame(() => listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }));
    }
  }

  return (
    <aside className="card flex h-[70vh] flex-col gap-3 lg:sticky lg:top-20">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">AI Tutor</h2>
        {hasRoleplay && (
          <div className="flex gap-1 text-xs">
            <button className={mode === "lesson" ? "btn-primary px-2 py-1" : "btn-ghost px-2 py-1"} onClick={() => setMode("lesson")}>Hướng dẫn</button>
            <button className={mode === "roleplay" ? "btn-primary px-2 py-1" : "btn-ghost px-2 py-1"} onClick={() => setMode("roleplay")}>Đóng vai</button>
          </div>
        )}
      </div>
      {mode === "roleplay" && roleplayGoal && <p className="rounded-lg bg-amber-50 p-2 text-xs text-amber-900">🎭 Nhiệm vụ: {roleplayGoal}</p>}
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "learner" ? "ml-8 rounded-2xl bg-brand-600 p-3 text-sm text-white" : `mr-4 space-y-2 rounded-2xl p-3 text-sm ${m.fallback ? "bg-amber-50 text-amber-900" : "bg-slate-100"}`}>
            <p className="whitespace-pre-wrap">{m.content}</p>
            {m.turn && (
              <>
                <CorrectionList corrections={m.turn.corrections} />
                {m.turn.accent_note && <p className="rounded-lg bg-white p-2 text-xs text-slate-600">🇬🇧/🇺🇸 {m.turn.accent_note}</p>}
                <p className="rounded-lg border border-brand-100 bg-white p-2 text-xs"><strong>Việc tiếp theo:</strong> {m.turn.next_task.instruction}</p>
              </>
            )}
          </div>
        ))}
        {busy && <p className="text-xs text-slate-500">Tutor đang trả lời…</p>}
      </div>
      {notice && <p className="text-xs text-amber-700">{notice}</p>}
      <form onSubmit={send} className="flex gap-2">
        <input className="input" value={input} maxLength={1000} onChange={(e) => setInput(e.target.value)} placeholder={mode === "roleplay" ? "Lời thoại của bạn…" : "Viết câu trả lời bằng tiếng Anh…"} />
        <button className="btn-primary" disabled={busy || !input.trim()}>Gửi</button>
      </form>
    </aside>
  );
}
