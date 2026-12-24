"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/browser";

export function LoginForm({ next }: { next: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setState(error ? "error" : "sent");
  }

  if (state === "sent") return <p className="rounded-xl bg-green-50 p-3 text-sm text-green-800">Đã gửi! Hãy mở email và bấm vào liên kết để tiếp tục.</p>;

  return (
    <form onSubmit={submit} className="space-y-3">
      <input type="email" required className="input" placeholder="ban@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      <button className="btn-primary w-full" disabled={state === "sending"}>{state === "sending" ? "Đang gửi…" : "Gửi liên kết đăng nhập"}</button>
      {state === "error" && <p className="text-sm text-rose-700">Không gửi được email. Kiểm tra địa chỉ và thử lại.</p>}
    </form>
  );
}
