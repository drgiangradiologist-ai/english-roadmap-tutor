"use client";
import { useCallback, useEffect, useRef } from "react";
import { postApi } from "@/lib/client-api";
import type { Accent } from "@/lib/curriculum/types";
import { speakText, speechSupported, stopSpeech } from "@/lib/flashcards/speech";

const VOICE_FOR: Record<Accent, string> = { AmE: "en-US-Neural2-F", BrE: "en-GB-Neural2-A" };

// Per-tab memo so replaying the same sentence never calls the server again.
const urlMemo = new Map<string, string | "browser">();
/** The one recording playing on the page. */
let playing: HTMLAudioElement | null = null;
/** Counts requests: when two buttons are tapped quickly, only the last one plays. */
let latest = 0;

function silence() {
  playing?.pause();
  playing = null;
  stopSpeech();
}

/** Plays text with the server voice when there is one, else with the browser voice. Stops when the component goes away. */
export function useTts() {
  const mine = useRef(0);

  useEffect(() => {
    // Asking once makes Chrome load its voices before the first tap.
    if (speechSupported()) window.speechSynthesis.getVoices();
    return () => {
      if (!mine.current || mine.current !== latest) return;
      latest++;
      silence();
    };
  }, []);

  return useCallback(async (text: string, accent: Accent, speed = 1) => {
    const request = (mine.current = ++latest);
    const key = `${text}|${accent}|${speed}`;
    let target = urlMemo.get(key);
    if (!target) {
      const res = await postApi<{ url?: string }>("/api/tts", { text, voice: VOICE_FOR[accent], speed });
      target = (res.ok && res.data.url) || "browser";
      // A failed request is not remembered: the server voice may be back next time.
      if (res.ok) urlMemo.set(key, target);
    }
    if (request !== latest) return;
    silence();
    if (target !== "browser") {
      const audio = (playing = new Audio(target));
      try {
        await audio.play();
        return;
      } catch {
        // Stopped on purpose (page left, another sound started), or the file would not play.
        if (request !== latest || playing !== audio) return;
        playing = null;
      }
    }
    speakText(text, accent, speed);
  }, []);
}
