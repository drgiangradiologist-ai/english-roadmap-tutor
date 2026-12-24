/**
 * Word-level alignment between a target sentence and what the learner typed (dictation)
 * or what speech recognition heard (pronunciation). Deterministic — no AI involved.
 */
export type DiffOp =
  | { op: "match"; target: string; actual: string }
  | { op: "substitute"; target: string; actual: string }
  | { op: "missing"; target: string }
  | { op: "extra"; actual: string };

const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

/** 0–999 → English words ("8" → "eight", "21" → "twenty one"); larger numbers stay as digits. */
export function numberToWords(n: number): string[] {
  if (!Number.isInteger(n) || n < 0 || n > 999) return [String(n)];
  if (n < 20) return [ONES[n]];
  if (n < 100) return n % 10 ? [TENS[Math.floor(n / 10)], ONES[n % 10]] : [TENS[n / 10]];
  const rest = n % 100;
  return [ONES[Math.floor(n / 100)], "hundred", ...(rest ? numberToWords(rest) : [])];
}

/** Contractions expanded so "I'm" matches "I am". Ambiguous 's/'d use the most common reading. */
const CONTRACTIONS: Record<string, string[]> = {
  "i'm": ["i", "am"], "you're": ["you", "are"], "we're": ["we", "are"], "they're": ["they", "are"],
  "he's": ["he", "is"], "she's": ["she", "is"], "it's": ["it", "is"], "that's": ["that", "is"], "there's": ["there", "is"], "what's": ["what", "is"],
  "i've": ["i", "have"], "you've": ["you", "have"], "we've": ["we", "have"], "they've": ["they", "have"],
  "i'll": ["i", "will"], "you'll": ["you", "will"], "he'll": ["he", "will"], "she'll": ["she", "will"], "we'll": ["we", "will"], "they'll": ["they", "will"], "it'll": ["it", "will"],
  "i'd": ["i", "would"], "you'd": ["you", "would"], "he'd": ["he", "would"], "she'd": ["she", "would"], "we'd": ["we", "would"], "they'd": ["they", "would"],
  "isn't": ["is", "not"], "aren't": ["are", "not"], "wasn't": ["was", "not"], "weren't": ["were", "not"],
  "don't": ["do", "not"], "doesn't": ["does", "not"], "didn't": ["did", "not"],
  "haven't": ["have", "not"], "hasn't": ["has", "not"], "hadn't": ["had", "not"],
  "can't": ["can", "not"], "cannot": ["can", "not"], "couldn't": ["could", "not"], "won't": ["will", "not"], "wouldn't": ["would", "not"],
  "shouldn't": ["should", "not"], "mustn't": ["must", "not"], "let's": ["let", "us"],
};

export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[‘’`]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, " ")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((w) => {
      const word = w.replace(/^'+|'+$/g, "");
      if (!word) return [];
      if (/^\d+$/.test(word)) return numberToWords(Number(word));
      return CONTRACTIONS[word] ?? [word];
    });
}

export function alignWords(target: string, actual: string): DiffOp[] {
  const a = normalizeWords(target);
  const b = normalizeWords(actual);
  const n = a.length;
  const m = b.length;
  // Levenshtein DP over words
  const dp: number[][] = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  const ops: DiffOp[] = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      ops.push(a[i - 1] === b[j - 1] ? { op: "match", target: a[i - 1], actual: b[j - 1] } : { op: "substitute", target: a[i - 1], actual: b[j - 1] });
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push({ op: "missing", target: a[i - 1] });
      i--;
    } else {
      ops.push({ op: "extra", actual: b[j - 1] });
      j--;
    }
  }
  return ops.reverse();
}

/** Share of target words reproduced exactly, 0..1. */
export function wordAccuracy(target: string, actual: string): number {
  const total = normalizeWords(target).length;
  if (total === 0) return 0;
  const matches = alignWords(target, actual).filter((o) => o.op === "match").length;
  return Math.round((matches / total) * 1000) / 1000;
}
