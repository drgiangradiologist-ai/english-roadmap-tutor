import { describe, expect, it } from "vitest";
import { lessons, units, vocab } from "@/content/seed-data";
import { CONSONANTS, DIPHTHONGS, soundLessons, VOWELS } from "@/content/ipa-module";
import { radiologyLessons, radiologyVocab } from "@/content/radiology-pack";
import { validateSeed } from "@/content/validate";

describe("seed content", () => {
  it("passes validation", () => {
    expect(validateSeed()).toEqual([]);
  });
  it("covers all 41 General American sounds exactly once", () => {
    const all = [...VOWELS, ...DIPHTHONGS, ...CONSONANTS];
    expect(VOWELS).toHaveLength(12);
    expect(DIPHTHONGS).toHaveLength(5);
    expect(CONSONANTS).toHaveLength(24);
    expect(new Set(all.map((s) => s.symbol)).size).toBe(41);
  });
  it("sound lessons use General American and never respell English with Vietnamese letters", () => {
    const text = JSON.stringify([...soundLessons, lessons.find((l) => l.id === "a1-u1-l1-ship-sheep")]);
    expect(text).not.toMatch(/nghe (gần )?như '|giống '|như '|≈|a-napple|xi-đi|ge-dit|loo-ka|tur-ni/i);
    // British-only symbols may appear in RP notes, never in the transcription a learner is asked to follow.
    const main = [...VOWELS, ...DIPHTHONGS, ...CONSONANTS].map((s) => s.example_ipa).concat(soundLessons.flatMap((l) => l.content.listen_choose?.flatMap((q) => q.ipa ?? []) ?? []));
    expect(main.filter((ipa) => /ɒ|əʊ|\(r\)/.test(ipa))).toEqual([]);
  });
  it("has stress, final sounds/linking and a listening lesson", () => {
    const ids = lessons.map((l) => l.id);
    expect(ids).toContain("a1-u0-l4-word-stress");
    expect(ids).toContain("a1-u0-l5-final-sounds-linking");
    expect(lessons.some((l) => l.kind === "listening" && l.unit_id === "a1-u0-sound-system")).toBe(true);
  });
  it("ship/sheep lesson has 6 pairs and a listen-then-choose task", () => {
    const l = lessons.find((x) => x.id === "a1-u1-l1-ship-sheep")!;
    expect(l.content.minimal_pairs).toHaveLength(6);
    expect(l.content.listen_choose?.some((q) => q.options.includes("ship") && q.options.includes("sheep"))).toBe(true);
  });
  it("imaging pack has ≥100 terms with meaning, collocation and example", () => {
    expect(radiologyVocab.length).toBeGreaterThanOrEqual(100);
    for (const v of radiologyVocab) {
      expect(v.meaning_vi.length).toBeGreaterThan(0);
      expect(v.collocation?.length ?? 0).toBeGreaterThan(0);
      expect(v.example_en.length).toBeGreaterThan(0);
      expect(["oxford", "oxford-bre", "unverified"]).toContain(v.ipa_source);
    }
  });
  it("imaging pack covers X-ray, CT, MRI, ultrasound patterns, case conference and paper summary", () => {
    const text = JSON.stringify(radiologyLessons);
    for (const k of ["X-ray", "CT", "MRI", "Ultrasound", "case conference", "abstract"]) expect(text.toLowerCase()).toContain(k.toLowerCase());
  });
  it("uses 'khảo sát', not 'khám nghiệm'", () => {
    expect(JSON.stringify({ units, lessons, vocab })).not.toContain("khám nghiệm");
  });
});
