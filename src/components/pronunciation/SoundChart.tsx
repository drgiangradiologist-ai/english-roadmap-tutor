"use client";
import { useState } from "react";
import { sounds } from "@/content/pronunciation";
import type { Layers } from "@/lib/pronunciation/marks";
import { SOUND_KINDS, type PronSound } from "@/lib/pronunciation/types";
import { ExampleCard } from "./ExampleCard";

const KIND_LABEL: Record<PronSound["kind"], string> = { vowel: "Nguyên âm đơn", "r-vowel": "Nguyên âm kèm /r/", diphthong: "Nguyên âm đôi", consonant: "Phụ âm" };

export function SoundDetail({ sound: s, layers, onSpeak, canSpeak }: { sound: PronSound; layers: Layers; onSpeak: (t: string) => void; canSpeak: boolean }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="space-y-2 rounded-2xl bg-sky p-4">
        <p className="flex items-center gap-3"><span className="ipa text-3xl font-bold">/{s.symbol}/</span><span className="chip bg-white text-sm text-slate-800">{s.voiced ? "Hữu thanh (cổ rung)" : "Vô thanh (cổ không rung)"}</span></p>
        <dl className="space-y-1 text-sm">
          {([["Môi, hàm", s.articulation.lips], ["Lưỡi", s.articulation.tongue], ["Luồng hơi", s.articulation.airflow]] as const).map(([k, v]) => <div key={k}><dt className="inline font-semibold">{k}: </dt><dd className="inline">{v}</dd></div>)}
        </dl>
      </div>
      <ExampleCard example={s.example} layers={layers} onSpeak={onSpeak} canSpeak={canSpeak} />
    </div>
  );
}

/** Reference chart: tap a symbol to see how it is made. */
export function SoundChart({ layers, onSpeak, canSpeak }: { layers: Layers; onSpeak: (t: string) => void; canSpeak: boolean }) {
  const [symbol, setSymbol] = useState(sounds[0].symbol);
  const selected = sounds.find((s) => s.symbol === symbol)!;
  return (
    <div className="space-y-4">
      {SOUND_KINDS.map((k) => (
        <div key={k} className="space-y-2">
          <h3 className="font-semibold">{KIND_LABEL[k]}</h3>
          <div role="group" aria-label={KIND_LABEL[k]} className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5 sm:grid-cols-8">
            {sounds.filter((s) => s.kind === k).map((s) => (
              <button key={s.symbol} type="button" aria-pressed={s.symbol === symbol} onClick={() => { setSymbol(s.symbol); onSpeak(s.example.word_or_phrase); }} className={`flex min-h-14 flex-col items-center justify-center rounded-2xl border-2 px-1 transition ${s.symbol === symbol ? "border-brand-600 bg-brand-600 text-white" : "border-slate-200 bg-white hover:border-brand-400"}`}>
                <span className="ipa text-xl font-bold">{s.symbol}</span>
                <span lang="en" className="text-xs">{s.example.word_or_phrase}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div aria-live="polite"><SoundDetail sound={selected} layers={layers} onSpeak={onSpeak} canSpeak={canSpeak} /></div>
    </div>
  );
}
