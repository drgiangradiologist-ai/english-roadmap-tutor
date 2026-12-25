import type { Layers } from "@/lib/pronunciation/marks";
import type { PronExample } from "@/lib/pronunciation/types";
import { IpaStatus } from "../IpaStatus";
import { AnnotatedText } from "./AnnotatedText";

export function SpeakButton({ text, onSpeak, disabled, label = "Nghe" }: { text: string; onSpeak: (t: string) => void; disabled: boolean; label?: string }) {
  return (
    <button type="button" aria-label={`${label}: ${text}`} disabled={disabled} onClick={() => onSpeak(text)} className="inline-flex min-h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-full border-2 border-brand-100 bg-white px-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50 active:scale-95 disabled:opacity-50">
      <span aria-hidden>🔊</span> {label}
    </button>
  );
}

/** Clear and natural transcription, side by side, with the check status and the RP note. */
export function IpaLines({ example: e }: { example: PronExample }) {
  return (
    <div className="space-y-1">
      <p className="flex flex-wrap items-center gap-x-2"><span className="text-sm font-semibold text-slate-600">Rõ</span><span className="ipa wrap-anywhere">{e.ipa_ga}</span><IpaStatus source={e.ipa_source} /></p>
      {e.ipa_ga_natural && <p><span className="mr-2 text-sm font-semibold text-slate-600">Tự nhiên</span><span className="ipa wrap-anywhere">{e.ipa_ga_natural}</span></p>}
      {e.ipa_rp_note && <p className="text-sm text-slate-700"><span className="mr-2 font-semibold text-slate-600">RP</span><span className="font-ipa">{e.ipa_rp_note}</span></p>}
    </div>
  );
}

export function ExampleCard({ example: e, layers, onSpeak, canSpeak }: { example: PronExample; layers: Layers; onSpeak: (t: string) => void; canSpeak: boolean }) {
  return (
    <article className="flex h-full flex-col gap-2 rounded-2xl border-2 border-slate-200 bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 grow basis-52">
          <h3 className="text-xl font-semibold"><AnnotatedText mark={e.stress_or_linking_mark} layers={layers} /></h3>
          <p className="text-sm text-slate-600">{e.meaning_vi}</p>
        </div>
        <SpeakButton text={e.tts_text ?? e.word_or_phrase} onSpeak={onSpeak} disabled={!canSpeak} />
      </div>
      {layers.ipa && <IpaLines example={e} />}
      <p className="rounded-xl bg-rosy px-3 py-2 text-sm text-rose-900"><strong>Dễ sai:</strong> {e.vn_pitfall}</p>
      <p className="text-sm text-slate-700"><strong>Ngữ cảnh:</strong> {e.context_note}</p>
    </article>
  );
}
