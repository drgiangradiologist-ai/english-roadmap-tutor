/**
 * Word-level alignment between a target sentence and what the learner typed (dictation)
 * or what speech recognition heard (pronunciation). Deterministic — no AI involved.
 */
export type DiffOp =
  | { op: "match"; target: string; actual: string }
  | { op: "substitute"; target: string; actual: string }
  | { op: "missing"; target: string }
  | { op: "extra"; actual: string };

export function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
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
