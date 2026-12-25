"use client";
import { useState } from "react";
import type { Layers } from "@/lib/pronunciation/marks";
import type { MinimalPair, PronExample } from "@/lib/pronunciation/types";
import { AnnotatedText } from "./AnnotatedText";
import { SpeakButton } from "./ExampleCard";

const say = (e: PronExample) => e.tts_text ?? e.word_or_phrase;

/** Two words side by side, plus a blind listening round: the app plays one at random and the learner says which. */
export function MinimalPairBox({ pair, layers, onSpeak, canSpeak }: { pair: MinimalPair; layers: Layers; onSpeak: (t: string) => void; canSpeak: boolean }) {
  const [secret, setSecret] = useState<"a" | "b" | null>(null);
  const [guess, setGuess] = useState<"a" | "b" | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  // Pairs that sound the same, at least in natural speech, cannot be told apart by ear.
  const heard = (e: PronExample) => e.ipa_ga_natural ?? e.ipa_ga;
  const testable = heard(pair.a) !== heard(pair.b);
  // Long single words do not fit half a phone screen.
  const long = [pair.a, pair.b].some((e) => e.word_or_phrase.split(" ").some((w) => w.length > 8));
  const asking = secret !== null && guess === null;

  function play() {
    const next = asking ? secret : Math.random() < 0.5 ? "a" : "b";
    setSecret(next);
    setGuess(null);
    onSpeak(say(pair[next]));
  }
  function answer(side: "a" | "b") {
    setGuess(side);
    setScore((s) => ({ right: s.right + Number(side === secret), total: s.total + 1 }));
  }

  return (
    <article className="space-y-3 rounded-2xl border-2 border-slate-200 bg-white p-4">
      <h3 className="font-semibold">{pair.contrast}</h3>
      <div className={`grid gap-2 ${long ? "min-[430px]:grid-cols-2" : "grid-cols-2"}`}>
        {(["a", "b"] as const).map((side) => (
          <div key={side} className={`min-w-0 space-y-1 rounded-2xl p-3 text-center ${side === "a" ? "bg-sky" : "bg-peach"}`}>
            <p className="text-2xl font-bold"><AnnotatedText mark={pair[side].stress_or_linking_mark} layers={layers} /></p>
            {layers.ipa && <p className="ipa wrap-anywhere">{pair[side].ipa_ga}</p>}
            {layers.ipa && pair[side].ipa_rp_note && <p className="font-ipa text-xs text-slate-700">RP: {pair[side].ipa_rp_note}</p>}
            <p className="text-sm text-slate-700">{pair[side].meaning_vi}</p>
            <SpeakButton text={say(pair[side])} onSpeak={onSpeak} disabled={!canSpeak || asking} />
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-700"><strong>Dễ sai:</strong> {pair.a.vn_pitfall} {pair.a.context_note}</p>
      {testable && canSpeak && (
        <div className="space-y-2 rounded-2xl bg-brand-50 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn-ghost" onClick={play}>{asking ? "🔁 Nghe lại" : "🎧 Thử tai: nghe một trong hai"}</button>
            {score.total > 0 && <span className="text-sm text-slate-700">Đúng {score.right}/{score.total}</span>}
          </div>
          {asking && (
            <div role="group" aria-label="Bạn nghe thấy gì?" className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">Bạn nghe thấy:</span>
              {(["a", "b"] as const).map((side) => <button key={side} type="button" lang="en" className="btn-ghost min-w-20" onClick={() => answer(side)}>{pair[side].word_or_phrase}{pair.a.word_or_phrase === pair.b.word_or_phrase && ` ${pair[side].ipa_ga}`}</button>)}
            </div>
          )}
          {secret && guess && <p role="status" className={`text-sm font-semibold ${guess === secret ? "text-emerald-700" : "text-rose-700"}`}>{guess === secret ? "✅ Đúng" : "❌ Chưa đúng"}: máy vừa đọc {pair[secret].word_or_phrase} {pair[secret].ipa_ga}</p>}
        </div>
      )}
    </article>
  );
}
