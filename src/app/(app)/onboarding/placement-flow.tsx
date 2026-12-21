"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { playTts, type Accent } from "@/components/AudioButton";
import type { PublicPlacementItem } from "@/lib/placement/questions";

const SECTION_LABEL = { vocab: "Từ vựng & ngữ pháp", listening: "Nghe", translation: "Dịch / viết ngắn", reflex: "Phản xạ (8 giây)" } as const;
const GOALS = [
  { v: "general", l: "Giao tiếp tổng quát" },
  { v: "work", l: "Công việc" },
  { v: "academic", l: "Học thuật" },
  { v: "travel", l: "Du lịch" },
  { v: "exam", l: "Thi chứng chỉ" },
] as const;
const DOMAINS = [
  { v: "medical", l: "Y khoa" },
  { v: "work", l: "Công sở" },
  { v: "academic", l: "Học thuật" },
] as const;

interface Result {
  placement: { level: string; stage: string; sections: Record<string, number> };
}

export function PlacementFlow({ items }: { items: PublicPlacementItem[] }) {
  const router = useRouter();
  const [step, setStep] = useState<"profile" | "test" | "submitting" | "done">("profile");
  const [goal, setGoal] = useState<(typeof GOALS)[number]["v"]>("general");
  const [minutes, setMinutes] = useState(20);
  const [accent, setAccent] = useState<Accent>("AmE");
  const [domains, setDomains] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<Record<string, { choice_index: number | null; time_ms: number }>>({});
  const [open, setOpen] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const shownAt = useRef<number>(0);
  const [now, setNow] = useState(0);

  const item = items[index];
  const isLast = index === items.length - 1;

  useEffect(() => {
    if (step !== "test") return;
    shownAt.current = performance.now();
    if (item.section === "listening" && "audio_text" in item && item.audio_text) void playTts(item.audio_text, accent, 0.9);
    if (item.section === "reflex") {
      const t = setInterval(() => setNow(performance.now()), 200);
      return () => clearInterval(t);
    }
  }, [index, step, item, accent]);

  const remaining = useMemo(() => {
    if (item?.section !== "reflex" || !("time_limit_ms" in item) || !item.time_limit_ms) return null;
    return Math.max(0, Math.ceil((item.time_limit_ms - (now - shownAt.current)) / 1000));
  }, [now, item]);

  // Reflex items auto-advance when time runs out (counted as not answered).
  useEffect(() => {
    if (remaining === 0 && step === "test" && !(item.id in choices)) choose(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  function choose(i: number | null) {
    const updated = { ...choices, [item.id]: { choice_index: i, time_ms: i === null ? 0 : Math.round(performance.now() - shownAt.current) } };
    setChoices(updated);
    next(updated);
  }

  function next(currentChoices = choices) {
    if (isLast) void submit(currentChoices);
    else setIndex((i) => i + 1);
  }

  async function submit(finalChoices: typeof choices) {
    setStep("submitting");
    setError(null);
    const res = await fetch("/api/placement", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        profile: { goal, daily_minutes: minutes, accent, domains },
        choices: Object.entries(finalChoices).map(([item_id, v]) => ({ item_id, ...v })),
        open: Object.entries(open).map(([item_id, text]) => ({ item_id, text })),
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
      <div className="card space-y-5">
        <h1 className="text-2xl font-bold">Thiết lập mục tiêu</h1>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Mục tiêu chính</legend>
          <div className="flex flex-wrap gap-2">
            {GOALS.map((g) => (
              <button key={g.v} type="button" onClick={() => setGoal(g.v)} className={goal === g.v ? "btn-primary" : "btn-ghost"}>{g.l}</button>
            ))}
          </div>
        </fieldset>
        <label className="block space-y-1 text-sm font-medium">
          Thời lượng mỗi ngày: {minutes} phút
          <input type="range" min={10} max={90} step={5} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full" />
        </label>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Giọng ưu tiên (vẫn hiển thị cả hai khi khác nhau)</legend>
          <div className="flex gap-2">
            {(["AmE", "BrE"] as const).map((a) => (
              <button key={a} type="button" onClick={() => setAccent(a)} className={accent === a ? "btn-primary" : "btn-ghost"}>{a === "AmE" ? "Anh–Mỹ (AmE)" : "Anh–Anh (BrE)"}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">Bộ từ chuyên ngành (tuỳ chọn)</legend>
          <div className="flex flex-wrap gap-2">
            {DOMAINS.map((d) => {
              const on = domains.includes(d.v);
              return (
                <button key={d.v} type="button" onClick={() => setDomains((x) => (on ? x.filter((y) => y !== d.v) : [...x, d.v]))} className={on ? "btn-primary" : "btn-ghost"}>{d.l}</button>
              );
            })}
          </div>
        </fieldset>
        <button className="btn-primary w-full" onClick={() => setStep("test")}>Làm bài xếp lớp (~6 phút)</button>
      </div>
    );
  }

  if (step === "done" && result) {
    const s = result.placement.sections;
    return (
      <div className="card space-y-4 text-center">
        <p className="text-sm text-slate-500">Trình độ xuất phát</p>
        <p className="text-5xl font-bold text-brand-700">{result.placement.level}</p>
        <div className="grid grid-cols-2 gap-2 text-left text-sm sm:grid-cols-4">
          {Object.entries(s).map(([k, v]) => (
            <div key={k} className="rounded-xl bg-slate-50 p-2">
              <p className="text-slate-500">{SECTION_LABEL[k as keyof typeof SECTION_LABEL]}</p>
              <p className="font-semibold">{Math.round(v * 100)}%</p>
            </div>
          ))}
        </div>
        <button className="btn-primary" onClick={() => { router.push("/roadmap"); router.refresh(); }}>Xem lộ trình</button>
      </div>
    );
  }

  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between text-sm text-slate-500">
        <span>{SECTION_LABEL[item.section]}</span>
        <span>{index + 1}/{items.length}</span>
      </div>
      <div className="h-1.5 w-full rounded bg-slate-100"><div className="h-1.5 rounded bg-brand-500" style={{ width: `${((index + 1) / items.length) * 100}%` }} /></div>
      <h2 className="text-lg font-semibold">{item.prompt}</h2>

      {item.section === "listening" && "audio_text" in item && item.audio_text && (
        <button type="button" className="btn-ghost" onClick={() => playTts(item.audio_text!, accent, 0.9)}>🔊 Nghe lại</button>
      )}
      {remaining !== null && <p className={`text-sm ${remaining <= 3 ? "text-red-600" : "text-slate-500"}`}>Còn {remaining}s</p>}

      {"options" in item ? (
        <div className="grid gap-2">
          {item.options.map((o, i) => (
            <button key={i} type="button" className="btn-ghost justify-start text-left" disabled={step === "submitting"} onClick={() => choose(i)}>{o}</button>
          ))}
          <button type="button" className="text-sm text-slate-500 underline" onClick={() => choose(null)}>Mình chưa biết – bỏ qua</button>
        </div>
      ) : (
        <div className="space-y-2">
          <textarea className="input min-h-28" value={open[item.id] ?? ""} onChange={(e) => setOpen((o) => ({ ...o, [item.id]: e.target.value }))} placeholder="Viết câu trả lời bằng tiếng Anh…" />
          <button type="button" className="btn-primary" disabled={step === "submitting"} onClick={() => next()}>{isLast ? "Nộp bài" : "Tiếp"}</button>
        </div>
      )}
      {step === "submitting" && <p className="text-sm text-slate-500">Đang chấm…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
