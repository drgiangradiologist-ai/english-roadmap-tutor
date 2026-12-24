"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { playTts, type Accent } from "@/components/AudioButton";
import { shuffleForDisplay, type PublicPlacementItem } from "@/lib/placement/questions";

const SECTION_LABEL = { vocab: "Từ vựng & ngữ pháp", listening: "Nghe", translation: "Dịch / viết ngắn", reflex: "Phản xạ (8 giây)" } as const;
const GOALS = [
  { v: "general", l: "Giao tiếp tổng quát" },
  { v: "work", l: "Công việc" },
  { v: "academic", l: "Học thuật" },
  { v: "travel", l: "Du lịch" },
  { v: "exam", l: "Thi chứng chỉ" },
] as const;
const DOMAIN_LABEL: Record<string, string> = { medical: "Y khoa – chẩn đoán hình ảnh", work: "Công sở", academic: "Học thuật" };

interface Result {
  placement: { level: string; stage: string; sections: Record<string, number | null> };
}

type ChoiceMap = Record<string, { choice_index: number | null; time_ms: number }>;

function newSeed() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2);
}

export function PlacementFlow({ items: baseItems, availableDomains }: { items: PublicPlacementItem[]; availableDomains: string[] }) {
  const router = useRouter();
  const [step, setStep] = useState<"profile" | "test" | "submitting" | "done">("profile");
  const [goal, setGoal] = useState<(typeof GOALS)[number]["v"]>("general");
  const [minutes, setMinutes] = useState(20);
  const [accent, setAccent] = useState<Accent>("AmE");
  const [domains, setDomains] = useState<string[]>([]);
  const [seed, setSeed] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<ChoiceMap>({});
  const [open, setOpen] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  // Timer state is keyed by the item it belongs to, so a new item never shows the previous item's clock.
  const [clock, setClock] = useState<{ itemId: string; startedAt: number; now: number } | null>(null);

  // Answer options are shuffled per attempt; the seed goes back to the server for grading.
  const items = useMemo(() => (seed ? shuffleForDisplay(baseItems, seed) : baseItems), [baseItems, seed]);
  const item = items[index];
  const isLast = index === items.length - 1;
  const limitMs = item && "time_limit_ms" in item ? item.time_limit_ms : undefined;
  const timeUpRef = useRef<(itemId: string) => void>(() => {});

  useEffect(() => {
    if (step !== "test" || !item) return;
    const startedAt = performance.now();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- start this item's clock when it is shown
    setClock({ itemId: item.id, startedAt, now: startedAt });
    if (item.section === "listening" && "audio_text" in item && item.audio_text) void playTts(item.audio_text, accent, 0.9);
    if (!limitMs) return;
    const t = setInterval(() => setClock((c) => (c && c.itemId === item.id ? { ...c, now: performance.now() } : c)), 200);
    // Reflex items auto-advance when time runs out (counted as not answered).
    const timeout = setTimeout(() => timeUpRef.current(item.id), limitMs);
    return () => {
      clearInterval(t);
      clearTimeout(timeout);
    };
  }, [step, item, accent, limitMs]);

  const remaining = useMemo(() => {
    if (!limitMs || !clock || clock.itemId !== item?.id) return limitMs ? Math.ceil(limitMs / 1000) : null;
    return Math.max(0, Math.ceil((limitMs - (clock.now - clock.startedAt)) / 1000));
  }, [clock, item, limitMs]);

  function elapsed() {
    return clock && clock.itemId === item.id ? Math.round(performance.now() - clock.startedAt) : 0;
  }

  function choose(i: number | null) {
    const updated = { ...choices, [item.id]: { choice_index: i, time_ms: i === null ? 0 : elapsed() } };
    setChoices(updated);
    next(updated);
  }

  useEffect(() => {
    timeUpRef.current = (itemId) => {
      if (step === "test" && item?.id === itemId && !(itemId in choices)) choose(null);
    };
  });

  function next(currentChoices = choices) {
    if (isLast) void submit(currentChoices);
    else setIndex((i) => i + 1);
  }

  async function submit(finalChoices: ChoiceMap) {
    setStep("submitting");
    setError(null);
    const res = await fetch("/api/placement", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        profile: { goal, daily_minutes: minutes, accent, domains },
        choices: Object.entries(finalChoices).map(([item_id, v]) => ({ item_id, ...v })),
        open: Object.entries(open).map(([item_id, text]) => ({ item_id, text })),
        seed,
      }),
    });
    if (!res.ok) {
      setError("Không lưu được kết quả. Thử lại nhé.");
      setStep("test");
      return;
    }
    setResult((await res.json()) as Result);
    setStep("done");
  }

  if (step === "profile") {
    return (
      <div className="card space-y-6">
        <h1 className="text-2xl font-bold">Thiết lập mục tiêu</h1>
        <fieldset className="space-y-2">
          <legend className="font-semibold">Mục tiêu chính</legend>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <button key={g.v} type="button" aria-pressed={goal === g.v} onClick={() => setGoal(g.v)} className={goal === g.v ? "btn-primary" : "btn-ghost"}>{g.l}</button>
            ))}
          </div>
        </fieldset>
        <label className="block space-y-1 font-semibold">
          Thời lượng mỗi ngày: {minutes} phút
          <input type="range" min={10} max={90} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full accent-brand-600" />
        </label>
        <fieldset className="space-y-2">
          <legend className="font-semibold">Giọng ưu tiên <span className="font-normal text-slate-600">(vẫn hiển thị cả hai khi khác nhau)</span></legend>
          <div className="flex flex-wrap gap-2">
            {(["AmE", "BrE"] as const).map((a) => (
              <button key={a} type="button" aria-pressed={accent === a} onClick={() => setAccent(a)} className={accent === a ? "btn-primary" : "btn-ghost"}>{a === "AmE" ? "Anh–Mỹ (AmE)" : "Anh–Anh (BrE)"}</button>
            ))}
          </div>
        </fieldset>
        {availableDomains.length > 0 && (
          <fieldset className="space-y-2">
            <legend className="font-semibold">Bộ từ chuyên ngành <span className="font-normal text-slate-600">(tuỳ chọn)</span></legend>
            <div className="flex flex-wrap gap-2">
              {availableDomains.map((d) => {
                const on = domains.includes(d);
                return (
                  <button key={d} type="button" aria-pressed={on} onClick={() => setDomains((x) => (on ? x.filter((y) => y !== d) : [...x, d]))} className={on ? "btn-primary" : "btn-ghost"}>{DOMAIN_LABEL[d] ?? d}</button>
                );
              })}
            </div>
          </fieldset>
        )}
        <button className="btn-primary w-full" onClick={() => { setSeed(newSeed()); setIndex(0); setChoices({}); setStep("test"); }}>Làm bài xếp lớp (~8 phút)</button>
      </div>
    );
  }

  if (step === "done" && result) {
    const s = result.placement.sections;
    return (
      <div className="card animate-pop space-y-5 text-center">
        <p className="text-slate-600">Trình độ xuất phát</p>
        <p className="text-6xl font-extrabold text-brand-700">{result.placement.level}</p>
        <div className="grid grid-cols-2 gap-2 text-left sm:grid-cols-4">
          {Object.entries(s).map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-brand-50/60 p-3">
              <p className="text-sm text-slate-600">{SECTION_LABEL[k as keyof typeof SECTION_LABEL]}</p>
              <p className="text-lg font-bold">{v === null ? "Chưa đánh giá" : `${Math.round(v * 100)}%`}</p>
            </div>
          ))}
        </div>
        {s.translation === null && (
          <p className="text-sm text-slate-600">Phần viết chưa được chấm (bản này chưa có AI chấm bài viết), nên trình độ chỉ dựa trên các phần trắc nghiệm.</p>
        )}
        <button className="btn-primary" onClick={() => { router.push("/roadmap"); router.refresh(); }}>Xem lộ trình</button>
      </div>
    );
  }

  return (
    <div key={item.id} className="card animate-pop space-y-4">
      <div className="flex items-center justify-between text-sm font-medium text-slate-600">
        <span>{SECTION_LABEL[item.section]}</span>
        <span>{index + 1}/{items.length}</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-100"><div className="h-2 rounded-full bg-brand-500 transition-all duration-500" style={{ width: `${((index + 1) / items.length) * 100}%` }} /></div>
      <h2 className="text-xl font-bold">{item.prompt}</h2>

      {item.section === "listening" && "audio_text" in item && item.audio_text && (
        <button type="button" className="btn-ghost" onClick={() => playTts(item.audio_text!, accent, 0.9)}>🔊 Nghe lại</button>
      )}
      {remaining !== null && (
        <p role="timer" aria-live="polite" className={`text-base font-bold ${remaining <= 3 ? "text-rose-700" : "text-slate-600"}`}>⏱ Còn {remaining} giây</p>
      )}

      {"options" in item ? (
        <div className="grid gap-2">
          {item.options.map((o, i) => (
            <button key={i} type="button" className="btn-ghost justify-start text-left" disabled={step === "submitting"} onClick={() => choose(i)}>{o}</button>
          ))}
          <button type="button" className="py-2 text-sm text-slate-600 underline" onClick={() => choose(null)}>Mình chưa biết – bỏ qua</button>
        </div>
      ) : (
        <div className="space-y-2">
          <textarea className="input min-h-28" value={open[item.id] ?? ""} onChange={(e) => setOpen((o) => ({ ...o, [item.id]: e.target.value }))} placeholder="Viết câu trả lời bằng tiếng Anh…" />
          <button type="button" className="btn-primary" disabled={step === "submitting"} onClick={() => next()}>{isLast ? "Nộp bài" : "Tiếp"}</button>
        </div>
      )}
      {step === "submitting" && <p className="text-sm text-slate-600">Đang chấm…</p>}
      {error && <p className="text-sm text-rose-700">{error}</p>}
    </div>
  );
}
