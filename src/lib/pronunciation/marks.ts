/**
 * Marked spelling (`stress_or_linking_mark`): the plain text plus these signs.
 *   ˈ ˌ   main / secondary stress, before the stressed syllable      ·   syllable boundary
 *   ‿     two words are said together (stands for the space)         ʷ ʲ glide heard between two vowels
 *   ( )   the sound written inside is usually dropped                °   weak form, before the word
 *   ↘ ↗   the voice falls / rises on the next stressed syllable      |   short pause between thought groups
 * Removing every sign gives back the plain text, so one string feeds both the clean and the annotated view.
 */
export const LAYERS = ["ipa", "stress", "linking", "intonation"] as const;
export type Layer = (typeof LAYERS)[number];
export type Layers = Record<Layer, boolean>;

export const LAYER_LABEL: Record<Layer, string> = { ipa: "IPA", stress: "Trọng âm", linking: "Nối, nuốt, dạng yếu", intonation: "Ngữ điệu & ngắt nhịp" };
export const CLEAN: Layers = { ipa: false, stress: false, linking: false, intonation: false };
export const ANNOTATED: Layers = { ipa: true, stress: true, linking: true, intonation: true };

export function stripMarks(mark: string): string {
  return mark.replaceAll(" | ", " ").replaceAll("‿", " ").replace(/[ˈˌ·°ʷʲ()↘↗]/g, "");
}

/** Thought groups for shadowing, still marked. */
export const chunksOf = (mark: string): string[] => mark.split(" | ");

export type SegmentKind = "text" | "stressed" | "weak" | "elided" | "sign" | "tone" | "pause";
export interface Segment {
  text: string;
  kind: SegmentKind;
}

/** Splits a marked spelling into styled pieces, leaving out the signs of layers that are off. */
export function segments(mark: string, on: Pick<Layers, "stress" | "linking" | "intonation">): Segment[] {
  const out: Segment[] = [];
  let stressed = false;
  let weak = false;
  let elided = false;
  const push = (text: string, kind: SegmentKind) => {
    const last = out[out.length - 1];
    if (last?.kind === kind && kind !== "tone") last.text += text;
    else out.push({ text, kind });
  };
  for (const ch of mark) {
    if (ch === "ˈ") {
      stressed = true;
      if (on.stress) push(ch, "sign");
    } else if (ch === "ˌ" || ch === "·") {
      stressed = false;
      if (on.stress) push(ch, "sign");
    } else if (ch === " " || ch === "‿") {
      stressed = weak = false;
      if (ch === "‿" && on.linking) push(ch, "sign");
      // Two spaces would be left where a pause sign is hidden.
      else if (out[out.length - 1]?.text.slice(-1) !== " ") push(" ", "text");
    } else if (ch === "°") weak = true;
    else if (ch === "(" || ch === ")") elided = ch === "(";
    else if (ch === "ʷ" || ch === "ʲ") {
      if (on.linking) push(ch, "sign");
    } else if (ch === "↘" || ch === "↗") {
      if (on.intonation) push(ch, "tone");
    } else if (ch === "|") {
      if (on.intonation) push(ch, "pause");
    } else if (ch === "-") {
      stressed = weak = false;
      push(ch, "text");
    } else push(ch, elided && on.linking ? "elided" : stressed && on.stress ? "stressed" : weak && on.linking ? "weak" : "text");
  }
  return out;
}
