"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export interface DeckCard {
  id: string;
  card_type: "vocab" | "error";
  front: string;
  back: string;
  due_at: string;
  repetitions: number;
}

const GRADES = [
  { g: "again", l: "Quên", cls: "bg-red-600 hover:bg-red-700" },
  { g: "hard", l: "Khó", cls: "bg-amber-600 hover:bg-amber-700" },
  { g: "good", l: "Nhớ", cls: "bg-green-600 hover:bg-green-700" },
  { g: "easy", l: "Dễ", cls: "bg-sky-600 hover:bg-sky-700" },
] as const;

export function ReviewDeck({ cards }: { cards: DeckCard[] }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);
  const card = cards[index];

  if (!card) {
    return (
      <div className="card space-y-2 text-center">
        <p className="text-lg font-semibold">{cards.length ? "Xong phiên ôn tập! 🎉" : "Không có thẻ nào đến hạn."}</p>
        <p className="text-sm text-slate-600">Thẻ mới được thêm khi bạn mở bài học và khi AI ghi nhận lỗi.</p>
        <button className="btn-ghost" onClick={() => router.refresh()}>Tải lại</button>
      </div>
    );
  }

  async function grade(g: (typeof GRADES)[number]["g"]) {
    setBusy(true);
    await fetch("/api/srs/review", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ cardId: card.id, grade: g }) });
    setBusy(false);
    setFlipped(false);
    setIndex((i) => i + 1);
  }

  return (
    <div className="card space-y-4">
      <div className="flex justify-between text-sm text-slate-600">
        <span>{card.card_type === "vocab" ? "Từ vựng" : "Lỗi cần sửa"}</span>
        <span>{index + 1}/{cards.length}</span>
      </div>
      <p className="min-h-16 whitespace-pre-wrap text-center text-xl font-semibold">{card.front}</p>
      {flipped ? (
        <>
          <p className="ipa whitespace-pre-wrap rounded-2xl bg-brand-50/60 p-3 text-center text-sm">{card.back}</p>
          <div className="grid grid-cols-4 gap-2">
            {GRADES.map((x) => (
              <button key={x.g} disabled={busy} onClick={() => grade(x.g)} className={`btn text-white ${x.cls}`}>{x.l}</button>
            ))}
          </div>
        </>
      ) : (
        <button className="btn-primary w-full" onClick={() => setFlipped(true)}>Hiện đáp án (tự nhớ trước đã)</button>
      )}
    </div>
  );
}
