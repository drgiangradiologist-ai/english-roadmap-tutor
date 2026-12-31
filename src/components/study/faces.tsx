"use client";
import { grammarTopics } from "@/content/grammar/topics";
import type { Accent } from "@/lib/curriculum/types";
import { splitExample } from "@/lib/flashcards/cloze";
import { GROUP_CONFIG, TOPIC_LABEL, type Tone, type VocabCard } from "@/lib/flashcards/types";
import { ANNOTATED, CLEAN } from "@/lib/pronunciation/marks";
import type { PronExample } from "@/lib/pronunciation/types";
import type { DeckCard, StudyItem } from "@/lib/srs/queue";
import { Picture } from "../flashcards/Picture";
import { IpaStatus } from "../IpaStatus";
import { AnnotatedText } from "../pronunciation/AnnotatedText";
import { IpaLines } from "../pronunciation/ExampleCard";
import { CardButton } from "./FlipCard";

export interface FaceProps {
  accent: Accent;
  canSpeak: boolean;
  /** Reads a text, in the given accent when it is not the chosen one. */
  onSpeak: (text: string, accent?: Accent) => void;
  onRule: (grammarId: string) => void;
}
interface Faces {
  tone: Tone;
  /** What the listen key reads on each side. */
  say: { front: string | null; back: string | null };
  front: React.ReactNode;
  back: React.ReactNode;
}

const LISTEN = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border-2 border-slate-200 bg-white px-3 font-semibold sm:px-4 text-slate-900 transition hover:border-brand-400 active:scale-95 disabled:opacity-50";

function Listen({ text, label, accent, onSpeak, canSpeak, children }: Pick<FaceProps, "onSpeak" | "canSpeak"> & { text: string; label?: string; accent?: Accent; children?: React.ReactNode }) {
  return (
    <CardButton aria-label={`Nghe${accent ? (accent === "AmE" ? " giọng Mỹ" : " giọng Anh") : ""}: ${text}`} disabled={!canSpeak} onClick={() => onSpeak(text, accent)} className={LISTEN}>
      <span aria-hidden>🔊</span> {label}
      {children}
    </CardButton>
  );
}

/** Word in both accents, with its transcription when there is one. */
function BothAccents({ text, us, uk, ...p }: Pick<FaceProps, "onSpeak" | "canSpeak"> & { text: string; us?: string; uk?: string }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Listen {...p} text={text} accent="AmE" label="US">{us && <span className="ipa font-normal">{us}</span>}</Listen>
      <Listen {...p} text={text} accent="BrE" label="UK">{uk && <span className="ipa font-normal">{uk}</span>}</Listen>
    </div>
  );
}

const Prompt = ({ children }: { children: React.ReactNode }) => <p className="mt-auto text-center text-sm text-slate-600">{children}</p>;
const Box = ({ className, children }: { className: string; children: React.ReactNode }) => <div className={`rounded-2xl px-3 py-2 ${className}`}>{children}</div>;

const TITLE = new Map(grammarTopics.map((t) => [t.id, t.title_vi]));

