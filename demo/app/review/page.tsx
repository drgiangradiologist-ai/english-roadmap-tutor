"use client";
import { useState } from "react";
import { ReviewDeck, type DeckCard } from "@/app/(app)/review/review-deck";
import { ERROR_TYPES, type ErrorType } from "@/lib/curriculum/types";
import { NeedsProfile } from "@demo/lib/NeedsProfile";
import { useDemoState } from "@demo/lib/useDemoState";

const TYPE_VI: Record<ErrorType, string> = { pronunciation: "Phát âm", grammar: "Ngữ pháp", collocation: "Kết hợp từ", spelling: "Chính tả" };

export default function ReviewPage() {
  const [state] = useDemoState();
  const [type, setType] = useState<ErrorType | null>(null);
  const [showResolved, setShowResolved] = useState(false);
  if (!state) return null;
  if (!state.profile && !state.cards.length) return <NeedsProfile />;
  const now = new Date();
  const due: DeckCard[] = state.cards
    .filter((c) => new Date(c.due_at) <= now)
    .sort((a, b) => a.due_at.localeCompare(b.due_at))
    .slice(0, 20)
    .map((c) => ({ id: c.id, card_type: c.card_type, front: c.front, back: c.back, due_at: c.due_at, repetitions: c.repetitions }));
  const errors = state.errors
    .filter((e) => (!type || e.error_type === type) && (showResolved || !e.resolved))
    .sort((a, b) => b.occurrences - a.occurrences || b.last_seen_at.localeCompare(a.last_seen_at));
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold">Ôn tập ngắt quãng</h1>
        <ReviewDeck cards={due} />
      </section>
      <section className="space-y-3">
        <h2 className="text-2xl font-bold">Sổ lỗi (Error Vault)</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <button onClick={() => setType(null)} className={!type ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>Tất cả</button>
          {ERROR_TYPES.map((t) => <button key={t} onClick={() => setType(t)} className={type === t ? "btn-primary px-3 py-1" : "btn-ghost px-3 py-1"}>{TYPE_VI[t]}</button>)}
          <button onClick={() => setShowResolved((s) => !s)} className="ml-auto text-slate-600 underline">{showResolved ? "Ẩn lỗi đã khắc phục" : "Hiện cả lỗi đã khắc phục"}</button>
        </div>
        {errors.length ? (
          <ul className="space-y-2">
            {errors.map((e) => (
              <li key={e.id} className={`card text-sm ${e.resolved ? "opacity-60" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="chip bg-slate-100 text-slate-700">{TYPE_VI[e.error_type]}</span>
                  <span className="text-sm text-slate-600">lặp {e.occurrences}× · {e.source}{e.resolved && " · đã khắc phục"}</span>
                </div>
                <p className="mt-1"><s className="text-rose-700">{e.original}</s> → <strong className="text-green-700">{e.correction}</strong></p>
                <p className="text-slate-600">{e.explanation}</p>
                {e.rule && <p className="text-sm text-slate-600">Quy tắc: {e.rule}</p>}
              </li>
            ))}
          </ul>
        ) : <p className="text-sm text-slate-600">Chưa có lỗi nào. Lỗi từ AI Tutor, Writing Coach và Speaking Lab sẽ tự động xuất hiện ở đây.</p>}
      </section>
    </div>
  );
}
