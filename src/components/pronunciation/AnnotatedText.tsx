import { Fragment } from "react";
import { segments, stripMarks, type Layers, type Segment, type SegmentKind } from "@/lib/pronunciation/marks";

const STYLE: Record<SegmentKind, string> = {
  text: "",
  stressed: "font-extrabold text-brand-700",
  weak: "text-slate-600 underline decoration-dotted decoration-2 underline-offset-4",
  elided: "text-slate-600 line-through decoration-2 opacity-70",
  sign: "font-ipa font-normal text-brand-600",
  tone: "mx-0.5 font-bold text-rose-700",
  pause: "mx-0.5 font-bold text-rose-700",
};

/** Groups the pieces of each word, so a line never breaks at a syllable sign. Hyphenated words may break after a hyphen. */
function words(list: Segment[]): Segment[][] {
  const out: Segment[][] = [[]];
  for (const s of list) {
    for (const part of s.text.split(/(?<=[ ‿-])/)) {
      out[out.length - 1].push({ ...s, text: part });
      if (/[ ‿-]$/.test(part)) out.push([]);
    }
  }
  return out.filter((w) => w.length);
}

/** The marked spelling with the chosen layers. With every layer off it is plain text. Screen readers always get the plain text. */
export function AnnotatedText({ mark, layers, className = "" }: { mark: string; layers: Layers; className?: string }) {
  return (
    <span lang="en" className={className}>
      <span className="sr-only">{stripMarks(mark)}</span>
      <span aria-hidden>
        {words(segments(mark, layers)).map((w, i) => (
          <Fragment key={i}>
            <span className="whitespace-nowrap">{w.map((s, k) => (s.kind === "text" ? s.text.trimEnd() : <span key={k} className={STYLE[s.kind]}>{s.text}</span>))}</span>
            {w[w.length - 1].text.endsWith(" ") ? " " : <wbr />}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
