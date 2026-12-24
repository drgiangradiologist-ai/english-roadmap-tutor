import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(p) ? [p] : [];
  });
}

describe("no secrets in browser code", () => {
  it("client components never read server-only keys", () => {
    for (const f of [...files("src"), ...files("demo/app"), ...files("demo/lib")]) {
      const s = readFileSync(f, "utf8");
      if (!s.startsWith('"use client"')) continue;
      expect(s, f).not.toMatch(/ANTHROPIC_API_KEY|SERVICE_ROLE_KEY|GOOGLE_TTS_API_KEY|@anthropic-ai\/sdk|lib\/ai\/client/);
    }
  });
  it("no NEXT_PUBLIC_ variable carries a secret", () => {
    const env = readFileSync(".env.example", "utf8");
    expect(env).not.toMatch(/NEXT_PUBLIC_[A-Z_]*(ANTHROPIC|SERVICE_ROLE|GOOGLE)/);
  });
});
