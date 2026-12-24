"use client";
import { useCallback, useEffect, useRef, useState } from "react";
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

interface TutorPaneProps {
  lessonId: string | null;
  hasRoleplay: boolean;
  roleplayGoal: string | null;
  stage: Stage;
  /** Grammar lesson the learner is reading; the tutor answers within it. */
  grammarId?: string;
  greeting?: string;
  /** One-tap questions shown above the input. */
  suggestions?: readonly string[];
  /** Lets a page open the drawer itself; leave out to keep the pane self-managed. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function TutorPane({ lessonId, hasRoleplay, roleplayGoal, stage, grammarId, greeting, suggestions, open: openProp, onOpenChange }: TutorPaneProps) {
  const [mode, setMode] = useState<"lesson" | "roleplay">("lesson");
  const [messages, setMessages] = useState<Msg[]>([{ role: "tutor", content: greeting ?? GREETING[stage] }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  // Phones: the tutor is a bottom drawer. Desktop (lg+): it is a sticky side panel.
  const [ownOpen, setOwnOpen] = useState(false);
  const open = openProp ?? ownOpen;
  const setOpen = useCallback((v: boolean) => (onOpenChange ?? setOwnOpen)(v), [onOpenChange]);
  const corrections = messages.filter((m) => m.turn).length;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    const history = messages.slice(1).slice(-20).map((m) => ({ role: m.role, content: m.content.slice(0, 1200) }));
    setMessages((m) => [...m, { role: "learner", content: text }]);
    setInput("");
    setBusy(true);
    setNotice(null);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId, grammarId, mode, message: text, history }),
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
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="tutor-pane"
        className="btn-primary fixed right-4 bottom-24 z-30 rounded-full px-5 py-3 text-base shadow-xl lg:hidden"
      >
        💬 Hỏi Tutor{corrections > 0 && <span className="rounded-full bg-white/25 px-2 text-sm">{corrections}</span>}
      </button>
      {open && <div aria-hidden className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden" onClick={() => setOpen(false)} />}
    <aside
      id="tutor-pane"
      aria-label="AI Tutor"
      className={`card flex flex-col gap-3 ${open ? "fixed inset-x-0 bottom-0 z-50 flex h-[85dvh] animate-sheet rounded-b-none pb-[max(1rem,env(safe-area-inset-bottom))]" : "hidden"} lg:sticky lg:top-24 lg:z-auto lg:flex lg:h-[75vh] lg:animate-none lg:rounded-3xl`}
    >
      <div aria-hidden className="mx-auto -mt-2 h-1.5 w-12 rounded-full bg-slate-200 lg:hidden" />
      <div className="flex items-center justify-between gap-2">
        <h2 className="whitespace-nowrap text-lg font-bold">💬 AI Tutor</h2>
        {hasRoleplay && (
          <div className="ml-auto flex gap-1 text-sm">
            <button aria-pressed={mode === "lesson"} className={`${mode === "lesson" ? "btn-primary" : "btn-ghost"} min-h-9 whitespace-nowrap px-3 py-1 text-sm`} onClick={() => setMode("lesson")}>Hướng dẫn</button>
            <button aria-pressed={mode === "roleplay"} className={`${mode === "roleplay" ? "btn-primary" : "btn-ghost"} min-h-9 whitespace-nowrap px-3 py-1 text-sm`} onClick={() => setMode("roleplay")}>Đóng vai</button>
          </div>
        )}
        <button type="button" onClick={() => setOpen(false)} className="btn-ghost min-h-9 px-3 py-1 text-sm lg:hidden" aria-label="Đóng Tutor">✕</button>
      </div>
      {mode === "roleplay" && roleplayGoal && <p className="rounded-2xl bg-lemon p-3 text-sm text-amber-950">🎭 Nhiệm vụ: {roleplayGoal}</p>}
      <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "learner" ? "ml-8 animate-rise rounded-3xl rounded-br-lg bg-brand-600 p-3 text-white" : `mr-4 animate-rise space-y-2 rounded-3xl rounded-bl-lg p-3 ${m.fallback ? "bg-lemon text-amber-950" : "bg-lilac text-slate-900"}`}>
            <p className="whitespace-pre-wrap">{m.content}</p>
            {m.turn && (
              <>
                <CorrectionList corrections={m.turn.corrections} />
                {m.turn.accent_note && <p className="rounded-2xl bg-white p-2 text-sm text-slate-700">🇬🇧/🇺🇸 {m.turn.accent_note}</p>}
                <p className="rounded-2xl border-2 border-brand-200 bg-white p-2 text-sm"><strong>👉 Việc tiếp theo:</strong> {m.turn.next_task.instruction}</p>
              </>
            )}
          </div>
        ))}
        {busy && <p className="text-sm text-slate-600">Tutor đang trả lời…</p>}
      </div>
      {notice && <p className="text-sm text-amber-800">{notice}</p>}
      {suggestions && (
        <div className="flex flex-wrap gap-1.5">
          {suggestions.map((s) => (
            <button key={s} type="button" disabled={busy} onClick={() => void send(s)} className="rounded-full border-2 border-brand-100 bg-white px-3 py-1 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 disabled:opacity-50">{s}</button>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); void send(input); }} className="flex gap-2">
        <input id="tutor-input" aria-label="Tin nhắn cho Tutor" className="input" value={input} maxLength={1000} onChange={(e) => setInput(e.target.value)} placeholder={mode === "roleplay" ? "Lời thoại của bạn…" : grammarId ? "Hỏi về bài, hoặc viết một câu tiếng Anh…" : "Viết câu trả lời bằng tiếng Anh…"} />
        <button className="btn-primary" disabled={busy || !input.trim()}>Gửi</button>
      </form>
    </aside>
    </>
  );
}
