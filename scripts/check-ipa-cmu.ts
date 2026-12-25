/**
 * Compares every ipa_ga of the pronunciation module, and the IPA of the roadmap's sound lessons, word by word, with the CMU Pronouncing Dictionary
 * (General American). Lists what differs; it changes nothing.
 *   curl -L -o /tmp/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
 *   npm run ipa:check -- /tmp/cmudict.dict
 */
import { readFileSync } from "node:fs";
import { pronLessons, sounds } from "../src/content/pronunciation";
import { lessons } from "../src/content/seed-data";
import type { PronExample } from "../src/lib/pronunciation/types";

const file = process.argv[2];
if (!file) throw new Error("Thiếu đường dẫn tới cmudict.dict");

const VOWEL: Record<string, string> = { AA: "ɑː", AE: "æ", AH: "ʌ", AO: "ɔː", AW: "aʊ", AY: "aɪ", EH: "e", ER: "ɜːr", EY: "eɪ", IH: "ɪ", IY: "iː", OW: "oʊ", OY: "ɔɪ", UH: "ʊ", UW: "uː" };
const CONS: Record<string, string> = { B: "b", CH: "tʃ", D: "d", DH: "ð", F: "f", G: "ɡ", HH: "h", JH: "dʒ", K: "k", L: "l", M: "m", N: "n", NG: "ŋ", P: "p", R: "r", S: "s", SH: "ʃ", T: "t", TH: "θ", V: "v", W: "w", Y: "j", Z: "z", ZH: "ʒ" };
const SYMBOLS = [...Object.values(VOWEL), "ər", "ə", "i", "u", ...Object.values(CONS)].sort((a, b) => b.length - a.length);

/**
 * Brings both notations to one form. Only main stress is compared. Folded because the two dictionaries
 * write them differently: weak /ɪ/ and /ə/, weak final /i/ and /u/, schwa before a syllabic /n l/, and /ɪr/ as IY R.
 */
function normal(phones: { s: string; stress: number }[]): string {
  return phones
    .map(({ s, stress }) => {
      if (stress !== 1) {
        if (s === "ɜːr") return "ər";
        if (s === "ʌ" || s === "ɪ") return "ə";
        if (s === "iː") return "i";
        if (s === "uː") return "u";
      }
      return (stress === 1 ? "ˈ" : "") + s;
    })
    .join(" ")
    .replace(/ə (?=[nl]( |$))/g, "")
    .replace(/iː (?=r( |$))/g, "ɪ ")
    .replace(/i (?=r( |$))/g, "ɪ ")
    .replace(/ə (?=r( |$))/g, "ɪ ");
}
function fromCmu(phones: string[], single: boolean) {
  return normal(phones.map((p) => (/\d$/.test(p) ? { s: VOWEL[p.slice(0, -1)], stress: single ? 0 : Number(p.slice(-1)) } : { s: CONS[p], stress: 0 })));
}
function fromIpa(ipa: string, single: boolean) {
  const out: { s: string; stress: number }[] = [];
  let pending = 0;
  for (let i = 0; i < ipa.length; ) {
    if (ipa[i] === "ˈ" || ipa[i] === "ˌ") {
      pending = ipa[i] === "ˈ" ? 1 : 2;
      i++;
      continue;
    }
    const s = SYMBOLS.find((x) => ipa.startsWith(x, i));
    if (!s) throw new Error(`Ký hiệu lạ "${ipa[i]}" trong ${ipa}`);
    const vowel = Object.values(VOWEL).includes(s);
    out.push({ s, stress: vowel && !single ? pending : 0 });
    if (vowel) pending = 0;
    i += s.length;
  }
  return normal(out);
}

const dict = new Map<string, string[][]>();
for (const line of readFileSync(file, "utf8").split("\n")) {
  const [head, ...phones] = line.replace(/ #.*/, "").trim().split(" ");
  if (!head) continue;
  const word = head.replace(/\(\d+\)$/, "");
  dict.set(word, [...(dict.get(word) ?? []), phones]);
}

type Item = Pick<PronExample, "id" | "word_or_phrase" | "ipa_ga" | "ipa_source">;
/** Roadmap lessons keep IPA in answer options, word pairs and "word /ipa/" inside sentences. */
const roadmapItems: Item[] = lessons
  .filter((l) => l.kind === "ipa" || l.unit_id === "a1-u0-sound-system")
  .flatMap((l) => {
    const { listen_choose = [], minimal_pairs = [], grammar_points = [], accent_notes = [] } = l.content;
    const found = [
      ...listen_choose.flatMap((q) => (q.ipa ?? []).map((ipa, i) => [q.options[i], ipa])),
      ...minimal_pairs.flatMap((p) => [[p.a, p.ipa_a], [p.b, p.ipa_b]]),
      ...[...grammar_points.flatMap((g) => g.examples), ...accent_notes].flatMap((s) => [...s.matchAll(/(?<!\p{L})([a-z]+) (\/[^/\s]+\/)/gu)].map((m) => [m[1], m[2]])),
    ];
    return found.flatMap(([word, ipa]) => (word && ipa ? [{ id: l.id, word_or_phrase: word, ipa_ga: ipa, ipa_source: "cmu" as const }] : []));
  });
const items: Item[] = [...roadmapItems, ...sounds.map((s) => s.example), ...pronLessons.flatMap((l) => [...l.examples, ...l.minimal_pairs.flatMap((p) => [p.a, p.b])])];
let different = 0;
for (const e of items) {
  const words = e.word_or_phrase.toLowerCase().replace(/-/g, " ").replace(/[^a-z' ]/g, "").split(" ");
  const ipas = e.ipa_ga.slice(1, -1).split(" ");
  const problems = words.length !== ipas.length ? ["số từ và số khối IPA khác nhau"] : words.flatMap((w, i) => {
    const entries = dict.get(w);
    if (!entries) return [`${w}: không có trong CMU`];
    // One-syllable words carry no stress mark in ipa_ga.
    const single = entries[0].filter((p) => /\d$/.test(p)).length === 1;
    const mine = fromIpa(ipas[i], single);
    const theirs = entries.map((p) => fromCmu(p, single));
    return theirs.includes(mine) ? [] : [`${w}: [${mine}] khác CMU [${theirs.join("] [")}]`];
  });
  if (!problems.length) continue;
  different++;
  console.log(`${e.id} (${e.ipa_source}) ${problems.join("; ")}`);
}
console.log(`${items.length} mục, ${different} mục khác CMU.`);