function vocab(c: VocabCard, p: FaceProps): Faces {
  const group = GROUP_CONFIG[c.group];
  return {
    tone: group.tone,
    say: { front: c.word, back: c.example },
    front: (
      <>
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="chip tone-bg text-slate-900">{group.label_vi}</span>
          <span className="text-slate-600">{TOPIC_LABEL[c.topic]}</span>
        </div>
        <div className="my-auto flex flex-col items-center gap-3">
          <Picture emoji={c.emoji ?? group.icon} className="h-20 w-20 short:h-14 short:w-14 sm:h-28 sm:w-28" textClass="text-6xl" />
          <h2 lang="en" className={`text-center font-extrabold wrap-break-word ${c.word.length > 13 ? "text-3xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}>{c.word}</h2>
          <BothAccents text={c.word} us={c.ipa_us} uk={c.ipa_uk} {...p} />
          <IpaStatus source={c.ipa_source ?? "unverified"} />
        </div>
        <Prompt>Nhớ lại nghĩa và một cụm từ hay đi cùng, rồi lật thẻ.</Prompt>
      </>
    ),
    back: (
      <>
        <div>
          <p className="text-2xl leading-tight font-extrabold sm:text-3xl">{c.meaning_vi}</p>
          <p lang="en" className="tone-ink font-bold">{c.pattern ?? c.word}</p>
        </div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p lang="en" className="text-lg font-semibold">{splitExample(c).map((x, i) => (x.target ? <mark key={i} className="tone-bg rounded-md px-1 text-slate-900">{x.text}</mark> : x.text))}</p>
            <p className="text-slate-700">{c.example_vi}</p>
          </div>
          <Listen text={c.example} {...p} />
        </div>
        {!!c.collocations?.length && (
          <ul lang="en" aria-label="Hay đi cùng" className="flex flex-wrap gap-1.5">{c.collocations.map((x) => <li key={x} className="chip tone-panel text-slate-900">{x}</li>)}</ul>
        )}
        {c.note && <Box className="bg-lemon text-sm text-amber-950"><strong>Phân biệt:</strong> {c.note}</Box>}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 text-sm">
          <span className="text-slate-600">Câu này dùng:</span>
          {c.grammar.map((g) => <CardButton key={g} onClick={() => p.onRule(g)} className="min-h-9 rounded-full border-2 border-brand-200 bg-white px-3 font-semibold text-brand-700 hover:bg-brand-50">{TITLE.get(g)}</CardButton>)}
          {!!c.family?.length && <span lang="en" className="w-full text-slate-700">{c.family.join(" · ")}</span>}
        </div>
      </>
    ),
  };
}

function pron(c: PronExample, p: FaceProps): Faces {
  const say = c.tts_text ?? c.word_or_phrase;
  return {
    tone: "teal",
    // Hearing it first would give the answer away.
    say: { front: null, back: say },
    front: (
      <>
        <span className="chip tone-bg self-start text-slate-900">Phát âm</span>
        <p lang="en" className="my-auto text-center text-3xl font-extrabold"><AnnotatedText mark={c.stress_or_linking_mark} layers={CLEAN} /></p>
        <Prompt>Nói to một lần, rồi lật thẻ để so.</Prompt>
      </>
    ),
    back: (
      <>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p lang="en" className="text-2xl font-semibold"><AnnotatedText mark={c.stress_or_linking_mark} layers={ANNOTATED} /></p>
            <p className="text-slate-700">{c.meaning_vi}</p>
          </div>
          <Listen text={say} {...p} />
        </div>
        <IpaLines example={c} />
        <Box className="bg-rosy text-sm text-rose-900"><strong>Dễ sai:</strong> {c.vn_pitfall}</Box>
        <p className="text-sm text-slate-700"><strong>Ngữ cảnh:</strong> {c.context_note}</p>
      </>
    ),
  };
}

function lesson(c: DeckCard, p: FaceProps): Faces {
  // The back is saved as lines: the answer first, then transcription, example or explanation.
  const [answer, ...rest] = c.back.split("\n");
  const word = c.card_type === "vocab";
  return {
    tone: word ? "blue" : "pink",
    say: { front: word ? c.front : null, back: word ? c.front : answer },
    front: (
      <>
        <span className="chip tone-bg self-start text-slate-900">{word ? "Từ trong bài học" : "Lỗi của bạn"}</span>
        <div className="my-auto flex flex-col items-center gap-4">
          <p lang="en" className={`text-center font-extrabold whitespace-pre-wrap ${word ? "text-4xl" : "text-xl sm:text-2xl"}`}>{c.front}</p>
          {word && <BothAccents text={c.front} {...p} />}
        </div>
        <Prompt>{word ? "Nhớ lại nghĩa, rồi lật thẻ." : "Sửa câu này trong đầu hoặc nói to, rồi lật thẻ."}</Prompt>
      </>
    ),
    back: (
      <>
        <div className="flex items-start justify-between gap-3">
          <p lang={word ? "vi" : "en"} className="text-2xl font-extrabold">{answer}</p>
          <Listen text={word ? c.front : answer} {...p} />
        </div>
        {rest.map((line, i) => <p key={i} className={/^BrE \//.test(line) ? "ipa text-slate-700" : "text-lg text-slate-700"}>{line}</p>)}
      </>
    ),
  };
}

export function facesOf(item: StudyItem, p: FaceProps): Faces {
  if (item.kind === "b2") return vocab(item.card, p);
  if (item.kind === "pron") return pron(item.card, p);
  return lesson(item.card, p);
}
